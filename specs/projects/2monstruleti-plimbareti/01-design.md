# 2MonstruletiPlimbareti — Stage 2: Architecture, Contracts & ADRs

- **Project Slug:** `2monstruleti-plimbareti`
- **Parent Spec:** [00-overview.md](./00-overview.md)
- **Last Updated:** 2026-12-07

---

## 1. System Architecture

```mermaid
flowchart LR
    AGY["Antigravity Chat<br/>(vacation-planner plugin)"] -->|git push trip.json| GH[("Private GitHub Repo<br/>vacation-planner-plugin")]
    GH -->|read-only git pull every 5m| SYNC["GitSync Worker<br/>(gitSync.ts · transient PAT)"]
    SYNC --> API["Fastify + React PWA Server<br/>(:8765 · rate-limited + sanitizeHttpUrl)"]
    CRON["node-cron<br/>(Daily 08:30 Europe/Zurich · 30 8 * * *)"] --> REF["PriceRefresher<br/>(refresher.ts · skip booked stops)"]
    REF -->|Streamable HTTP JSON-RPC| KIWI["Kiwi MCP (min_by price + topOffers)"]
    REF -->|3-state HTTP check| ABNB["Airbnb Listing Checker"]
    REF -->|Persist snapshots, selections, prep & alerts| DB[("SQLite WAL + busy_timeout<br/>/data/vacation.db")]
    REF -->|High-signal state-transition email| SMTP["Gmail SMTP (Fjord Petrol)"]
    API --> DB
    API --> MAIL["Rich HTML Report + Gmail SMTP<br/>(report.ts + mailer.ts)"]
    PWA["Mobile-First React PWA<br/>(LAN + Tailscale HTTPS)"] <-->|REST API + Workbox Cache| API
```

## 2. Persistence (`node:sqlite` WAL + `PRAGMA busy_timeout = 5000` at `/data/vacation.db`)

- `flight_snapshots`: `trip_slug`, `watch_id`, `scanned_at`, `source`, `price_chf`, `carrier`, `route`, `departure_date`, `return_departure_date`, `duration_minutes`, `stops`, `max_layover_minutes`, `cabin_bags`, `checked_bags`, `booking_url`, `google_flights_url`, `top_offers_json` (indexed; auto-pruned >180d keeping latest snapshot + baseline).
- `stay_snapshots`: `trip_slug`, `stay_id`, `scanned_at`, `available`, `check_status` (`available | unavailable | unknown`), `price_chf`, `rating`, `note`, `photos_json` (indexed; auto-pruned >180d keeping latest per stay).
- `stay_selections`: `trip_slug`, `stay_id`, `status` (`none | shortlisted | booked`), `confirmation_code`, `paid_chf`, `notes`, `updated_at` — persists shared couple booking decisions independently of `trip.json`.
- `prep_item_status`: `trip_slug`, `item_key`, `checked`, `updated_at` — persists interactive prep checklist completion across phones.
- `trip_booking_meta`: `trip_slug`, `booked_flight_paid_chf`, `confirmation_code`, `notes`, `updated_at` — persists confirmed flight spend & PNR overrides.
- `trip_last_seen`: tracks orphaned slugs for >30d automatic cleanup (`pruneStaleData`).
- `watch_overrides`: `trip_slug`, `watch_id`, `target_chf`, `active`, `notes`, `updated_at`.
- `custom_watches`: user-created flight price watches (`return_date`, `nights_in_dst_from`, `nights_in_dst_to`, `max_layover_minutes` default `420`) persisted independently of `trip.json`.
- `trip_alert_settings`: `email_enabled`, `recipients_json`, `min_drop_pct` (10%), `min_drop_chf` (25 CHF).
- `price_alerts`: state-transition deduped log (`previous_chf`, `new_chf`, `target_chf`, `reason`, `booking_url`, `email_sent`, `alert_kind` = `'flight' | 'stay'`).
- `watch_scan_status`: latest per-watch check outcome (`ok` / `empty` / `error`).
- `refresh_runs` & `share_logs`: audit trails for scheduled/manual scans and emailed dossiers.

