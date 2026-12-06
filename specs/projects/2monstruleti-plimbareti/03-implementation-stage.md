# 2MonstruletiPlimbareti — Stage 4: Implementation Stage & Subagent Ledger

- **Project Slug:** `2monstruleti-plimbareti`
- **Spec References:** [00-overview.md](./00-overview.md) | [01-design.md](./01-design.md) | [02-testing-playbook.md](./02-testing-playbook.md)
- **Workspace:** `/workspace/2monstruleti-plimbareti` (`jorje95/2monstruleti-plimbareti` — Private)
- **Last Updated:** 2026-12-06

---

## 1. Vertical Slice Task Breakdown

- [x] **Slice 1–4 (V1 Core):** Living spec tree, `trip.json` contract, Fastify + `node:sqlite` + GitSync + Kiwi/Airbnb refresher, React PWA, multi-arch Docker + TrueNAS deployment (`plimbareti` on port `8765`, Homepage & Homelab Guardian integrated).
- [x] **Slice 5 (V1.1 — Offer Links & Full Flight Price Tracking):**
  - Enriched `vacation-planner` skills & `china-japan-spring-2027` (`W-09`, Window B/D OpenBnB stays, Google Flights & multi-provider stay links).
  - Upgraded `2MonstruletiPlimbareti` shared types, `links.ts`, `kiwiClient.ts` (client-side `min_by(price)` + `topOffers`), `db.ts` (overrides, custom watches, alert settings, deduped alert history, stats & verdicts), `refresher.ts` (single-watch refresh + auto deal-alert email), `report.ts`, and `app.ts` REST APIs.
  - Upgraded React PWA (`Overview` flight+stay links per window, interactive `PriceChart` with range filter, target editor, pause/resume, alternatives strip & history log, `FlightTrackerControls`, and `Stays` window filter + comparison links).

---

## 2. Rulings & Spec Drift Ledger

| Date | Slice / Task | Ruling (`Decision — Reason — Impact`) | Spec Files Updated |
| :--- | :--- | :--- | :--- |
| 2026-12-06 | Slice 5 | Incorporated open-source travel standards (`mtnrabi/travel-agent-skills`, `punitarani/fli`, `Elnora-AI/elnora-travel`, `wego/skills`): mandatory flight+stay links on every offer window, `min_by(price)` client sort, `>=10% & >=25 CHF` meaningful-drop gating, and SQLite-backed watch overrides/alerts surviving Git sync | `01-design.md`, `02-testing-playbook.md`, `03-implementation-stage.md` |
