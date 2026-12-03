# CampusConnect React frontend

A responsive React + Vite UI for discovering campus events, viewing event details, registering, and viewing your registrations.

## Run locally

1. Copy `.env.example` to `.env` and set `VITE_API_URL` to the FastAPI backend URL (defaults to `http://localhost:8000`).
2. From this folder run `npm install` and `npm run dev`.
3. Start the FastAPI app from `backend/backend` with `uvicorn app.main:app --reload`.

The UI uses the seeded student UUID by default. Set `VITE_STUDENT_ID` to another user UUID if needed. Event date and venue aren’t in the current database schema, so the interface asks users to check organizer details.
