# 2MonstruletiPlimbareti — Stage 3: Testing Playbook & Verification Matrix

- **Project Slug:** `2monstruleti-plimbareti`
- **Design Reference:** [01-design.md](./01-design.md)
- **Last Updated:** 2026-12-07

---

## 1. Backend Testing Matrix (`Vitest` + `Fastify inject()` + `node:sqlite`)

- **Price Tracking & Offer Links (`server.test.ts`):**
  - Verifies baseline seeding, window `flights[]` (`Kiwi` + `Google Flights`) & `stays[]` link generation, and multi-provider stay comparison links (`Airbnb`, `Booking.com`, `Google Hotels`).
  - Verifies meaningful-drop gating (ignores `< 25 CHF` micro-wobble on regional hops, triggers on `<= targetChf` or `>=10% & >=25 CHF` drop) and `stats` (`min`, `max`, `avg`, `median`, `trendDirection`) + `verdict`.
- **Kiwi Client Min-Sort, ≤7h Layover Filter & Round-Trip (`server.test.ts`):**
  - Mocked Kiwi Streamable HTTP MCP returning unsorted fares `[960, 715]` verifies client-side `min_by(price)` picks `715` and captures `topOffers`.
  - Mocked round-trip Kiwi MCP response with cheaper inbound 9h layover (`1850 CHF`) vs compliant Finnair `<= 7h` layover (`2098 CHF`) verifies strict rejection of `> 420m` layovers, round-trip `returnDate` forwarding, `allow_overnight_stopovers=false`, and `+through+<returnDate>` Google Flights links.
- **Watch Overrides, Custom Watches & Alert Settings (`server.test.ts`):**
  - Tests `PATCH /watches/:id` (`targetChf` override + reset to `null`), `POST`/`DELETE /watches` (validation + lifecycle), `PUT /alert-settings`, HTML report XSS escaping + window links, and `share-email` validation (`400` / `503`).
- **V2 Booked Couple Hub, Security, Retention & 3-State Refresher (`server.test.ts`):**
  - Verifies newest-60 `getFlightHistory()` retention past >60 scans, `sanitizeHttpUrl` `javascript:` XSS blocking across REST & HTML reports, and multi-stop missing-segment / 3-segment layover bypass rejection.
  - Verifies `PATCH /stays/:id/selection`, `PATCH /prep`, `PATCH /booking-meta`, date-span grouped `budgetSummary` across overlapping cohorts, daily cron skipping booked stops, 3-state Airbnb (`unknown` preserving prior state without false unavailability), state-transition alert dedup, and stay-aware `sendDealAlertEmail` formatting (zero `"Kiwi Book"` on stay alerts).

## 2. Frontend Testing Matrix (`Vitest` + React Testing Library)

- **Dashboard UI (`App.test.tsx`):**
  - Verifies Overview renders direct clickable flight and stay offer links right inside the Offer Windows table.
  - Verifies Flights & History renders verdict badges, `Top Live Itineraries Captured`, `+ Track Flight`, `Auto Deal Alerts`, and inline `Edit target price` controls.
  - Verifies Stays renders `VALUE KING`, composite score, sort pills (`Closest to POI`, etc.), 3+ room photos, and multi-provider comparison links (`Airbnb`, `Booking.com`), while Share modal renders preview/download links.
  - Verifies **Fjord Petrol** Light/Dark switching (`role="radio"`) updates `data-theme`, updates `<meta name="theme-color">` (`#136075` / `#172A33`), invokes `document.startViewTransition` safely when available, and checks `#136075` dossier + Twin Monstruleti SVG styling in `server.test.ts`.
  - Verifies **V2 Booked Trip Mode** (`Confirmed Round-Trip Flights` CTA `Check Stays`, folding flight-hunting section, Couple vs Per Person split, Stay Shortlist/Booked flow, Photo Lightbox with `ArrowRight`/`Escape`, interactive Prep Progress bar ticks, and `Escape` modal closing).

  - Verifies **V2.1.0 Galleries & Dynamic Route Map**: larger horizontal `PhotoCarousel` in both Stays and Itinerary opening click-to-enlarge `PhotoLightbox` (`Open Listing` / `Open in Maps`), interactive `RouteMap` zoom controls (`1.0×` → `1.5×` → `Fit`), bi-directional transport leg focus syncing with stop timeline, `db.ts` XSS URL sanitization on `itinerary[].stops[].photos`, and `MIN_STAY_REVIEWS = 50` ranking preference in `stayRanking.ts`.

## 3. Verification Commands

```bash
pnpm typecheck && pnpm test && pnpm build
```
