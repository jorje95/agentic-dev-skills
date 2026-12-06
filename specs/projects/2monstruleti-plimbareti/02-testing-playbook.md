# 2MonstruletiPlimbareti — Stage 3: Testing Playbook & Verification Matrix

- **Project Slug:** `2monstruleti-plimbareti`
- **Design Reference:** [01-design.md](./01-design.md)
- **Last Updated:** 2026-12-06

---

## 1. Backend Testing Matrix (`Node 22 + Vitest`)

| Test Target | Tooling | Key Scenarios Covered | Command |
| :--- | :--- | :--- | :--- |
| `db.ts` (SQLite persistence & baseline seeding) | Vitest + `:memory:` SQLite | Schema migration idempotency, baseline seeding from `trip.json`, snapshot history ordering, lowest-seen & delta calculation, target-hit detection (`<= target` or `>= 10%` drop) | `pnpm --filter server test` |
| `report.ts` (Rich HTML email generator) | Vitest | Renders `2MonstruletiPlimbareti` branding, escapes user note / XSS payloads, includes flights table, booking links, stays, itinerary, and custom note | `pnpm --filter server test` |
| `api.ts` (Fastify HTTP endpoints) | Vitest + Fastify `inject()` | `GET /api/health`, `GET /api/trips`, `GET /api/trips/:slug`, `404` on unknown slug, `GET /api/trips/:slug/report.html`, `POST /api/trips/:slug/share-email` input validation (rejects invalid email addresses, returns clear 503 when SMTP unconfigured) | `pnpm --filter server test` |

## 2. Frontend / PWA Testing Matrix (`React 19 + Vitest + Testing Library`)

| Component | Tooling | Scenarios | Command |
| :--- | :--- | :--- | :--- |
| App Shell & Sidebar | Vitest + RTL | Renders `2MonstruletiPlimbareti` sidebar projects, switches tabs (`Overview`, `Flights`, `Stays`, `Itinerary`), toggles Light/Dark/System theme | `pnpm --filter web test` |
| Share Report Modal | Vitest + RTL | Validates email input, previews/downloads HTML report, displays clear SMTP setup message or sent confirmation | `pnpm --filter web test` |
| PWA & Production Build | Vite + `tsc --noEmit` | Emits `manifest.webmanifest`, service worker (`sw.js`), SVG/PNG icons, zero TypeScript errors | `pnpm build` |

## 3. High-Risk Edge Cases & Failure Modes

1. **Git repo offline / token missing on startup:** App still boots cleanly using local fallback sample/bundled trip data (or previously cloned cache in `/data/repo`) and reports warning in `/api/health`.
2. **Kiwi MCP rate-limit or transient network error:** Partial refresh succeeds for healthy watches, logs error in `refresh_runs`, never overwrites last known good price with `0` or `NaN`.
3. **HTML Injection in Share Note:** Any personal note typed into the Share Report modal MUST be HTML-escaped before interpolating into the rich HTML email.
4. **SMTP Unconfigured:** Clicking Share Report still allows **Preview Report** & **Download HTML**, and shows an actionable banner explaining which `SMTP_*` env vars to set on TrueNAS.
