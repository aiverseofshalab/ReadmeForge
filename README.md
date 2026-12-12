# ReadmeForge

A calm, guided web app for crafting clean GitHub profile `README.md` files from your real engineering background. Built with Next.js (App Router), Tailwind CSS, Framer Motion, Node.js/Express, and the Anthropic Claude API (`@anthropic-ai/sdk`).

## Project structure

- `frontend/` — Next.js App Router web app (landing page, 6-step wizard, streaming preview & refine studio).
- `backend/` — Express API service (`POST /api/generate`, `POST /api/refine`, `GET /api/health`) with `zod` validation, `helmet`, strict CORS, rate limiting, and SSE streaming.
- `backend/prompts/readmeSystemPrompt.js` — System prompt and theme palette specification.

## Local setup

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env and set your real ANTHROPIC_API_KEY
npm install
npm run dev
```

Backend environment variables (`backend/.env`):

```env
PORT=4000
NODE_ENV=development
ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
CLAUDE_MODEL=claude-sonnet-5-5
CORS_ORIGIN=http://localhost:3000
```

Run the backend test suite:

```bash
cd backend
npm test
```

Test `POST /api/generate` with `curl` (streams SSE `{ markdown }` chunks):

```bash
curl -N -X POST http://localhost:4000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "basics": {
      "fullName": "Aarav Mehta",
      "githubUsername": "aaravmehta",
      "jobTitle": "Software Engineer",
      "tagline": "Building reliable backend systems.",
      "location": "Bengaluru, India",
      "education": { "degree": "B.Tech CS", "college": "NIT Surathkal" }
    },
    "skills": { "languages": ["TypeScript", "Go"] },
    "style": { "theme": "Navy and Sky", "tone": "professional" }
  }'
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Frontend environment variables (`frontend/.env.local`):

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

Open `http://localhost:3000` in your browser.

## Deployment

### Deploy Backend to Render

1. Create a new **Web Service** on Render connected to this repository.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `npm start`.
5. Add environment variables in Render:
   - `NODE_ENV=production`
   - `ANTHROPIC_API_KEY=<your-anthropic-api-key>`
   - `CLAUDE_MODEL=claude-sonnet-5-5`
   - `CORS_ORIGIN=https://<your-vercel-domain>.vercel.app`
6. Set **Health Check Path** to `/api/health`.

### Deploy Frontend to Vercel

1. Import this repository in Vercel.
2. Set **Root Directory** to `frontend`.
3. Framework Preset: **Next.js**.
4. Add environment variable:
   - `NEXT_PUBLIC_API_BASE_URL=https://<your-render-service>.onrender.com`
5. Deploy and copy your Vercel production URL back into `CORS_ORIGIN` on Render.
# ReadmeForge
