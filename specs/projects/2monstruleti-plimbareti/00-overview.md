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
  - [ ] Container auto-syncs `jorje95/vacation-planner-plugin` every 5 minutes (read-only) with zero merge conflicts; new trips appear automatically in the left sidebar.
  - [ ] Built-in scheduler runs every **Tuesday & Friday at 08:30 (`Europe/Zurich`)** (plus on-demand **Refresh Now** button) querying live Kiwi flight prices and OpenBnB Airbnb stay availability/prices with **0 LLM tokens** and persisting every snapshot to SQLite (`/data/vacation.db`).
  - [ ] Left sidebar displays every vacation as a compact project item with status badge, live best total CHF, and deal-hit indicator; per-trip views expose **Overview**, **Flights & History**, **Stays**, and **Itinerary & Prep**.
  - [ ] Per-holiday **Share Report** button renders and emails a rich, email-client-safe HTML **`2MonstruletiPlimbareti`** digest (via Gmail SMTP App Password) AND supports instant in-app HTML preview / download even before SMTP is configured.
  - [ ] Mobile-first **Installable PWA** (`manifest.webmanifest`, Workbox Service Worker offline cache, `safe-area-inset` bottom nav + slide-over vacation drawer, system-auto light/dark theme + manual switch) ready for Tailscale Serve HTTPS on iOS & Android.
  - [ ] Private multi-arch Docker image (`linux/amd64` + `linux/arm64`) built by GitHub Actions to `ghcr.io/jorje95/2monstruleti-plimbareti:latest` with a single-paste TrueNAS SCALE `docker-compose.yml`.

## 2. Explicit Assumptions

- **Traveler Default:** 2 adults (couple — George & fiancé), departing Zürich (`ZRH`), currency `CHF`.
- **Network / Auth:** Accessed privately on LAN or via Tailscale Serve (`https://<host>.<tailnet>.ts.net`), so no login gate is required.
- **Secrets Hygiene:** GitHub PAT (`GITHUB_TOKEN`), optional Gmail SMTP credentials (`SMTP_USER`, `SMTP_PASS`), and optional `TRAVELPAYOUTS_TOKEN` / `SERPAPI_API_KEY` are injected exclusively via TrueNAS environment variables / `.env` (never committed).

## 3. Capability Map (Module Spec Tree)

| Module ID (`kebab-case`) | Responsibility & Scope | Depends On |
| :--- | :--- | :--- |
| `trip-contract` | Shared TypeScript schema for `trip.json` (flights, windows, watches, stays, itinerary, prep) stored in `vacation-planner-plugin` | — |
| `git-sync` | Periodic read-only clone/pull of private `jorje95/vacation-planner-plugin` and parsing all `trips/*/trip.json` | `trip-contract` |
| `price-refresher` | Direct Kiwi MCP (Streamable HTTP) flight fetcher, OpenBnB Airbnb stay checker, optional Travelpayouts/SerpApi hooks, SQLite snapshot persistence & cron scheduler (`Tue/Fri 08:30`) | `trip-contract`, `git-sync` |
| `rich-email-report` | `2MonstruletiPlimbareti` rich HTML holiday report renderer (email-safe tables + inline CSS) + Gmail SMTP sender (`nodemailer`) + HTML preview/download | `trip-contract`, `price-refresher` |
| `pwa-dashboard` | Mobile-first React + TypeScript PWA: left sidebar projects, 4 per-trip tabs, SVG price-history chart, system-auto light/dark toggle, Share Report modal, Service Worker offline cache | `trip-contract`, `price-refresher`, `rich-email-report` |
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
