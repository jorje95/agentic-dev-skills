# 2MonstruletiPlimbareti — Stage 1: Overview & Capability Map

- **Project Slug:** `2monstruleti-plimbareti`
- **Display Name:** `2MonstruletiPlimbareti`
- **Status / Stage:** `Implementation`
- **Tech Stack:** React 19 + TypeScript (Vite PWA), Node 22 + TypeScript (Fastify + built-in `node:sqlite`), Docker multi-arch (`ghcr.io/jorje95/2monstruleti-plimbareti`), TrueNAS SCALE + Tailscale Serve HTTPS
- **Private Repo:** `jorje95/2monstruleti-plimbareti`
- **Trip Data Repo:** `jorje95/vacation-planner-plugin` (`trips/<slug>/trip.json` + `trip-plan.md`)
- **Last Updated:** 2026-12-07

---

## 1. Objective & Vision

- **Problem Statement:** Keep all couple vacation plans (flights, stays, itineraries, watchlists, and price history) accessible anytime from desktop and phone without keeping an Antigravity chat timer alive or burning LLM tokens on scheduled checks.
- **Interaction Model:** All trip planning, adding/editing holidays, itinerary drafting, and target-price configuration happens inside Antigravity conversations using the `vacation-planner` plugin skills (`flight-deal-hunter`, `stay-matcher`, `fare-watchlist`). `2MonstruletiPlimbareti` is the self-hosted TrueNAS Docker PWA that continuously syncs those vacation projects, refreshes live prices automatically, plots price history, and lets you share any holiday as a rich HTML email report.
- **Reframed Success Criteria (Measurable & Testable):**
  - [x] Container auto-syncs `jorje95/vacation-planner-plugin` every 5 minutes (read-only, transient `-c http.<origin>/.extraHeader` PAT) with zero merge conflicts; new trips appear automatically in the left sidebar.
  - [x] Built-in scheduler runs **daily at 08:30 (`Europe/Zurich`, `30 8 * * *`)** (plus on-demand **Check Stays** / **Refresh Prices** button) querying live Kiwi flight prices and 3-state Airbnb availability (`available | unavailable | unknown`) with **0 LLM tokens**, skipping `BOOKED` stay stops, and persisting every snapshot + high-signal state-transition alert (`VALUE KING` / `Shortlisted` only) to SQLite (`/data/vacation.db`).
  - [x] **Booked Trip Mode & Couple Hub:** When `status` is `BOOKED`/`COMPLETED`, dedicated workspace leads with `BookedFlightCard` (PNR, flight legs, countdown, editable flight paid CHF), Live Couple/Per-Person Budget Strip (date-span deduped), Shortlist/Book stay selection (`confirmationCode`, `paidChf`, `notes`), sticky City Jump Bar, In-App Photo Lightbox, interactive Prep Progress bar, and 1-tap Google Maps links persisted across phones in SQLite.
  - [x] Per-holiday **Share Report** button renders and emails a sanitized Fjord Petrol (**Twin Monstruleti Passport Stamp**) HTML dossier (`2MonstruletiPlimbareti`) via Gmail SMTP App Password AND supports instant in-app HTML preview / download even before SMTP is configured.
  - [x] Mobile-first **Installable PWA** (Twin Monstruleti SVG + verified PNGs `180x180`/`192x192`/`512x512`/maskable, Workbox Service Worker `8s` timeout offline cache, `safe-area-inset` bottom nav + slide-over vacation drawer, Fjord Petrol light/dark View Transitions) ready for Tailscale Serve HTTPS on iOS & Android.
  - [x] Private multi-arch Docker image (`linux/amd64` + `linux/arm64`, non-root `1000:1000`, `tini`, `--frozen-lockfile`, `512m` limit) built by GitHub Actions to `ghcr.io/jorje95/2monstruleti-plimbareti:latest` with a single-paste TrueNAS SCALE `docker-compose.yml`.

## 2. Explicit Assumptions

- **Traveler Default:** 2 adults (couple — George & fiancé), departing Zürich (`ZRH`), currency `CHF`.
- **Network / Auth:** Accessed privately on LAN or via Tailscale Serve (`https://<host>.<tailnet>.ts.net`), so no login gate is required.
- **Secrets Hygiene:** GitHub PAT (`GITHUB_TOKEN`), optional Gmail SMTP credentials (`SMTP_USER`, `SMTP_PASS`), and optional `TRAVELPAYOUTS_TOKEN` / `SERPAPI_API_KEY` are injected exclusively via TrueNAS environment variables / `.env` (never committed).

## 3. Capability Map (Module Spec Tree)

| Module ID (`kebab-case`) | Responsibility & Scope | Depends On |
| :--- | :--- | :--- |
| `trip-contract` | Shared TypeScript schema for `trip.json` (flights, windows, watches, stays, itinerary, prep) stored in `vacation-planner-plugin` | — |
| `git-sync` | Periodic read-only clone/pull of private `jorje95/vacation-planner-plugin` and parsing all `trips/*/trip.json` | `trip-contract` |
| `price-refresher` | Direct Kiwi MCP (Streamable HTTP) flight fetcher, 3-state OpenBnB Airbnb stay checker (skipping booked stops), high-signal state-transition alert engine, SQLite snapshot persistence & daily `08:30 Europe/Zurich` cron | `trip-contract`, `git-sync` |
| `rich-email-report` | `2MonstruletiPlimbareti` sanitized Fjord Petrol HTML holiday report renderer (Twin Monstruleti inline logo) + stay/flight-aware Gmail SMTP alerts + preview/download | `trip-contract`, `price-refresher` |
| `pwa-dashboard` | Modular React + TypeScript PWA (`v2.0.0`): Twin Monstruleti brand logo & PNG PWA icons, Booked Trip Mode (`BookedFlightCard`, Live Budget Strip, Couple/Per-Person toggle), stay Shortlist/Book workflow, Photo Lightbox, City Jump Bar, interactive Prep Checklist, 1-tap Maps, SVG price-history chart, Share modal | `trip-contract`, `price-refresher`, `rich-email-report` |
| `truenas-deploy` | Multi-stage Dockerfile (`node:22-slim`), GitHub Actions GHCR publish workflow, TrueNAS SCALE `docker-compose.yml` + Tailscale Serve HTTPS guide | `pwa-dashboard`, `price-refresher` |

**Build Order:** `trip-contract` → `git-sync` + `price-refresher` + `rich-email-report` → `pwa-dashboard` → `truenas-deploy`

## 4. Boundaries (`Always` / `Ask First` / `Never`)

- **Always:** Keep `trip.json` strictly synchronized when planning trips in Antigravity; verify backend + frontend tests & `tsc --noEmit` before pushing; keep all repos strictly **private**.
- **Ask First:** Exposing the dashboard publicly outside LAN/Tailscale; automating any checkout/booking action.
- **Never:** Commit `.env`, SMTP passwords, or GitHub PATs; burn SerpApi quota unless a watched leg drops below target price; ship vibecoded nested-card clutter.

## 5. Out of Scope (Deferred V2 Backlog)

- Editing itineraries or creating new watches inside the web UI (intentionally owned by Antigravity chat + Git).
- Multi-user authentication / public sharing URLs.
- Push notifications (ntfy/Telegram) on target-price drops (can be added as a lightweight hook in V2).
