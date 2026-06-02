import warnings
import base64
import io
import json
import os
import urllib.error
import urllib.request
from typing import Any

# Disable torch dynamic compilation to avoid C++ compiler requirement
os.environ['TORCHDYNAMO_DISABLE'] = '1'

import numpy as np
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps
from pydantic import BaseModel
from rembg import remove as rembg_remove

os.environ.setdefault("KERAS_BACKEND", "torch")
import keras  # noqa: E402

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "best_model.keras")
CLASS_FILE = os.path.join(BASE_DIR, "class_names.json")
IMG_SIZE = (300, 300)

# Confidence thresholding to prevent false positives on non-leaf images
MIN_CONFIDENCE_THRESHOLD = 40  # Minimum 40% confidence required
UNCERTAIN_CONFIDENCE_RANGE = (40, 60)  # Between 40-60% is uncertain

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


with open(CLASS_FILE, "r", encoding="utf-8-sig") as f:
    CLASS_NAMES = json.load(f)

model = None
if os.path.exists(MODEL_PATH) and os.path.getsize(MODEL_PATH) > 1000:
    with warnings.catch_warnings():
        warnings.filterwarnings("ignore", message=".*Skipping variable loading for optimizer.*")
        model = keras.models.load_model(MODEL_PATH)
else:
    print(f"Warning: Model file not found or is too small: {MODEL_PATH}")
    print("The prediction endpoint will not work until the model is available.")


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
            f"Great news! Your {plant} is looking healthy. Continue with regular monitoring "
            "(weekly check-ups), maintain balanced nutrition and proper watering, ensure good air circulation, "
            "and watch for any early signs of stress or disease. Consistent care keeps plants thriving!"
        )
    return (
        f"Detected: {condition} on {plant}.\n\n"
        f"IMMEDIATE: Remove heavily infected leaves and isolate the plant if growing with others.\n"
        f"TREATMENT: Improve air circulation, reduce overhead watering, sanitize tools between cuts. "
        f"Consider neem oil or sulfur spray (check local regulations).\n"
        f"PREVENTION: Avoid leaf wetness, ensure proper spacing, maintain balanced nutrients.\n"
        f"MONITOR: Check weekly for disease spread. Act early if worsening."
    )


def _generate_recommendation(plant: str, condition: str) -> tuple[str, str]:
    # If plant is healthy, return a simple maintenance message
    if "healthy" in condition.lower():
        prompt = (
            "You are an agronomy assistant. "
            f"The {plant} plant is healthy. Provide a brief (under 50 words) positive message "
            "about continuing good maintenance practices and regular monitoring to keep it healthy. "
            "Be encouraging and supportive."
        )
    else:
        prompt = (
            "You are an expert agronomy and plant disease specialist. "
            f"Plant Species: {plant}\nDetected Condition: {condition}\n\n"
            "Provide a comprehensive, farmer-friendly action plan in under 120 words. "
            "Structure your response with these sections:\n"
            "1. IMMEDIATE ACTIONS: What to do right now to prevent spread\n"
            "2. TREATMENT OPTIONS: Specific remedies (chemical or organic alternatives)\n"
            "3. PREVENTION: How to avoid this condition in the future\n"
            "4. MONITORING: Weekly checks or signs to watch for\n\n"
            "Use simple language. Be specific and actionable. Assume the farmer has basic tools."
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
    if not model:
        raise HTTPException(status_code=503, detail="Model is not loaded. Service unavailable.")
    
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
    top_confidence = float(preds[top5_idx[0]]) * 100
    
    # Check if the top prediction has sufficient confidence
    if top_confidence < MIN_CONFIDENCE_THRESHOLD:
        return {
            "error": "low_confidence",
            "message": "⚠️ Unable to identify crop leaves in this image. The image appears unclear or may not be a plant leaf.",
            "suggestion": "Please try uploading:\n• A clearer image with better lighting\n• A close-up photo of the affected leaf\n• A crop leaf image (not other objects or scenery)\n\nAvoid shadows, glare, or blurry photos.",
            "confidence": round(top_confidence, 2)
        }
    
    # Warn if confidence is in uncertain range
    has_uncertainty = MIN_CONFIDENCE_THRESHOLD <= top_confidence < UNCERTAIN_CONFIDENCE_RANGE[1]
    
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

    response = {"top": top5[0], "top5": top5}
    
    # Add warning if confidence is uncertain
    if has_uncertainty:
        response["warning"] = "Image quality is uncertain. Recommendation should be verified by an expert."
    
    return response


@app.post("/recommendation")
def recommendation(payload: RecommendationInput):
    text, source_model = _generate_recommendation(payload.plant, payload.condition)
    return {
        "recommendation": text,
        "source_model": source_model,
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
