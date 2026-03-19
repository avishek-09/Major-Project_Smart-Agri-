import base64
import io
import json
import os
import urllib.error
import urllib.request
from typing import Any

import numpy as np
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps
from pydantic import BaseModel
from rembg import remove as rembg_remove

os.environ.setdefault("KERAS_BACKEND", "torch")
import keras  # noqa: E402

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ASSETS_DIR = os.path.join(BASE_DIR, "model_assets")
MODEL_PATH = os.path.join(ASSETS_DIR, "best_model.keras")
CLASS_FILE = os.path.join(ASSETS_DIR, "class_names.json")
IMG_SIZE = (300, 300)

OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434/api/generate")
OLLAMA_MODEL = os.environ.get("OLLAMA_MODEL", "llama3")

app = FastAPI(title="Crop Disease ML Service", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


with open(CLASS_FILE, "r", encoding="utf-8") as f:
    CLASS_NAMES = json.load(f)

model = keras.models.load_model(MODEL_PATH)


class RecommendationInput(BaseModel):
    plant: str
    condition: str


def _letterbox(img: Image.Image, size: tuple[int, int]) -> Image.Image:
    img.thumbnail(size, Image.LANCZOS)
    canvas = Image.new("RGB", size, (114, 114, 114))
    canvas.paste(img, ((size[0] - img.width) // 2, (size[1] - img.height) // 2))
    return canvas


def _open_and_fix(image_bytes: bytes) -> Image.Image:
    img = Image.open(io.BytesIO(image_bytes))
    img = ImageOps.exif_transpose(img)
    return img.convert("RGB")


def _img_to_tensor(img: Image.Image) -> np.ndarray:
    img = _letterbox(img, IMG_SIZE)
    return np.expand_dims(np.array(img, dtype=np.float32), axis=0)


def _tta_variants(img: Image.Image) -> list[Image.Image]:
    w, h = img.size

    def center_crop(image: Image.Image, frac: float) -> Image.Image:
        nw, nh = int(w * frac), int(h * frac)
        left = (w - nw) // 2
        top = (h - nh) // 2
        return image.crop((left, top, left + nw, top + nh))

    return [
        img,
        ImageOps.mirror(img),
        ImageOps.flip(img),
        img.rotate(180),
        center_crop(img, 0.90),
        center_crop(img, 0.80),
        ImageOps.mirror(center_crop(img, 0.90)),
        ImageOps.autocontrast(img),
    ]


def _tta_predict(img: Image.Image) -> np.ndarray:
    variants = _tta_variants(img)
    batch = np.concatenate([_img_to_tensor(v) for v in variants], axis=0)
    preds = model.predict(batch, verbose=0)
    return preds.mean(axis=0)


def _format_class_name(raw: str) -> tuple[str, str]:
    parts = raw.split("___")
    plant = parts[0].replace("_", " ")
    condition = parts[1].replace("_", " ") if len(parts) > 1 else "Unknown"
    return plant, condition


def _remove_background(img: Image.Image) -> Image.Image:
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    rgba_bytes = rembg_remove(buf.getvalue())
    rgba = Image.open(io.BytesIO(rgba_bytes)).convert("RGBA")
    canvas = Image.new("RGBA", rgba.size, (114, 114, 114, 255))
    canvas.paste(rgba, mask=rgba.split()[3])
    return canvas.convert("RGB")


def _fallback_recommendation(plant: str, condition: str) -> str:
    if "healthy" in condition.lower():
        return (
            f"{plant} looks healthy. Keep monitoring weekly, maintain balanced nutrition, "
            "and avoid prolonged leaf wetness to prevent disease outbreaks."
        )
    return (
        f"For {plant} with {condition}, remove heavily infected leaves, avoid overhead irrigation, "
        "improve spacing for airflow, sanitize tools, and apply locally approved treatment as needed."
    )


def _generate_recommendation(plant: str, condition: str) -> tuple[str, str]:
    prompt = (
        "You are an agronomy assistant. "
        f"Plant: {plant}. Condition: {condition}. "
        "Provide concise farmer-friendly recommendation in under 120 words with "
        "immediate action, prevention, and monitoring advice."
    )

    payload: dict[str, Any] = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False,
        "options": {"temperature": 0.2},
    }

    try:
        req = urllib.request.Request(
            OLLAMA_URL,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=25) as response:
            body = response.read().decode("utf-8")
        parsed = json.loads(body)
        text = str(parsed.get("response", "")).strip()
        if text:
            return text, OLLAMA_MODEL
    except (urllib.error.URLError, TimeoutError, ValueError, json.JSONDecodeError):
        pass

    return _fallback_recommendation(plant, condition), "fallback"


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/predict")
async def predict(
    file: UploadFile = File(...),
    use_rembg: bool = Form(False),
    use_tta: bool = Form(False),
):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image uploads are allowed")

    image_bytes = await file.read()
    image = _open_and_fix(image_bytes)

    if use_rembg:
        image = _remove_background(image)

    if use_tta:
        preds = _tta_predict(image)
    else:
        preds = model.predict(_img_to_tensor(image), verbose=0)[0]

    top5_idx = np.argsort(preds)[::-1][:5]
    top5 = []
    for idx in top5_idx:
        plant, condition = _format_class_name(CLASS_NAMES[int(idx)])
        top5.append(
            {
                "rank": len(top5) + 1,
                "plant": plant,
                "condition": condition,
                "confidence": round(float(preds[idx]) * 100, 2),
            }
        )

    return {"top": top5[0], "top5": top5}


@app.post("/recommendation")
def recommendation(payload: RecommendationInput):
    text, source_model = _generate_recommendation(payload.plant, payload.condition)
    return {
        "recommendation": text,
        "source_model": source_model,
    }
