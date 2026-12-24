# Campus Event Registration System

A full-stack event management and student registration app built with React (Vite), Express, MongoDB, and Mongoose.

## DEPLOYMENT LINK

Frontend:
   https://fsd3-mt2-frontend-i16o.onrender.com/

Backend:
   https://fsd3-mt2-backend-ovjp.onrender.com/

   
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


## Student

Name: **Ashwani**  
Roll Number: **2500320100335**


## DEPLOYMENT LINK

Frontend:
   https://fsd3-mt2-frontend-i16o.onrender.com/

Backend:
   https://fsd3-mt2-backend-ovjp.onrender.com/