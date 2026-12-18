# ClickCodeCrack — Architecture

## Overview

Single-page vanilla JS frontend + Vercel serverless API + optional Neon Postgres.
No build step: what is in the repo is exactly what ships. This keeps deploys instant
and the site fast on low-end phones.

```
Browser (PWA)
  index.html + css/styles.css + js/data.js + js/app.js
  sw.js (app-shell cache, offline fallback)
        │
        ├── demo mode (no DATABASE_URL): localStorage
        │     ccc_users / ccc_session / ccc_enrollments / ccc_wishlist / ccc_logic
        │
        └── server mode: fetch /api/*
              api/auth.js · api/courses.js · api/enrollments.js · api/health.js
                    │
              lib/db.js → pg Pool → Neon Postgres
                    ccc_users · ccc_sessions · ccc_enrollments
```

## Key Decisions

- **Catalog as data, shared everywhere.** `js/data.js` is UMD: the browser uses
  `window.CCC_DATA`, `/api/courses` and `/api/enrollments` `require()` the same file.
  One source of truth for courses, categories, testimonials, FAQ and the LogicLagao bank.
- **Demo-first.** The frontend calls `/api/health` on boot. If `database:false`,
  auth/enroll/progress run on localStorage (SHA-256 hashed passwords, clearly labelled
  demo mode in the UI). If `database:true`, the same UI uses the API with scrypt-hashed
  passwords and an HttpOnly session cookie. No UI changes needed to go live with a DB.
- **Login-gated enrollment with resume.** Enroll while logged out stores a pending
  action; after login/register it runs automatically.
- **Tables auto-create.** `lib/db.js` runs `CREATE TABLE IF NOT EXISTS` once per cold
  start, so a fresh Neon database needs zero manual setup.
- **PWA.** Manifest (`public/manifest.webmanifest`) with 192/512/maskable/apple icons,
  `display: standalone`, shortcuts to Courses and LogicLagao. Service worker (`/sw.js`,
  root scope) caches the app shell, serves navigations network-first with cache/offline
  fallback, static assets stale-while-revalidate, and never caches `/api/*`.
  Install buttons use `beforeinstallprompt` with iOS/manual fallback instructions.
- **Animation safety.** Reveal-on-scroll starts from visible content; JS adds the hidden
  state only when IntersectionObserver exists and reduced-motion is off, plus a timed
  fallback forces everything visible. Counters likewise always end at their final value.
- **Responsive.** Breakpoints at 1100 / 900 / 680 / 400px. Categories and courses are
  2-per-row on phones; bottom navigation appears ≤680px; touch targets ≥44px;
  `overflow-x:hidden` guards against horizontal scroll.

## Data Model

- `ccc_users(id, name, email UNIQUE, password_hash, created_at)`
- `ccc_sessions(token_hash PK, user_id FK, expires_at, created_at)` — only the SHA-256
  of the session token is stored; the cookie holds the raw token.
- `ccc_enrollments(id, user_id FK, course_id, progress JSONB, created_at, UNIQUE(user_id, course_id))`
  — `progress` is an array of completed module indexes.

## Security Notes

- Passwords: scrypt (server) / SHA-256+salt (demo, device-only, labelled as demo).
- Session cookie: `HttpOnly; SameSite=Lax`, `Secure` in production, 30-day expiry.
- All SQL is parameterised. Course IDs are validated against the catalog before writes.
- No secrets in the repo; `DATABASE_URL` comes from environment variables only.

## Future Upgrades (when needed)

- Payments (Razorpay) for paid enrollment, replacing the current free enroll action.
- Course content pages / video player per module.
- Admin panel for adding courses without editing `js/data.js`.
- Email verification + password reset.
- Move LogicLagao streaks server-side for cross-device sync.
