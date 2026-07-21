# Google Travel Monorepo

Interview assignment monorepo with a Next.js frontend and FastAPI backend.

## Structure

```
google-travel/
├── apps/
│   ├── frontend/     # Next.js + TypeScript + Tailwind CSS
│   └── backend/      # FastAPI + SQLAlchemy + Alembic + SQLite
├── package.json      # Root npm scripts
└── README.md
```

## Tech Stack

| Layer | Stack |
|---|---|
| Frontend | Next.js, TypeScript, Tailwind CSS |
| Backend | FastAPI, Pydantic, SQLAlchemy, Alembic |
| Database | SQLite |
| Python tooling | uv |

## Prerequisites

- Node.js 20+
- [uv](https://docs.astral.sh/uv/) for Python dependency management

## Getting Started

### 1. Install frontend dependencies

```bash
npm install
```

### 2. Set up backend

```bash
cd apps/backend
cp .env.example .env
uv sync
mkdir -p data
```

### 3. Run both apps

From the repo root:

```bash
# Terminal 1 - frontend (http://localhost:3000)
npm run dev:frontend

# Terminal 2 - backend (http://localhost:8000)
npm run dev:backend
```

Or run them individually:

```bash
# Frontend
cd apps/frontend && npm run dev

# Backend
cd apps/backend && uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API

- Root: `GET http://localhost:8000/`
- Health: `GET http://localhost:8000/api/v1/health`
- Location: `GET http://localhost:8000/api/v1/locations/{slug}`
- Destinations: `GET http://localhost:8000/api/v1/destinations?location={slug}`
- Hotels: `GET http://localhost:8000/api/v1/hotels?location={slug}&...filters`
- Hotel detail: `GET http://localhost:8000/api/v1/hotels/{hotel_id}`
- Price histogram: `GET http://localhost:8000/api/v1/hotels/price-histogram?location={slug}`
- Docs: `http://localhost:8000/docs`

## Database Migrations

```bash
cd apps/backend
uv run alembic revision --autogenerate -m "description"
uv run alembic upgrade head
```

## Environment Variables

### Backend (`apps/backend/.env`)

| Variable | Default | Description |
|---|---|---|
| `DEBUG` | `true` | Enable debug mode |
| `DATABASE_URL` | `sqlite:///./data/app.db` | SQLite connection string |
| `CORS_ORIGINS` | `["http://localhost:3000"]` | Allowed frontend origins |

### Frontend (`apps/frontend/.env.local`)

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Backend API base URL |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | — | Mapbox public token (`pk....`) for the interactive map |
