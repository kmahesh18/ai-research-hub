# Deployment Guide: Render Backend + Vercel Frontend

This guide deploys:

- Frontend: <https://research-hub.maheshdev.tech> (Vercel)
- Backend API: <https://api.onrender.com> (Render)

## 1. Pre-deploy Quality Gate

Run these locally from repo root before every deployment:

Backend:

- cd backend
- /home/mahi/Documents/ResearchHub-AI-main/.venv/bin/python -m pytest tests -q

Frontend:

- cd frontend
- npm run lint
- npm run build

Current repository status after implementation:

- Backend tests passing: 26 passed
- Frontend lint passing
- Frontend build passing

## 2. Security First (Required)

You currently have real credentials in backend/.env. Rotate all of them in provider dashboards before going live:

- MongoDB user password/key
- Pinecone API key
- Cloudinary keys
- Gemini API key
- Supabase anon key
- JWT secret

After rotating, update provider env vars in Render and Vercel.

## 3. Backend on Render

### Service Type

- Web Service
- Root directory: backend
- Build command: pip install -r requirements.txt
- Start command: uvicorn app.main:app --host 0.0.0.0 --port $PORT

Render note:

- Do not manually set PORT in env vars for a Render web service.
- Render injects PORT automatically, and your start command should use $PORT exactly as above.

### Required Render Environment Variables

Set these in Render service environment settings:

- MONGODB_URI
- MONGODB_DB_NAME
- GEMINI_API_KEY
- JWT_SECRET
- JWT_ALGORITHM
- JWT_EXPIRATION_MINUTES
- APP_NAME
- DEBUG=false
- FRONTEND_ORIGINS=<https://research-hub.maheshdev.tech>

Optional but recommended:

- PINECONE_API_KEY
- PINECONE_INDEX
- SUPABASE_URL
- SUPABASE_ANON_KEY
- SUPABASE_BUCKET
- CLOUDINARY_CLOUD_NAME
- CLOUDINARY_API_KEY
- CLOUDINARY_API_SECRET
- OLLAMA_BASE_URL (typically unused on Render)
- PRELOAD_EMBEDDINGS=false (recommended on Render to avoid slow startup)
- MONGODB_SERVER_SELECTION_TIMEOUT_MS=5000
- MONGODB_CONNECT_TIMEOUT_MS=5000

### Health Checks

- Root health: GET /
- Docs: GET /docs
- Admin health (auth required): GET /api/admin/health

WebSocket note:

- Render web services support WebSockets.
- If your API is at <https://api.onrender.com>, use <wss://api.onrender.com> for WebSocket URLs.
- Same host is fine for HTTPS and WSS; only the protocol changes (https -> wss).

## 4. Frontend on Vercel

### Project Settings

- Root directory: frontend
- Install command: npm install
- Build command: npm run build
- Output directory: dist

### Vercel Environment Variables

Set for Production:

- VITE_API_BASE_URL=<https://api.onrender.com/api>
- VITE_WS_BASE_URL=<wss://api.onrender.com>
- VITE_SITE_URL=<https://research-hub.maheshdev.tech>

### Routing and API proxy

A vercel.json has been added in frontend/vercel.json with:

- /api/* rewrite to api.onrender.com
- SPA rewrite to /index.html
- Basic security headers

## 5. DNS Setup for .tech Domain

In your DNS provider:

1) Frontend host

- Record: CNAME
- Host: research-hub
- Value: cname.vercel-dns.com

Then in platform dashboards:

- Add custom domain research-hub.maheshdev.tech in Vercel
- Keep backend hosted on api.onrender.com in Render

## 6. SEO Baseline Included

Implemented files:

- frontend/index.html
- Includes title, description, canonical, OG, Twitter tags, and robots metadata.
- frontend/public/robots.txt
- frontend/public/sitemap.xml

Recommended next SEO steps:

- Replace vite.svg with a real brand favicon and social preview image
- Submit sitemap URL in Google Search Console
- Add per-route meta tags for major public pages if marketing pages are added later

## 7. Post-Deploy Smoke Test

Run these checks after both deployments complete:

Backend checks:

- GET <https://api.onrender.com/>
- GET <https://api.onrender.com/docs>

Frontend checks:

- Open <https://research-hub.maheshdev.tech>
- Login and register flow works
- Papers upload and indexing works
- Chat streaming works
- Draft editor websocket collaboration works
- Paper status websocket updates work

Cross-origin checks:

- Browser network panel shows successful API calls to api.onrender.com
- No CORS errors

## 8. Known Non-Blocking Warnings

- google.generativeai deprecation warning in backend (migration follow-up to google.genai)

## 9. Fast Rollback Plan

If frontend deploy breaks:

- Rollback to previous Vercel deployment from Vercel dashboard

If backend deploy breaks:

- Rollback Render service to previous successful deploy
- Re-check FRONTEND_ORIGINS and JWT/Mongo/Pinecone env vars