## 3. Cross-Layer API Contracts

- `GET /api/health` — container (`2.0.0`), scheduler, and active-trip `lastRefreshedAt` status.
- `GET /api/trips` — all synced vacations with best flights, `bookedStopsCount`/`totalStopsCount`, `estimatedStaysChf`, combined totals, and deal counts.
- `GET /api/trips/:slug` — full trip spec + live windows (`flights[]`, `stays[]`, `staySearchLinks[]`) + watches (`stats`, `verdict`, `topOffers`, `googleFlightsUrl`, `history[]`) + stays (`selection`, `links[]`) + `bookingMeta`, `prepState`, `budgetSummary`, `alerts[]`, `alertSettings`.
- `POST /api/sync` — immediate read-only `git pull` of `jorje95/vacation-planner-plugin`.
- `POST /api/trips/:slug/refresh` — immediate live Kiwi + Airbnb scan for active watches & unbooked stay stops.
- `PATCH /api/trips/:slug/stays/:stayId/selection` — mark stay `none | shortlisted | booked` with optional confirmation code, `paidChf`, and notes.
- `PATCH /api/trips/:slug/prep` — toggle shared prep checklist item completion.
- `PATCH /api/trips/:slug/booking-meta` — save/edit confirmed flight cost (`bookedFlightPaidChf`), PNR, and notes.
- `POST /api/trips/:slug/watches` — add custom flight price watch (`201 Created`).
- `PATCH /api/trips/:slug/watches/:watchId` — update target override (`null` resets) or pause/resume (`active`).
- `DELETE /api/trips/:slug/watches/:watchId` — delete custom watch.
- `POST /api/trips/:slug/watches/:watchId/refresh` — scan single watch immediately.
- `PUT /api/trips/:slug/alert-settings` & `POST /api/trips/:slug/alerts/test` — manage automatic deal-drop email rules (stay-aware when `BOOKED`).
- `GET /api/trips/:slug/report.html` & `POST /api/trips/:slug/share-email` — sanitized HTML holiday report & Gmail SMTP delivery.

## 4. Architecture Decision Records (ADRs)

- **ADR-001 (SQLite built-in `node:sqlite`)**: Eliminates native C++ builds for reliable multi-arch GHCR builds.
- **ADR-002 (Git-Backed Read-Only Plans + SQLite Overrides)**: Keeps `trip.json` conflict-free while persisting user target edits, custom watches, alert rules, and snapshot history in `/data/vacation.db`.
- **ADR-003 (Direct Kiwi MCP + Open-Source Link & Price Discipline)**: Client-side `min_by(price)` selection with top-4 alternatives, deterministic `googleFlightsUrl` (`punitarani/fli`, including `+through+<returnDate>` for round trips), non-fabricated stay comparison links (`Elnora-AI`), and meaningful-drop gating (`>=10%` & `>=25 CHF` or target hit per `mtnrabi/fare-watch`).
- **ADR-004 (General ≤ 7h Layover Cap & Round-Trip Support)**: Kiwi MCP lacks a native max-layover parameter, so `kiwiClient.ts` computes segment arrival-to-departure gaps (and duration fallbacks) across outbound + inbound legs and rejects any itinerary with a layover `> maxLayoverMinutes` (default `420` = 7 hours). Round-trip watches (`returnDate`, `nightsInDstFrom`/`To`, `holdBags`) run 1.2s-paced to avoid Kiwi burst throttling.
- **ADR-005 (N6 Fjord Petrol Visual System & Curated Motion Stack)**: Uses the non-white/non-black **Fjord Petrol** palette (`#DDE8EC`/`#EAF2F5` glacier mist & `#172A33`/`#203640` maritime petrol, `--accent-fg` dark ink `#0d1c22` on bright `#5CD4E3` dark-mode CTA buttons) synced across PWA manifest/icons, `meta[name="theme-color"]`, and `report.ts` dossiers, paired with `T3` View Transitions (`motion.ts`) + morphing tab underlines, `T1` blur-dissolve modal/panels, `T5` micro-staggered rows, `:active` `0.97` press feedback, and `prefers-reduced-motion: reduce`.
- **ADR-006 (V2 Booked Couple Hub, Twin Monstruleti Brand & Security/Retention Hardening)**: Adds `BookedFlightCard`, date-span-deduped live `budgetSummary` (`Booked Stays + Shortlisted + Remaining Value King + Rail + Flight`) with Couple / Per Person split, interactive stay selection (`none | shortlisted | booked`) + prep ticks in SQLite, **Twin Monstruleti Passport Stamp** SVG/PNG brand identity (`BrandLogo`, `icon-192.png`, `icon-512.png`, `apple-touch-icon-180.png`, inline dossier SVG), daily `08:30 Europe/Zurich` cron (`30 8 * * *`) skipping already-booked stops + 3-state Airbnb + state-transition alert deduplication, strict `sanitizeHttpUrl` XSS protection, transient `-c http.<origin>/.extraHeader` Git PAT injection, burst rate-limiting, `>180d`/`>30d` auto-prune, and Docker `--frozen-lockfile` + `tini`.

