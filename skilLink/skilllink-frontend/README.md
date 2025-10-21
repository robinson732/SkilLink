# SkillLink Frontend

This is a lightweight React + Vite frontend scaffold for the SkillLink backend.

Environment
- Set VITE_API_BASE_URL to point at the backend API (defaults to http://localhost:5000/api).

Scripts
- npm run dev — start Vite dev server
- npm run build — build production bundle
- npm run preview — preview the built bundle

Docker
- The included Dockerfile builds the app and serves it with nginx.
- A top-level docker-compose.yml is provided for local wiring to the backend.
