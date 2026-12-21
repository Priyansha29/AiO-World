<div align="center">

# AiO World

**One browser tab for academics, career prep, student tools, and downtime.**

React 19 · Vite 8 · Tailwind CSS v4 · Express 5 · TypeScript

[Platform Lanes](#platform-lanes) · [Toolbox](#toolbox) · [Architecture](#architecture) · [Local Setup](#local-setup) · [Verification](#verification)

</div>

---

## Overview

Student life is scattered across LMS portals, PDFs, spreadsheets, and single-purpose websites. AiO World brings those workflows into one client-first web application backed by a lightweight Express API — no mandatory sign-up wall, zero bloat, and deterministic software wherever math is enough.

---

## Platform Lanes

| Lane | Routes | What it handles |
| :--- | :--- | :--- |
| **Learn** | `#/learn/resources`, `#/learn/library`, `#/learn/subjects`, `#/learn/notes` | Searchable student directory, reading shelf, subject guides and personal study notes |
| **Career** | `#/career/placement-prep`, `#/career/roadmaps`, `#/career/internships`, `#/career/resume` | Roadmaps, project briefs, interview practice, opportunity directories and resume tools |
| **Tools** | `#/tools`, `#/tools/:id` | Academic, career, networking and developer tools |
| **Fun & Focus** | `#/fun`, `#/play/guess-who`, `#/focus` | Mood-based discovery catalog, Guess Who mini-game, and ambient day/night focus room (`ElsewhereHero` + Web Audio synthesizer) |
| **Sidequests** | `#/sidequests` | Individual activities, time filters, weekly challenges and saved ideas |

---

## Student resources

Open [Student resources](https://aio-world.vercel.app/#/learn/resources) from the homepage. Filter by topic and access type, or search by exam, provider, skill or subject. Titles open the provider in a new tab. Fees, application windows and eligibility are maintained by the providers. Internship, job and event pages link to their catalogues.

[Subject notes](https://aio-world.vercel.app/#/learn/subjects) include a worked example and a question with a hidden answer. Use **Download .md** for notes with links or **Print or save as PDF** for the revision sheet. Old college setup links now open Subjects. The frontend no longer reads a college profile or sends a college header. The backend college endpoints remain available for compatibility.

[YouTube playlists](https://aio-world.vercel.app/#/learn/playlists) can be filtered by language and subject. [Free certificates](https://aio-world.vercel.app/#/learn/certificates) only lists resources marked `Free certificate`. An optional paid verification or university credit is separate. Check the provider’s current rules before adding or changing this label.

Bookmarks and personal notes stay in browser storage under `aioworld.resources.saved` and `aioworld.learn.notes`. Use **Export all (.md)** to keep a copy of your notes. If storage is blocked, a warning explains that changes only last until reload.

Edit the directory in `frontend/src/features/resources/`. The original catalogue is in `resources.js`, extra courses and readings are in `supplements.js`, and video series are in `playlists.js`. Revision sheets live in `frontend/src/features/learn/subjects/data/guides.js`. Keep IDs stable for existing bookmarks. Choose a collection from `sections.js`, use subject keys from `shared/taxonomy.js`, and include a concrete first task. Use an official HTTPS link and check access terms. Tests check catalogue structure and subject coverage without contacting external websites.

## Toolbox

All calculation logic lives in isolated, DOM-free ESM modules under `frontend/src/features/tools/domain/` and `frontend/src/features/career/domain/`:

- **Academic**: Attendance (75% skip/recovery planner), CGPA / SGPA Calculator, Marks & Reverse Percentage, Relative Grading (mean, median, SD, z-score, percentile)
- **Career**: Indian Salary / CTC Breakdown (FY 2024–25 & 2025–26 slabs, §87A rebate, surcharge, cess), Resume Builder, ATS Scanner, Resume Rooster
- **Networking**: IPv4 CIDR Inspector (`/0`–`/32`, RFC 3021 `/31` point-to-point, binary masks), Subnet Planner (by host or subnet count)
- **Developer**: JSON Formatter & Error Locator, Base64 UTF-8 Codec, URL Percent Codec, Regex Tester (global & named groups), Color Space Converter (HEX / RGB / HSL)
- **General**: Unit Converter (length, mass, volume, data, temperature with absolute-zero guards), Unix Timestamp Converter, IANA Time Zone Converter, Live Currency Converter

---

## Architecture

```text
AiO-World/
├── frontend/
│   ├── components.json             # shadcn/ui configuration (@/* alias)
│   ├── tsconfig.json
│   └── src/
│       ├── components/
│       │   ├── ui/elsewhere-hero.tsx   # Day/night hero + live Web Audio engine
│       │   ├── Navbar.jsx / Explore.jsx / Footer.jsx
│       │   └── platform/           # Shared lane shell & catalog explorer
│       ├── features/
│       │   ├── career/             # Roadmaps, Resume Builder, ATS, Rooster
│       │   ├── learn/              # Library, subjects and notes
│       │   ├── resources/          # Shared student resource directory
│       │   ├── play/               # Fun catalog, Guess Who, Focus soundscape
│       │   ├── sidequests/         # Interests, activities and saved picks
│       │   └── tools/              # Calculators (pure domain + React UI)
│       ├── lib/utils.ts
│       └── router/hash-router.js
│   └── test/                       # Domain and catalogue tests
└── backend/
    └── src/
        ├── app.ts                  # Express 5 + CORS + terminal error handler
        ├── routes/colleges.ts
        └── modules/
            ├── currency/           # Keyless open.er-api.com integration
            └── sidequests/
```

---

## Local Setup

Requires **Node.js 22+** and **npm 10+**.

### 1. Install dependencies

```bash
npm --prefix frontend install
npm --prefix backend install
```

### 2. Environment variables (optional)

Both services boot with sensible defaults. Copy `.env.example` if overriding ports or adding optional Supabase bucket credentials:

```bash
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

### 3. Run dev servers

```bash
# Terminal 1 — Express API (http://localhost:5000)
npm --prefix backend run dev

# Terminal 2 — Vite dev server (http://localhost:5173, proxies /api -> :5000)
npm --prefix frontend run dev
```

Useful direct routes in development:
- `#/` — Landing page with `ElsewhereHero` ambient header and platform lanes
- `#/focus` — Full-screen ambient focus & Web Audio soundscape room
- `#/demo` — Standalone `ElsewhereHero` component demo
- `#/tools` — Calculators and utilities

---

## Split Vercel deployment

The [student site](https://aio-world.vercel.app/) uses the `frontend` project root. Its `frontend/vercel.json` forwards `/api/*` to the [Express project](https://ai-o-world-i11n.vercel.app/) rooted at `backend`. If the API domain changes, update that destination. Local development uses the Vite proxy on port 5000.

After deploying, check [health through the frontend](https://aio-world.vercel.app/api/health), [Sidequests](https://aio-world.vercel.app/#/sidequests) and the [currency converter](https://aio-world.vercel.app/#/tools/currency-converter). The health URL should return JSON. Check both resume tools by opening each route directly and choosing a text PDF. The PDF reader and worker load in the browser when a file is selected.

[Sidequests](https://aio-world.vercel.app/#/sidequests) reads the public catalogue from `GET /api/sidequests/activities`. The page stores interests, saves and completed activities in the browser. Legacy social endpoints remain available for compatibility. The new page does not use them.

[Placement prep](https://aio-world.vercel.app/#/career/placement-prep) has DSA, SQL, system design and interview questions with hints and self-checks. Progress and the theme chosen via the palette button stay in the current browser. Clearing site data clears those preferences.

## Verification

Unit tests use Node.js's built-in `node:test` and `node:assert/strict` with zero third-party test runner dependencies.

```bash
# Run the complete test suite
npm --prefix frontend test
npm --prefix backend test

# Watch mode during development
npm --prefix frontend run test:watch

# Lint frontend (oxlint)
npm --prefix frontend run lint

# Production bundle check
npm --prefix frontend run build

# Backend TypeScript check
npm --prefix backend run typecheck
```

---

## License

[MIT](LICENSE) © 2026 Priyansha Gour & Harman

<sub>One day Priyansha will complete this project.</sub>
