# 2MonstruletiPlimbareti — Stage 4: Implementation Stage & Subagent Ledger

- **Project Slug:** `2monstruleti-plimbareti`
- **Spec References:** [00-overview.md](./00-overview.md) | [01-design.md](./01-design.md) | [02-testing-playbook.md](./02-testing-playbook.md)
- **Workspace:** `/workspace/2monstruleti-plimbareti` (`jorje95/2monstruleti-plimbareti` — Private)
- **Last Updated:** 2026-12-06

---

## 1. Vertical Slice Task Breakdown

### Slice 1: Living Spec & `trip.json` Contract (`vacation-planner-plugin`)
- [x] **Task 1.1:** Cancel legacy in-conversation timer (`task-362`) and author 4-stage Living Spec Tree (`00`–`03`) + register in `PROJECTS_INDEX.md`
  - **Model Tier:** Lead (`pro`)
  - **Verification:** Files committed & synced to `jorje95/agentic-dev-skills`
- [x] **Task 1.2:** Add `trip.json` contract to `vacation-planner-plugin` rules/templates and generate `trips/china-japan-spring-2027/trip.json` with all live Dec 6 flights, stays, itineraries & prep checklist
  - **Model Tier:** Lead / `flash`
  - **Verification:** JSON validates against `TripSpec` TypeScript contract; pushed to `jorje95/vacation-planner-plugin` (`8a7c7e8`)

### Slice 2: Backend API, Git Sync, Price Refresher & Rich HTML Emailer
- [x] **Task 2.1:** Monorepo workspace (`pnpm-workspace.yaml`), shared types (`packages/shared`), SQLite store (`node:sqlite`), Git sync worker (`gitSync.ts`), Kiwi MCP Streamable HTTP client + Airbnb checker (`refresher.ts`), cron scheduler (`Tue & Fri 08:30 Europe/Zurich`)
  - **Model Tier:** Lead / `flash`
  - **Verification:** `pnpm --filter @plimbareti/server test` (3/3 passed) + `pnpm typecheck`
- [x] **Task 2.2:** Branded `2MonstruletiPlimbareti` rich HTML holiday report builder (`report.ts`), Gmail SMTP sender (`mailer.ts`), and Fastify REST API (`app.ts`)
  - **Model Tier:** Lead / `flash`
  - **Verification:** `pnpm --filter @plimbareti/server test` + end-to-end live smoke test

### Slice 3: Mobile-First React PWA UI (`2MonstruletiPlimbareti`)
- [x] **Task 3.1:** Intentional, anti-vibecoded React 19 + Vite PWA (`vite-plugin-pwa`, manifest, icons, Workbox offline cache), fixed desktop left sidebar + mobile slide-over drawer + bottom nav bar, system-auto light/dark theme toggle
  - **Model Tier:** Lead / `flash`
  - **Verification:** `pnpm --filter @plimbareti/web test` (1/1 passed) + `pnpm build`
- [x] **Task 3.2:** Overview deal banner & window comparison, Flights & interactive SVG Price History chart, Stays city grid with availability status, Itinerary & Prep tabs, and Share Report modal (send rich email + live HTML preview + download)
  - **Model Tier:** Lead / `flash`
  - **Verification:** `pnpm test` + `pnpm build` + live `/manifest.webmanifest` & `/api/trips/china-japan-spring-2027/report.html` verified

### Slice 4: Docker Multi-Arch Packaging, GitHub Actions GHCR & TrueNAS Compose
- [x] **Task 4.1:** Multi-stage `Dockerfile` (`node:22-slim`), `.github/workflows/docker-publish.yml` (`linux/amd64` + `linux/arm64` → `ghcr.io/jorje95/2monstruleti-plimbareti:latest`), `docker-compose.truenas.yml`, `README.md` (with Tailscale Serve HTTPS + Gmail App Password guide)
  - **Model Tier:** `flash`
  - **Verification:** All tests pass, production build succeeds, private repo `jorje95/2monstruleti-plimbareti` created & pushed

---

## 2. Rulings & Spec Drift Ledger

| Date | Slice / Task | Ruling (`Decision — Reason — Impact`) | Spec Files Updated |
| :--- | :--- | :--- | :--- |
| 2026-12-06 | Init | Named app & rich HTML email report **`2MonstruletiPlimbareti`** (`jorje95/2monstruleti-plimbareti`, private) with installable PWA + Tailscale Serve HTTPS + per-holiday rich email sharing | `00`–`03`, `PROJECTS_INDEX.md` |
| 2026-12-06 | Slice 2 | Selected Node 22 built-in `node:sqlite` over `better-sqlite3` — eliminates native C++ builds for fast, reliable multi-arch GHCR Docker builds | `01-design.md` |
