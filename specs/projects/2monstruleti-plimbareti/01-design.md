# 2MonstruletiPlimbareti — Stage 2: Architecture, Contracts & ADRs

- **Project Slug:** `2monstruleti-plimbareti`
- **Parent Spec:** [00-overview.md](./00-overview.md)
- **Last Updated:** 2026-12-07

---

## 1. System Architecture

```mermaid
flowchart LR
    AGY["Antigravity Chat<br/>(vacation-planner plugin)"] -->|git push trip.json| GH[("Private GitHub Repo<br/>vacation-planner-plugin")]
    GH -->|read-only git pull every 5m| SYNC["GitSync Worker<br/>(gitSync.ts)"]
    SYNC --> API["Fastify + React PWA Server<br/>(:8765)"]
    CRON["node-cron<br/>(Tue & Fri 08:30 Europe/Zurich)"] --> REF["PriceRefresher<br/>(refresher.ts)"]
    REF -->|Streamable HTTP JSON-RPC| KIWI["Kiwi MCP (min_by price + topOffers)"]
    REF -->|Live HTTP check| ABNB["Airbnb Listing Checker"]
    REF -->|Persist snapshots, overrides & alerts| DB[("SQLite WAL<br/>/data/vacation.db")]
    REF -->|Auto Deal Alert Email| SMTP["Gmail SMTP"]
    API --> DB
    API --> MAIL["Rich HTML Report + Gmail SMTP<br/>(report.ts + mailer.ts)"]
    PWA["Mobile-First React PWA<br/>(LAN + Tailscale HTTPS)"] <-->|REST API + Workbox Cache| API
```

## 2. Persistence (`node:sqlite` WAL at `/data/vacation.db`)

- `flight_snapshots`: `trip_slug`, `watch_id`, `scanned_at`, `source`, `price_chf`, `carrier`, `route`, `departure_date`, `return_departure_date`, `duration_minutes`, `stops`, `max_layover_minutes`, `cabin_bags`, `checked_bags`, `booking_url`, `google_flights_url`, `top_offers_json`.
- `stay_snapshots`: `trip_slug`, `stay_id`, `scanned_at`, `available`, `price_chf`, `rating`, `note`, `photos_json`.
- `watch_overrides`: `trip_slug`, `watch_id`, `target_chf`, `active`, `notes`, `updated_at`.
- `custom_watches`: user-created flight price watches (`return_date`, `nights_in_dst_from`, `nights_in_dst_to`, `max_layover_minutes` default `420`) persisted independently of `trip.json`.
- `trip_alert_settings`: `email_enabled`, `recipients_json`, `min_drop_pct` (10%), `min_drop_chf` (25 CHF).
- `price_alerts`: deduped 24h deal-trigger log (`previous_chf`, `new_chf`, `target_chf`, `reason`, `booking_url`, `email_sent`).
- `watch_scan_status`: latest per-watch check outcome (`ok` / `empty` / `error`).
- `refresh_runs` & `share_logs`: audit trails for scheduled scans and emailed dossiers.

## 3. Cross-Layer API Contracts

- `GET /api/health` — container & scheduler status.
- `GET /api/trips` — all synced vacations with best flights, combined totals, and deal counts.
- `GET /api/trips/:slug` — full trip spec + live windows (including `flights[]`, `stays[]`, `staySearchLinks[]`) + watches (`stats`, `verdict`, `topOffers`, `googleFlightsUrl`, `history[]`) + stays (`links[]`) + `alerts[]` + `alertSettings`.
- `POST /api/sync` — immediate read-only `git pull` of `jorje95/vacation-planner-plugin`.
- `POST /api/trips/:slug/refresh` — immediate live Kiwi + Airbnb scan for all active watches.
- `POST /api/trips/:slug/watches` — add custom flight price watch (`201 Created`).
- `PATCH /api/trips/:slug/watches/:watchId` — update target override (`null` resets) or pause/resume (`active`).
- `DELETE /api/trips/:slug/watches/:watchId` — delete custom watch.
- `POST /api/trips/:slug/watches/:watchId/refresh` — scan single watch immediately.
- `PUT /api/trips/:slug/alert-settings` & `POST /api/trips/:slug/alerts/test` — manage automatic deal-drop email rules.
- `GET /api/trips/:slug/report.html` & `POST /api/trips/:slug/share-email` — rich HTML holiday report & Gmail SMTP delivery.

## 4. Architecture Decision Records (ADRs)

- **ADR-001 (SQLite built-in `node:sqlite`)**: Eliminates native C++ builds for reliable multi-arch GHCR builds.
- **ADR-002 (Git-Backed Read-Only Plans + SQLite Overrides)**: Keeps `trip.json` conflict-free while persisting user target edits, custom watches, alert rules, and snapshot history in `/data/vacation.db`.
- **ADR-003 (Direct Kiwi MCP + Open-Source Link & Price Discipline)**: Client-side `min_by(price)` selection with top-4 alternatives, deterministic `googleFlightsUrl` (`punitarani/fli`, including `+through+<returnDate>` for round trips), non-fabricated stay comparison links (`Elnora-AI`), and meaningful-drop gating (`>=10%` & `>=25 CHF` or target hit per `mtnrabi/fare-watch`).
- **ADR-004 (General ≤ 7h Layover Cap & Round-Trip Support)**: Kiwi MCP lacks a native max-layover parameter, so `kiwiClient.ts` computes segment arrival-to-departure gaps (and duration fallbacks) across outbound + inbound legs and rejects any itinerary with a layover `> maxLayoverMinutes` (default `420` = 7 hours). Round-trip watches (`returnDate`, `nightsInDstFrom`/`To`, `holdBags`) run 1.2s-paced to avoid Kiwi burst throttling.
- **ADR-005 (N6 Fjord Petrol Visual System & Curated Motion Stack)**: Uses the non-white/non-black **Fjord Petrol** palette (`#DDE8EC`/`#EAF2F5` glacier mist & `#172A33`/`#203640` maritime petrol, `--accent-fg` dark ink `#0d1c22` on bright `#5CD4E3` dark-mode CTA buttons) synced across PWA manifest/icons, `meta[name="theme-color"]`, and `report.ts` dossiers, paired with `T3` View Transitions (`motion.ts`) + morphing tab underlines, `T1` blur-dissolve modal/panels, `T5` micro-staggered rows, `:active` `0.97` press feedback, and `prefers-reduced-motion: reduce`.
