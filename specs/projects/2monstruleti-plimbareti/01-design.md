# 2MonstruletiPlimbareti — Stage 2: Architecture, Contracts & ADRs

- **Project Slug:** `2monstruleti-plimbareti`
- **Parent Spec:** [00-overview.md](./00-overview.md)
- **Last Updated:** 2026-12-06

---

## 1. System Architecture

```mermaid
flowchart LR
    CHAT["Antigravity Chat<br/>(vacation-planner skills)"] -- "git push<br/>trips/*/trip.json" --> REPO[("Private GitHub Repo<br/>jorje95/vacation-planner-plugin")]
    subgraph TrueNAS["TrueNAS SCALE Docker Container (2MonstruletiPlimbareti)"]
        SYNC["Git Sync Worker<br/>(every 5m, read-only)"]
        SCHED["Price Refresher<br/>(Tue & Fri 08:30 + Manual)"]
        API["Node 22 + Fastify API<br/>+ Static PWA Server"]
        MAIL["Rich HTML Report Builder<br/>+ Gmail SMTP (nodemailer)"]
        DB[("SQLite /data/vacation.db<br/>(node:sqlite)")]
    end
    REPO -- "HTTPS + PAT" --> SYNC
    SYNC --> DB
    SCHED -- "Streamable HTTP MCP" --> KIWI["Kiwi MCP<br/>(https://mcp.kiwi.com)"]
    SCHED -- "Airbnb Live Check" --> BNB["Airbnb / OpenBnB"]
    SCHED --> DB
    API <--> DB
    API --> MAIL
    MAIL -- "SMTP TLS" --> INBOX["Recipient Inbox<br/>(Rich HTML Digest)"]
    PHONE["iOS / Android PWA & Desktop<br/>(Tailscale Serve HTTPS)"] <--> API
```

## 2. Data Model & SQLite Schema (`/data/vacation.db`)

Managed via idempotent startup migrations inside `server/src/db.ts` using Node 22 built-in `node:sqlite` (`DatabaseSync`, WAL mode):

- **`flight_snapshots`**:
  - `id INTEGER PRIMARY KEY AUTOINCREMENT`
  - `trip_slug TEXT NOT NULL`
  - `watch_id TEXT NOT NULL`
  - `scanned_at TEXT NOT NULL` (ISO-8601 UTC)
  - `source TEXT NOT NULL` (`kiwi` | `travelpayouts` | `serpapi` | `baseline`)
  - `price_chf REAL NOT NULL`
  - `carrier TEXT`
  - `route TEXT`
  - `departure_date TEXT`
  - `duration_minutes INTEGER`
  - `stops INTEGER`
  - `cabin_bags INTEGER`
  - `checked_bags INTEGER`
  - `booking_url TEXT`
- **`stay_snapshots`**:
  - `id INTEGER PRIMARY KEY AUTOINCREMENT`
  - `trip_slug TEXT NOT NULL`
  - `stay_id TEXT NOT NULL`
  - `scanned_at TEXT NOT NULL`
  - `available INTEGER NOT NULL` (1/0)
  - `price_chf REAL`
  - `rating TEXT`
  - `note TEXT`
- **`refresh_runs`**:
  - `id INTEGER PRIMARY KEY AUTOINCREMENT`
  - `trip_slug TEXT` (NULL = all trips)
  - `trigger TEXT NOT NULL` (`cron` | `manual` | `startup`)
  - `started_at TEXT NOT NULL`
  - `finished_at TEXT`
  - `status TEXT NOT NULL` (`running` | `ok` | `partial` | `error`)
  - `summary TEXT`
- **`share_logs`**:
  - `id INTEGER PRIMARY KEY AUTOINCREMENT`
  - `trip_slug TEXT NOT NULL`
  - `recipients TEXT NOT NULL`
  - `sent_at TEXT NOT NULL`
  - `status TEXT NOT NULL` (`sent` | `error`)
  - `error_message TEXT`

