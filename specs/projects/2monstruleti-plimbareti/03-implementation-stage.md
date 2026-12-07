# 2MonstruletiPlimbareti — Stage 4: Implementation Stage & Subagent Ledger

- **Project Slug:** `2monstruleti-plimbareti`
- **Spec References:** [00-overview.md](./00-overview.md) | [01-design.md](./01-design.md) | [02-testing-playbook.md](./02-testing-playbook.md)
- **Workspace:** `/workspace/2monstruleti-plimbareti` (`jorje95/2monstruleti-plimbareti` — Private)
- **Last Updated:** 2026-12-07

---

## 1. Vertical Slice Task Breakdown

- [x] **Slice 1–4 (V1 Core):** Living spec tree, `trip.json` contract, Fastify + `node:sqlite` + GitSync + Kiwi/Airbnb refresher, React PWA, multi-arch Docker + TrueNAS deployment (`plimbareti` on port `8765`, Homepage & Homelab Guardian integrated).
- [x] **Slice 5 (V1.1 — Offer Links & Full Flight Price Tracking):**
  - Enriched `vacation-planner` skills & `china-japan-spring-2027` (`W-09`, Window B/D OpenBnB stays, Google Flights & multi-provider stay links).
  - Upgraded `2MonstruletiPlimbareti` shared types, `links.ts`, `kiwiClient.ts` (client-side `min_by(price)` + `topOffers`), `db.ts` (overrides, custom watches, alert settings, deduped alert history, stats & verdicts), `refresher.ts` (single-watch refresh + auto deal-alert email), `report.ts`, and `app.ts` REST APIs.
  - Upgraded React PWA (`Overview` flight+stay links per window, interactive `PriceChart` with range filter, target editor, pause/resume, alternatives strip & history log, `FlightTrackerControls`, and `Stays` window filter + comparison links).
- [x] **Slice 6 (V1.2 — ≤7h Layover Cap Rule, Round-Trip Support & Japan-Only Spring 2027):**
  - Enforced `<= 7h (420 min)` max layover across `vacation-planner` profile/rules/skills (`2f96313`), applied to `china-japan-spring-2027`, and launched `japan-only-spring-2027` (`J-01`..`J-07` round-trip ZRH↔TYO/KIX + verified Kyoto/Osaka/Tokyo couple stays).
  - Upgraded `kiwiClient.ts`, `links.ts`, `db.ts`, `refresher.ts`, `report.ts`, `FlightTrackerControls`, `PriceChart`, and `App.tsx` with client-side outbound+inbound layover gap filtering, round-trip `returnDate` tracking, and 1.2s refresh pacing. Verified `pnpm typecheck`, `6/6` server tests (including `<=7h` layover & UTC baseline ordering regression), `1/1` web UI test, and production Vite build (`9014e9d` deployed on TrueNAS).
- [x] **Slice 7 (V2.0.0 — Full Review Hardening, Booked Trip Mode, Couple Hub & Twin Monstruleti Brand Logo @ `0cd143c`):**
  - Conducted dual-agent full-stack review + `/grill-me` alignment; approved **Concept 1 — Twin Monstruleti Passport Stamp** logo across `<BrandLogo />`, SVG icons, rasterized PNG PWA icons (`180`, `192`, `512`, `512` maskable), HTML dossiers (`report.ts`), and emails (`mailer.ts`).
  - Added shared SQLite Couple Hub persistence (`stay_selections`, `prep_item_status`, `trip_booking_meta`, `trip_last_seen`), `BookedFlightCard`, date-span deduped live budget strip + Couple/Per-Person split, compact Overview scenarios, sticky City Jump Bar, In-App Photo Lightbox, interactive Prep Progress bar, 1-tap Google Maps links, and modularized React components (`OverviewTab`, `FlightsTab`, `StaysTab`, `ItineraryTab`, `BookedFlightCard`, `PhotoLightbox`, `BrandLogo`, `ToastBanner`, `ErrorBoundary`).
  - Switched default cron to **daily `08:30 Europe/Zurich` (`30 8 * * *`)** skipping booked stops, 3-state Airbnb checks (`unknown` safe), state-transition alert deduplication, high-signal stay alerts (`VALUE KING` / `Shortlisted`), Fjord Petrol stay-aware emails, `sanitizeHttpUrl` XSS defense, transient Git PAT, burst rate limiting, SQLite busy timeout + indexes + >180d/>30d auto-prune, and Docker `--frozen-lockfile` + `tini`. Verified `10/10` server tests, `2/2` web tests, `pnpm build`, and real `japan-only-spring-2027/trip.json` (`35` stays / `7` stops).