- **ADR-007 (V2.1.0 — >=50 Review Floor, Large Horizontal Carousels & Dynamic Route Map + Means of Transport)**: Raises the stay quality floor to `MIN_STAY_REVIEWS = 50` across `vacation-planner` and `stayRanking.ts` (preferring >=50-review stays for `VALUE KING`), extends `ItineraryStop` in `@plimbareti/shared` with optional `photos[]`, `lat`, `lng`, `transportMode`, `transportLabel`, `transitFrom`, `transitDuration`, `transitCost`, `transitNotes`, and `highlights[]` (sanitized in `db.ts`), unifies Stays and Itinerary galleries onto a reusable swipeable horizontal `<PhotoCarousel />` (`248x164` / `300x196` cards) opening the enlarged `<PhotoLightbox />`, and adds an offline-capable WGS84 Mercator interactive `<RouteMap />` (Japan archipelago vector coastlines, pan/zoom controls, mode-colored curved Bezier legs, and bi-directional click sync with transport leg cards & itinerary timeline stops).

- **ADR-008 (V2.2–V2.3 — Clean Booking.com Integration, Stop Booking Links, Consolidated Captioned Attraction Carousels & Pokémon-Themed Stays)**: Adds `normalizeBookingDestination()` + `buildBookingSearchUrl()` in `server/src/links.ts` (canonical city strings + `no_rooms=1&group_children=0&selected_currency=CHF`), adds city-level `Booking.com Options` / `Google Hotels` buttons to `StaysTab.tsx`, extends `ItineraryStop` with `links?: ProviderLink[]` and `photoCaptions?: string[]` (and `StayItem` with `photoCaptions?: string[]`), consolidates itinerary highlight chips into interactive jump pills + gradient-captioned horizontal `<PhotoCarousel />` cards opening per-landmark `<PhotoLightbox />` Google Maps links, and adds a dedicated `Pokémon Stays` filter pill + badge for official MIMARU Pokémon Room suites.

- **ADR-009 (Unified Design Language Enforcement, Self-Hosted Fonts & Responsive Partner Dossier @ `1da1f32`)**: Upgrades `web/src/styles.css` and `web/src/components/RouteMap.tsx` to the exact 13 canonical `fjord-petrol` semantic tokens (`--bg`, `--surface`, `--surface-elevated`, `--surface-hover`, `--border`, `--fg`, `--muted`, `--accent`, `--accent-fg`, `--success`, `--warning`, `--danger`, `--info`, zero raw hex literals in map specs), bundles self-hosted `@fontsource-variable/geist` and `@fontsource-variable/jetbrains-mono` into the offline PWA precache (`26 entries`), locks `375px` mobile viewports via `overflow-x: clip`, `overflow-wrap: anywhere`, horizontal mobile pill scrollers, compact mobile header, and frosted 4-column bottom navigation (`104px` safe bottom clearance), and elevates `server/src/report.ts` with inline SVG stars, responsive `@media only screen and (max-width: 620px)` + `@media print` rules, Couple/Per-Person breakdown, city-grouped stays, and all itinerary routes (including Pokémon Trail).
