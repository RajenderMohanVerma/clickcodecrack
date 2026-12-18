# ClickCodeCrack 🚀

**Click Karo. Code Karo. Crack Karo.**

Beginner-friendly live and self-paced coding courses — DSA, Development, AI & Data Science, GATE, Cloud & DevOps, and Placement Prep — in simple English, with real projects, mentors, and a daily **LogicLagao** challenge. Installable on phone as an app (PWA).

> **Live website:** _deploy pending — link will be added here after Vercel hosting (expected: https://clickcodecrack.vercel.app)_
> **GitHub repository:** _will be added after the first push (repo name: `clickcodecrack`)_

## Features

- **Course platform home** — animated gradient hero with live search, animated counters, skills marquee
- **Course Categories** — Placement Prep, DSA & System Design, AI & Data Science, GATE, Development, Cloud & DevOps (mobile: 2 cards per row; tapping a category filters the catalog)
- **Popular Now, Live Courses, Self-Paced Courses** — course cards with rating, interested count, level, duration, ₹ pricing with discount, seats-left badges on live batches, wishlist hearts
- **Explore All Courses** — live search + filters (category, level, type) + sorting, with a friendly empty state
- **18 original courses** — each with a full detail view: overview, what you will learn, module-wise curriculum, instructor, outcomes, enroll button
- **Login-gated enrollment** — clicking Enroll while logged out opens login first, then automatically completes enrollment
- **My Dashboard** — enrolled courses, per-module progress checkboxes, progress bars, wishlist, LogicLagao streak
- **LogicLagao Daily Challenge** — a fresh DSA/logic MCQ every day (16-question bank), instant feedback with explanation, 60-second timer, hint, daily streak, practice mode
- **Testimonials carousel** (auto-slide, arrows, dots, swipe), Why Choose Us, mentors, FAQ accordion, newsletter with validation
- **Dark mode** with saved preference, fully readable contrast
- **Animations everywhere** — scroll-reveal, hover lifts, button ripple, modal/drawer transitions, marquee, counters, skeleton shimmer; respects `prefers-reduced-motion`; content never stays blank if animation fails
- **Responsive** — phone (~360–430px), tablet (~768–1024px), desktop (1280px+); touch targets ≥44px; no horizontal scroll
- **Installable PWA** — manifest, 192/512/maskable icons, apple-touch-icon, service worker with offline fallback, in-site **Install App** buttons (header, hero CTA area, footer, mobile bottom nav)

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | Vanilla HTML/CSS/JS (no framework) | Fastest load, zero build step, proven on MCA Study Wala |
| Backend | Vercel Serverless Functions (`api/`, Node.js) | Free tier friendly, scales automatically |
| Database | Neon Postgres via `pg` | Serverless Postgres; tables auto-create on first use |
| Auth | scrypt password hashing + HttpOnly session cookie | No plain passwords, no third-party auth dependency |
| PWA | Manifest + Service Worker | Installable app feel on Android & iOS |

**Demo mode:** if `DATABASE_URL` is not set, the site still works fully — accounts, enrollments, wishlist and progress are stored in the browser's localStorage, and the API returns a clear demo-mode response instead of crashing. Set `DATABASE_URL` to switch to server mode with real accounts.

## Run Locally

```bash
cd clickcodecrack
npm install        # only needed for server mode (pg); demo mode works without it
npm run dev        # http://localhost:3000
```

Open http://localhost:3000 — everything (search, filters, login, enroll, dashboard, LogicLagao, dark mode) works immediately in demo mode.

Regenerate PWA icons (needs Python + Pillow):

```bash
npm run icons      # python3 scripts/generate-icons.py
```

## Install as an App (Phone)

- **Android (Chrome):** open the website → tap **📲 Install App** (header/footer/bottom bar) → Install. The app appears on your home screen and opens full-screen.
- **iPhone (Safari):** open the website → Share button (⬆️) → **Add to Home Screen** → Add.
- Offline: previously visited pages open from cache; a friendly offline page is shown when nothing is cached.

## Database Setup (Neon)

1. Create a free project at [neon.tech](https://neon.tech) and copy the connection string.
2. Set it as `DATABASE_URL` (see `.env.example`) — locally in `.env`, or in Vercel → Project → Settings → Environment Variables.
3. Redeploy/restart. Tables (`ccc_users`, `ccc_sessions`, `ccc_enrollments`) are created automatically on first API call. Check `GET /api/health` → `"database": true`.

## Deploy (GitHub + Vercel)

1. Push this folder to a GitHub repository named **`clickcodecrack`**.
2. In [Vercel](https://vercel.com), **Add New → Project → Import** the `clickcodecrack` repo. Framework preset: **Other**. No build command needed.
3. (Optional, for real accounts) Add `DATABASE_URL` in Environment Variables before deploying.
4. Deploy. Every future `git push` auto-deploys.

## Project Structure

```
clickcodecrack/
├── index.html              # Single-page site (hero, categories, courses, LogicLagao, …)
├── offline.html            # PWA offline fallback page
├── css/styles.css          # Design system, animations, responsive breakpoints, dark mode
├── js/data.js              # Original catalog: 18 courses, testimonials, mentors, FAQ, LogicLagao bank
├── js/app.js               # UI logic: filters, auth, enroll, dashboard, LogicLagao, PWA install
├── api/
│   ├── auth.js             # register / login / logout / me (scrypt + session cookie)
│   ├── courses.js          # catalog API
│   ├── enrollments.js      # enroll, list, save progress
│   └── health.js           # database/demo mode check
├── lib/db.js               # Neon pool, table setup, session helpers
├── public/
│   ├── logo.svg            # CCC </> + cursor logo
│   ├── manifest.webmanifest
│   └── icons/              # 192, 512, maskable, apple-touch PNG icons
├── scripts/generate-icons.py
├── sw.js                   # Service worker (app shell + offline)
├── dev-server.js           # Local static + API dev server
├── vercel.json · robots.txt · sitemap.xml
└── docs/ARCHITECTURE.md
```

## API Summary

| Endpoint | Method | Description |
|---|---|---|
| `/api/health` | GET | `{ database: true/false, mode: "server" \| "demo" }` |
| `/api/courses` | GET | Full course catalog JSON |
| `/api/auth?action=register` | POST | `{name, email, password}` → creates account + session |
| `/api/auth?action=login` | POST | `{email, password}` → session cookie |
| `/api/auth?action=me` | GET | Current user or 401 |
| `/api/auth?action=logout` | POST | Clears session |
| `/api/enrollments` | GET / POST / PUT | List / enroll `{courseId}` / save progress `{courseId, progress[]}` |

All endpoints return demo-mode JSON (never crash) when `DATABASE_URL` is missing.

---

Made with ❤️ for learners · **Click Karo. Code Karo. Crack Karo.**

## Redesign (2026-12-18)

Spaces-inspired layout with original ClickCodeCrack content: "Create a Website" hero with editor mockup, Built for Everyone, Learn → Practice → Build, **Live Code Playground** (HTML/CSS/JS tabs, sandboxed preview, 4 templates, auto-save), Practice Any Language grid, Templates, Simple Pricing (Free/Plus/Pro with monthly-annual toggle), **CrackAI** demo tutor chat, Powerful Code Editor features, How It Works, support + educators sections — alongside all 18 courses, LogicLagao, auth/dashboard, PWA install and full SEO (schema: Organization, WebSite, SoftwareApplication, FAQPage).

