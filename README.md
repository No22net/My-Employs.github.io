# My Employees

A simple employee list app built with React 19 and Vite.

## Features

- Shows the employee list
- Search by name

## Run with Docker

```bash
docker compose up --build
```

Open http://localhost:8080

Stop:

```bash
docker compose down
```

## Run without Docker

Requires Node 24.

```bash
npm ci
npm run dev
```

Open http://localhost:5173

## Test and build

```bash
npm test
npm run build
```

## Tech

- React 19
- Vite 8
- Vitest 5
- Docker + Nginx for production
