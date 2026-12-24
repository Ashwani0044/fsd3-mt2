# Campus Event Registration System

A full-stack event management and student registration app built with React (Vite), Express, MongoDB, and Mongoose.

## Features

- Create, search, list, and delete campus events.
- Register students for available events with duplicate and capacity checks.
- View registrations together with their selected event details.
- Dashboard totals for events and registrations.

## Prerequisites

- Node.js 20.19 or newer and npm.
- MongoDB locally, or a MongoDB Atlas connection string.

## Local setup

1. Configure the backend:

   ```powershell
   cd backend
   Copy-Item .env.example .env
   ```

   Set `MONGODB_URI` in `backend/.env` to your MongoDB connection string. The application explicitly selects the database `Campus EventDB` using Mongoose's `dbName` option, regardless of the database path in the URI.

2. Install and start the backend:

   ```powershell
   npm install
   npm run dev
   ```

   The API runs at `http://localhost:5000` by default.

3. In a separate terminal, configure and start the frontend:

   ```powershell
   cd frontend
   Copy-Item .env.example .env
   npm install
   npm run dev
   ```

   Open the Vite URL shown in the terminal (normally `http://localhost:5173`). The frontend API base URL defaults to `http://localhost:5000`; set `VITE_API_BASE_URL` when the backend runs elsewhere.

## Environment variables

### Backend (`backend/.env`)

| Variable | Purpose | Example |
| --- | --- | --- |
| `PORT` | HTTP port (Render supplies this automatically) | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/` |
| `FRONTEND_URL` | Comma-separated allowed deployed frontend origins | `https://your-app.onrender.com` |

### Frontend (`frontend/.env`)

| Variable | Purpose | Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend origin, without an API path | `http://localhost:5000` |

Never commit `.env` files or real database credentials. Set production secrets through the Render dashboard.

## API

- `GET /` — health check.
- `POST /api/events`, `GET /api/events?search=...`, `DELETE /api/events/:id`.
- `POST /api/registrations`, `GET /api/registrations`.

## Deploying on Render

Create and configure MongoDB Atlas first, then deploy the backend and frontend:

### Backend — Render Web Service

1. Create a **Web Service** from this GitHub repository.
2. Set **Root Directory** to `backend`.
3. Set **Runtime** to `Node`.
4. Set **Build Command** to `npm install`.
5. Set **Start Command** to `npm start`.
6. Add environment variables:
   - `MONGODB_URI`: your MongoDB Atlas URI. The app selects `Campus EventDB` automatically.
   - `FRONTEND_URL`: the exact deployed frontend origin, for example `https://campus-events-ui.onrender.com`. Multiple origins may be comma-separated.
   - Render sets `PORT`; do not hardcode it.

### Frontend — Render Static Site

1. Create a **Static Site** from the same GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Set **Build Command** to `npm install && npm run build`.
4. Set **Publish Directory** to `dist`.
5. Add `VITE_API_BASE_URL` with the deployed backend origin, for example `https://campus-events-api.onrender.com` (no trailing slash or `/api`).
6. If using React Router, add a rewrite from `/*` to `/index.html` with status `200`.
7. After deployment, set the backend's `FRONTEND_URL` to this static site's origin and redeploy the backend if needed.

The backend permits local Vite origins (`localhost:5173` and `localhost:4173`) as well as origins listed in `FRONTEND_URL`.

## Student

Name: **Ashwani**  
Roll Number: **<YOUR_ROLL_NUMBER>**