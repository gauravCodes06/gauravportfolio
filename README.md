# Gaurav Mali — Developer Portfolio

> **Building Ideas. Engineering Possibilities.**

A production-ready personal developer portfolio built with **React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React**, paired with a **Python FastAPI** backend for the **Ask Gaurav AI** recruiter assistant and validated contact form.

---

## Key Features

- **Premium Dark + Forest Green Design System** (`#0B1110`, `#111B18`, `#17231F`, `#2E7956`, `#8CB99A`, `#F4F7F4`, `#A2B0A8`, `#26352E`)
- **Responsive Sticky Navbar** with smooth scrolling, active section highlighting, and accessible mobile menu
- **Editorial Hero Section** with ambient forest-green glow, clear CTAs, social links, and honest profile photo placeholder
- **About & Developer Journey** separating verified details from editable placeholders
- **Skills & Technologies** grouped by domain (no fake skill percentages)
- **Filterable Featured Projects** with dedicated **Case Study Detail Pages** (`/projects/:slug`) and conceptual architecture diagrams:
  - NoteVault / NoteMind AI
  - AI Attention Tracking
  - FinGenius
  - PlaceWell
  - Farm2Value (4 modules: AgroShare, AI Crop Profit Advisor, Direct Farm Marketplace, Smart Farmer Dashboard)
- **Achievements & Hackathon Wall** with expandable cards and transparent verification notes
- **Experience & Education Vertical Timeline** (editable placeholders for missing titles/dates)
- **Certifications Grid** (editable slots ready for real credentials)
- **GitHub REST API Integration** with graceful unconfigured/offline fallback (no fabricated stats)
- **Ask Gaurav AI Recruiter Assistant** — floating bottom-right chat drawer powered by FastAPI + verified `knowledge_base.json` retrieval + optional Gemini/OpenAI LLM integration
- **Validated Contact Form** — client + server validation, honeypot spam protection, rate limiting, and honest delivery reporting
- **Resume Download Check** — verifies `/resume/Gaurav-Mali-Resume.pdf` exists before triggering download

---

## Quick Start (Local Development)

### 1. Frontend

```bash
npm install
cp .env.example .env.local
npm run dev
```

Frontend runs at `http://localhost:5173`. In development, `/api/*` requests proxy automatically to `http://127.0.0.1:8000`.

### 2. Backend (FastAPI)

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

API health check: `http://127.0.0.1:8000/api/health`

Run backend tests:

```bash
pytest backend/tests -v
```

---

## Content Management (No Component Edits Needed)

All portfolio content is cleanly separated under `src/data/`:

| File | Purpose |
|---|---|
| `src/data/profile.ts` | Name, tagline, bio, interests, social links, photo & resume paths |
| `src/data/skills.ts` | Candidate technical skills by category |
| `src/data/projects.ts` | All 5 projects, modules, architecture layers, links, and status |
| `src/data/achievements.ts` | Hackathons, prizes, roles, verification notes, photo/certificate slots |
| `src/data/experience.ts` | Education & experience timeline (editable missing details) |
| `src/data/certifications.ts` | Certifications placeholder list |
| `backend/knowledge_base.json` | Verified knowledge base queried by Ask Gaurav AI |

Keep `src/data/*` and `backend/knowledge_base.json` in sync whenever you update projects, roles, or achievements.

---

## Adding Your Real Assets

1. **Profile photograph:** Place your photo in `public/images/gaurav-portrait.jpg` and set `photoUrl: '/images/gaurav-portrait.jpg'` in `src/data/profile.ts`.
2. **Resume PDF:** Place your resume at `public/resume/Gaurav-Mali-Resume.pdf`. The UI will automatically detect it and trigger direct downloads.
3. **Project screenshots / Event certificates:** Add real images in `public/images/projects/` or host them in Firebase Storage, then link them in `src/data/projects.ts` and `src/data/achievements.ts`.

---

## Environment Variables

### Frontend (`.env.local` or Vercel Environment Variables)
- `VITE_API_BASE_URL` — Public HTTPS URL of your deployed FastAPI backend (leave empty in local dev to use Vite's `/api` proxy).
- `VITE_GITHUB_USERNAME` — Your public GitHub username for live repository fetching.
- `VITE_CONTACT_EMAIL` — Your public email address.
- `VITE_LINKEDIN_URL` — Defaults to `https://www.linkedin.com/in/mali-gaurav1606/`.

### Backend (`backend/.env` or Host Secrets)
- `CORS_ORIGINS` — Comma-separated list of allowed frontend origins (include your Vercel URL).
- `GEMINI_API_KEY` / `GEMINI_MODEL` — Optional server-side Google Gemini key (default model `gemini-2.5-flash`).
- `OPENAI_API_KEY` / `OPENAI_MODEL` — Optional server-side OpenAI key (used if `GEMINI_API_KEY` is unset).
- `CONTACT_WEBHOOK_URL` — Optional webhook endpoint for contact form delivery.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_TO_EMAIL` — Optional SMTP email delivery credentials.

> **Security:** Never place `GEMINI_API_KEY`, `OPENAI_API_KEY`, or SMTP passwords in frontend `VITE_*` variables.

---

## Deployment

### Frontend → Vercel
1. Push this repository to GitHub.
2. Import the project in **Vercel** (root directory: `.`).
3. Build command: `npm run build` · Output directory: `dist` (SPA rewrites and security headers are preconfigured in `vercel.json`).
4. Add `VITE_API_BASE_URL`, `VITE_GITHUB_USERNAME`, and `VITE_CONTACT_EMAIL` in Vercel Environment Variables.

### Backend → Render / Railway / Fly.io
1. Deploy the `backend/` folder as a Python web service.
2. Build command: `pip install -r requirements.txt`
3. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Set `CORS_ORIGINS` to your Vercel domain plus `http://localhost:5173`, and add optional LLM / SMTP / webhook secrets.

---

## Verification & Current Status

- Frontend build (`npm run build`): verified locally (see final report in chat for exact output).
- Backend tests (`pytest backend/tests -v`): verified locally against FastAPI `TestClient`.
- Deployment: Ready for Vercel + FastAPI hosting (not yet deployed to a live URL; requires user hosting accounts & credentials).
