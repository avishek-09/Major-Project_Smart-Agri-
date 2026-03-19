# Crop Disease Full-Stack Platform

This folder contains a production-style architecture split into three services:

- `frontend`: React + Vite web app
- `backend`: NestJS API + Prisma ORM
- `ml-service`: FastAPI model/recommendation service

## Architecture

Frontend -> NestJS Backend -> FastAPI ML Service

NestJS stores prediction history in PostgreSQL using Prisma.

## 1) Start PostgreSQL

Use Docker Compose:

```bash
docker compose up -d postgres
```

Connection string used by backend:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/crop_disease"
```

## 2) Run ML service

```bash
cd ml-service
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

The ML service expects model assets under:

- `ml-service/model_assets/best_model.keras`
- `ml-service/model_assets/class_names.json`

If you want recommendations from local Ollama Llama 3, make sure Ollama is running and has `llama3` pulled.

## 3) Run backend

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run start:dev
```

Backend runs at `http://localhost:3000`.

## 4) Run frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API Overview

- Backend health: `GET /api/v1/health`
- Create prediction: `POST /api/v1/predictions` (multipart form with `file`)
- List predictions: `GET /api/v1/predictions`

The backend automatically calls FastAPI for prediction + recommendation and persists records.
