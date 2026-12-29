# Lab 10 – Docker, Railway & GitHub Actions

**Ahmed Ashraf Ali Ibrahim – 24p0405** · CSE343 Web Development

The Lab 9 Course Management API, packaged with Docker and checked by a CI workflow on every push.

## Run with Docker Compose (API + MongoDB)

```bash
cd lab10
docker compose up --build
docker compose exec api node seed.js   # optional: insert sample courses
```

Open http://localhost:5000 (health check: http://localhost:5000/api/health).

## Run only the API container

```bash
docker build -t course-api .
docker run --env-file .env -p 5000:5000 course-api
```

Inside a container `localhost` is the container itself, so set `MONGO_URI` to
`mongodb://host.docker.internal:27017/course-api` to reach MongoDB on your laptop.

## Environment variables

| Name | Meaning |
|---|---|
| `PORT` | Port the server listens on (default 5000; Railway sets it) |
| `MONGO_URI` | MongoDB connection string (required) |

## Tests and CI

`npm test` runs the Jest + Supertest tests. `.github/workflows/ci.yml` (repo root) runs them on every
push to `main`, checks that the image builds, then starts the containers with Docker Compose and tests them.

## Deploy on Railway

1. New Project → Deploy from GitHub repo → this repo, with **Root Directory** `/lab10`.
2. **+ New → Database → MongoDB**, then set `MONGO_URI=${{MongoDB.MONGO_URL}}` on the backend service.
3. Settings → Networking → **Generate Domain**.
4. Settings → turn on **Wait for CI**.
