# Verdara Institute — Organization Website

## Original problem statement
Build a website that has the following functionality:
- About the organization
- Activities
- Expected Impact
- Implementation of Projects and Activities
- Capacity Building and Technology Transfer
- Evaluation
- Partnerships
- Team / Staff
- Contact

## Implementation summary
Built as a hybrid marketing site for **Verdara Institute** (placeholder climate/sustainability research nonprofit). Single-page landing with smooth-scroll navigation across all 9 sections, plus dedicated routes for `/activities`, `/team`, `/partnerships`, `/contact`. Contact form persists submissions to MongoDB.

## Architecture
- **Backend:** FastAPI on `:8001`, Mongo via `MONGO_URL`. Routes at `/api/*`.
- **Frontend:** React 19 + Tailwind + shadcn/ui. Smooth scroll with `lenis`, micro-animations with `framer-motion`.
- **Theme:** Earthy/organic light theme (sage green primary `hsl(106 23% 33%)`, terracotta accent `hsl(11 41% 58%)`) — sourced from design_agent guidelines.
- **Typography:** Cormorant Garamond (display) + Manrope (body), both via Google Fonts.

## User personas
- Funders & policy makers evaluating the institute's credibility/programs.
- Implementation partners exploring collaboration.
- Researchers / fellowship applicants.
- Press & general public.

## Core requirements (static)
1. About / mission / vision / pillars
2. Activities — programs catalog (cards)
3. Expected Impact — quantitative metrics + qualitative outcomes
4. Implementation — phased methodology
5. Capacity building & technology transfer — training, open toolkits, fellowships
6. Evaluation — MEL framework + annual public report
7. Partnerships — marquee + categorized partner grid
8. Team — leadership profiles
9. Contact — form persisted to DB

## What's been implemented (2026-05-01)
- **Backend** (`/app/backend/server.py`):
  - `GET /api/` — health
  - `POST /api/contact` — validate + persist contact submissions (Pydantic + EmailStr)
  - `GET /api/contact` — list submissions (sorted desc)
  - `GET /api/org/info` — org metadata
  - `POST/GET /api/status` — kept from template
- **Frontend**:
  - `App.js` — BrowserRouter with home + 4 detail routes; SmoothScroll wrapper; sonner Toaster.
  - `components/Header.jsx` — glass header, in-page anchor scroll via lenis, mobile menu.
  - `components/Footer.jsx` — dark moss-green footer (per design guidelines).
  - `components/sections/{Hero,About,Activities,Impact,Implementation,CapacityBuilding,Evaluation,Partnerships,Team,Contact}.jsx`
  - Detail pages: `pages/{ActivitiesPage,TeamPage,PartnershipsPage,ContactPage}.jsx`
  - Centralized copy in `src/data/site.js`.
- **Testing:** `testing_agent_v3` ran a full backend + frontend pass — **12/12 backend tests, 100% frontend pass.**

## Notes / non-blocking observations
- `GET /api/contact` is currently public (lists PII). To productionize, gate behind admin auth.
- CORS uses `*` for now; tighten in production.

## Prioritized backlog
- **P0** — none outstanding for MVP.
- **P1** — admin login + protected `/api/contact` listing & dashboard.
- **P1** — replace placeholder copy with real org content.
- **P2** — newsletter signup, blog/news section, multi-language (EN/FR/ES) toggle.
- **P2** — Resend or SendGrid integration to email-notify staff on each submission.
- **P2** — public registry page for evaluation reports / open toolkits.

## Next tasks
- (User decision) Replace placeholder content with real organization data, or add CMS layer.
- (User decision) Decide on email-notification integration (SendGrid / Resend) when ready.