## 3. Shared `trip.json` Contract (`trips/<slug>/trip.json` in `vacation-planner-plugin`)

```ts
export interface TripSpec {
  slug: string;
  name: string;
  subtitle: string;
  status: 'HUNTING' | 'SHORTLISTED' | 'WATCHING' | 'BOOKED' | 'COMPLETED';
  origin: string; // e.g., "ZRH"
  currency: 'CHF' | 'EUR' | 'USD';
  travelers: { adults: number; label: string };
  durationLabel: string;
  targetWindowLabel: string;
  updatedAt: string;
  highlights: string[];
  windows: TripWindow[];
  watches: FlightWatch[];
  stays: StayItem[];
  itinerary: ItineraryRoute[];
  prepChecklist: PrepItem[];
}
```

## 4. REST API Contract (`/api/*`)

| Method & Path | Purpose | Response / Payload |
| :--- | :--- | :--- |
| `GET /api/health` | Container healthcheck & sync status | `{ ok, version, lastGitSyncAt, nextScheduledScan, smtpConfigured, tripsCount }` |
| `GET /api/trips` | Sidebar list of all vacations with computed live totals & deal-hit count | `{ trips: TripSummary[], lastGitSyncAt, lastRefreshAt }` |
| `GET /api/trips/:slug` | Full vacation detail + live latest snapshots + full price history per watch + stay status | `TripDetailResponse` |
| `POST /api/sync` | Trigger immediate read-only `git pull` of `vacation-planner-plugin` | `{ ok, syncedAt, tripsCount }` |
| `POST /api/trips/:slug/refresh` | Trigger on-demand live Kiwi flight + stay price refresh for this trip | `{ ok, runId, updatedWatches, dealHits }` |
| `GET /api/trips/:slug/report.html` | Render & return the rich **`2MonstruletiPlimbareti`** HTML holiday report (for in-app preview or download) | `text/html` |
| `POST /api/trips/:slug/share-email` | Send the rich HTML **`2MonstruletiPlimbareti`** report via Gmail SMTP | Req: `{ to: string[], subject?: string, note?: string }` → Res: `{ ok, messageId, recipients }` |

## 5. Architecture Decision Records (ADRs)

### ADR-001: Built-in `node:sqlite` Over `better-sqlite3`
- **Status:** Accepted (2026-12-06)
- **Context:** Multi-arch Docker builds (`linux/amd64` + `linux/arm64`) on GitHub Actions often slow down or fail compiling native C++ addons under QEMU emulation.
- **Decision:** Use Node 22's built-in `node:sqlite` (`DatabaseSync`) with WAL mode on `/data/vacation.db`.
- **Consequences:** Zero native build dependencies, tiny `node:22-slim` image, instant cross-arch builds.

### ADR-002: Read-Only Git Sync + Local SQLite History
- **Status:** Accepted (2026-12-06)
- **Context:** Antigravity pushes `trip.json` edits from chat while TrueNAS runs automated scans. Two-way git pushes risk merge conflicts.
- **Decision:** TrueNAS performs strictly read-only `git pull` (fast-forward/reset to `origin/main`) for trip definitions, while storing all time-series price snapshots in its persistent SQLite volume (seeded automatically with baseline snapshots from `trip.json` on first load).
- **Consequences:** Zero merge conflicts ever; instantaneous updates within 5 minutes of any chat change.

### ADR-003: Direct Kiwi MCP Streamable HTTP Client (Zero LLM Tokens)
- **Status:** Accepted (2026-12-06)
- **Context:** Running an AI agent on every scheduled check wastes tokens and latency for deterministic price lookups.
- **Decision:** Implement a lightweight TypeScript Streamable HTTP JSON-RPC client directly targeting `https://mcp.kiwi.com` (`tools/call` `search-flight`) inside the Node backend, plus optional Airbnb listing availability fetcher.
- **Consequences:** Sub-10-second scheduled refreshes at $0 LLM cost.
