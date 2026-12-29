# Architecture & Phase 0 Audit — Gaurav Mali Portfolio

## 1. Workspace Audit
- **Workspace path:** `d:\Personal Portfolio Website`
- **Initial state:** Empty directory (no pre-existing source files to preserve or conflict with).
- **Detected runtime environment:**
  - Node.js `v24.21.0`
  - npm `11.19.0`
  - Python `3.12.10`

## 2. System Architecture

The application separates **Frontend (React + Vite + TypeScript)**, **Structured Content (`src/data/`)**, **Integration Layer (`src/services/`)**, and **Backend (`backend/` FastAPI)** so secrets never reach the browser and portfolio data can be edited without touching UI components.

```
[ Browser / Vercel ]
   ├── React 19 + TypeScript + Vite + Tailwind CSS v4 + Motion + Lucide
   ├── React Router (/, /projects/:slug, *)
   ├── Structured Data Layer (src/data/*.ts)
   ├── GitHub REST API client (with curated fallback)
   └── AskGauravAI & Contact Form ──► HTTPS JSON API ──► [ FastAPI Backend ]
                                                            ├── Rate limiting & validation
                                                            ├── Verified KB retrieval (knowledge_base.json)
                                                            ├── Server-side LLM (Gemini / OpenAI) + grounded fallback
                                                            └── Contact delivery (Webhook / SMTP / explicit status)
```

## 3. Verified vs. Missing / Editable Information

Per the project's strict factual integrity rules, no fabricated details are invented:

| Item | Status | Action |
|---|---|---|
| Name, Tagline, Positioning | Provided | Used verbatim |
| LinkedIn URL (`https://www.linkedin.com/in/mali-gaurav1606/`) | Provided | Wired directly |
| GitHub username & URL | Missing | Configurable via `VITE_GITHUB_USERNAME` & `src/data/profile.ts` |
| Public contact email | Missing | Configurable placeholder (`src/data/profile.ts`), clearly labeled |
| Profile photograph | Missing | Tasteful monogram/portrait placeholder with drop-in instructions |
| Resume PDF | Missing | Wired to `/resume/Gaurav-Mali-Resume.pdf` with clear missing-file notice until user supplies PDF |
| NoteVault vs. NoteMind AI | Needs confirmation | Noted transparently inside the project case study |
| Project GitHub repo URLs & Live demo URLs | Missing | Optional fields in `src/data/projects.ts`; hidden or marked "Pending link" |
| Project screenshots & event photos | Missing | Clean architectural placeholders; never fabricated photos |
| Previous education (2022–2025) institution & degree | Needs confirmation | Marked editable placeholder |
| Role/dates at InnovationsHub Services Pvt. Ltd. | Missing | Listed with editable fields; no invented title or responsibilities |
| Certifications list | Missing | Editable placeholder entries ready to populate |
| TEAM AKATSUKI prize | Subject to verification | Labeled with verification badges matching source wording |
| LLM API Key (`GEMINI_API_KEY` or `OPENAI_API_KEY`) | Requires user credential | Backend supports both; includes safe grounded retrieval mode when unset |
| Contact delivery SMTP / Webhook URL | Requires user credential | Backend validates, rate-limits, checks honeypot, and reports real delivery status |

## 4. Implementation Checklist
- [x] Phase 0: Audit workspace & document architecture
- [ ] Phase 1: Frontend foundation, design tokens, Navbar, Footer, Hero
- [ ] Phase 2: About, Skills, Projects, Case Study detail pages, Experience, Education, Certifications
- [ ] Phase 3: Achievements & Hackathon wall with expandable cards & timeline
- [ ] Phase 4: FastAPI backend (AI Recruiter Assistant + Contact API), GitHub integration, Resume download
- [ ] Phase 5: Motion choreography, accessibility, SEO, responsive polish
- [ ] Phase 6: Run production build, backend tests, and verification checks
- [ ] Phase 7: Deployment config, README, and final implementation report