---

## 2. Rulings & Spec Drift Ledger

| Date | Slice / Task | Ruling (`Decision — Reason — Impact`) | Spec Files Updated |
| :--- | :--- | :--- | :--- |
| 2026-12-06 | Slice 5 | Incorporated open-source travel standards (`mtnrabi/travel-agent-skills`, `punitarani/fli`, `Elnora-AI/elnora-travel`, `wego/skills`): mandatory flight+stay links on every offer window, `min_by(price)` client sort, `>=10% & >=25 CHF` meaningful-drop gating, and SQLite-backed watch overrides/alerts surviving Git sync | `01-design.md`, `02-testing-playbook.md`, `03-implementation-stage.md` |
| 2026-12-07 | Slice 6 | Enforced hard ≤7h (420m) max layover rule client-side across outbound & inbound legs (Kiwi MCP has no native max-layover filter) + added round-trip tracking (`returnDate`, `nightsInDstFrom`/`To`, `holdBags`) + created `japan-only-spring-2027` | `00-overview.md`, `01-design.md`, `02-testing-playbook.md`, `03-implementation-stage.md` |
| 2026-12-07 | User Booking | Transitioned `japan-only-spring-2027` to `BOOKED` (`ZTI776`, Mar 6 ZRH→FCO→TYO / Mar 28 TYO→ZRH) with live-verified 21-night accommodations, Fuji/Hakone onsen options, SmartEX/JR West Kansai-Hiroshima transit guide, and dashboard sync (`d7cd5cb` *(incl. Near-Google Shibuya Stream stays)*) | `03-implementation-stage.md` |
| 2026-12-07 | Stay Ranking Rule (`v1.3.0`) | Implemented mandatory 3–5 stays/stop rule, composite Value Score (`40%` nightly + `35%` POI dist + `25%` rating confidence), `VALUE KING` badge, live availability check & >=3 room photos (`airbnbClient.ts`, `stayRanking.ts`, `App.tsx`, `report.ts` @ `ae5966b`; `vacation-planner` @ `776686b` with 35 stays across 8 cohorts) | `03-implementation-stage.md`, `PROJECTS_INDEX.md` |
| 2026-12-07 | Cleanup & Booked Cron | Deleted `china-japan-spring-2027` per user request (`vacation-planner` @ `5979742`), leaving `japan-only-spring-2027` (`BOOKED`) as sole trip; upgraded `airbnbClient.ts`, `db.ts`, `refresher.ts`, and `app.ts` to `v1.3.1` (`3d98512`, `8/8` server + `1/1` web tests) so regular Tue & Fri cron scans check all stays' availability/live CHF prices, update `lastRefreshedAt`, and alert on unavailability/drops | `03-implementation-stage.md`, `PROJECTS_INDEX.md` |
| 2026-12-07 | Fjord Petrol Theme & Motion (`v1.4.0`) | Applied user's curated **N6 Fjord Petrol** non-W/B dual-mode palette (`#DDE8EC`/`#172A33`, `#136075`/`#5CD4E3`, `--accent-fg`) and Motion Stack (`T3` View Transitions via `motion.ts` + morphing tab underlines, `T1` blur-dissolve modal/panels, `T5` staggered rows, `0.97` `:active` tactile press, full `prefers-reduced-motion` guard) across PWA UI, SVG icons, manifest, and HTML email dossiers (`2bd5cca`, `8/8` server + `1/1` web UI tests passing) | `01-design.md`, `02-testing-playbook.md`, `03-implementation-stage.md`, `PROJECTS_INDEX.md` |
| 2026-12-07 | V2 Upgrade & Twin Monstruleti Logo (`v2.0.0`) | Shipped full review remediation + Booked Trip Mode + Shared Couple Hub (`stay_selections`, `prep_item_status`, `trip_booking_meta`, `BookedFlightCard`, Live Budget Strip, Photo Lightbox, City Jump Bar, Twin Monstruleti Passport Stamp SVG/PNG icons, daily `08:30` cron skipping booked stops, 3-state Airbnb + state-transition alert dedup, `sanitizeHttpUrl` XSS defense, transient Git PAT, Docker `tini` + `--frozen-lockfile`) at `0cd143c` (`10/10` server + `2/2` web tests + real 35-stay/7-stop Japan smoke test passing) | `00-overview.md`, `01-design.md`, `02-testing-playbook.md`, `03-implementation-stage.md`, `PROJECTS_INDEX.md` |
