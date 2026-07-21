# Backend

FastAPI backend for the Google Travel assignment.

## Setup

```bash
cp .env.example .env
uv sync
mkdir -p data
```

## Run

```bash
uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Migrations

```bash
uv run alembic revision --autogenerate -m "message"
uv run alembic upgrade head
```
