## Url_shortener

Full-stack URL shortener built with React + TypeScript (frontend) and Node.js + TypeScript + Express (backend), using MongoDB.

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn
- Docker (for MongoDB via docker-compose)

### Getting started

1. Start MongoDB with Docker Compose

```bash
docker compose up -d
```

2. Backend

```bash
cd backend
pnpm install
cp .env.example .env
pnpm build
pnpm start
```

3. Frontend

```bash
cd frontend
pnpm install
cp .env.example .env
pnpm dev
```

The frontend dev server runs on `http://localhost:5173` and backend on `http://localhost:4000` by default.

### Environment variables

See `.env.example` files under `backend` and `frontend`.

### Docker services

- MongoDB exposed on `localhost:27017`
