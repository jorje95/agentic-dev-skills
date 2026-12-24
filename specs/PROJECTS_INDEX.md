# Project Portfolio & Living Specs Index

This is the master index of all projects and their **Hierarchical Living Spec Trees**. Every project progresses through four living specification stages—**Overview**, **Design**, **Testing Playbook**, and **Implementation Stage**—plus modular child specs under `modules/`.

> **Living Spec Rule:** Whenever any project's requirements, architecture, API contracts, testing scenarios, or implementation progress changes, update its spec tree under `specs/projects/<project-slug>/`, update its status row below, and sync to GitHub via `./scripts/sync-to-github.sh`.

---

## Active & Planned Projects

| Project ID (`slug`) | Project Name | Current Stage | Tech Stack | Spec Tree Root | Workspace / Repo | Last Updated |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `citerra` | **Citerra** | `Launch Ready (v1.0.0 · Slices 1–13 Complete · 10k Live Bug Bash 97.8% Useful / 0 Crashes / 0 Fake Cites · WCAG 2.1 AA 0 Violations · Swiss EULA/Privacy · 2-Min Video & 5-Min Deck · CWS ZIP)` | Cloudflare Workers + KV + D1 WEUR (`0002_pro_beta.sql` waitlist), Firebase Hosting (`citerra.web.app`), Chrome MV3 `v1.0.0` (`citerra-v1.0.0-cws.zip`), Expo SDK 53 + React Native 0.79 + Kotlin (`v1.0.0` SQLCipher + Share Sheet + PROCESS_TEXT + in-app Legal), React 19 + `eucalyptus-spruce` N4 | [specs/projects/citerra](./projects/citerra/00-overview.md) | `/workspace/citerra` (`jorje95/citerra` — Private) | 2026-12-24 |
| `2monstruleti-plimbareti` | **2MonstruletiPlimbareti** | `Implementation (V2.4.0 · 1da1f32: Unified Fjord Petrol 13 Tokens + Self-Hosted Geist/JetBrains Mono + Mobile 375px Fit + Pokémon Trail & Rooms + Clean Booking.com + Responsive Partner Dossier · TrueNAS Live)` | React 19 Vite PWA, Node 22 Fastify + `node:sqlite`, Kiwi MCP + OpenBnB Refresher, Gmail SMTP Rich HTML Reports, Docker GHCR + Tailscale Serve | [specs/projects/2monstruleti-plimbareti](./projects/2monstruleti-plimbareti/00-overview.md) | `/workspace/2monstruleti-plimbareti` (`jorje95/2monstruleti-plimbareti` — Private) | 2026-12-07 |

---

## Stage Definitions & Gate Criteria

| Stage | Spec Node | Exit / Gate Criteria |
| :--- | :--- | :--- |
| **1. Overview** | `00-overview.md` | Objectives, measurable success criteria, explicit assumptions, Capability Map (module tree), and Always/Ask/Never boundaries approved. |
| **2. Design** | `01-design.md` | System architecture, database schema/migrations, cross-layer API contracts (Kotlin/TS DTOs ↔ TypeScript interfaces), and ADRs locked. |
| **3. Testing Playbook** | `02-testing-playbook.md` | Unit (JUnit/MockK, Vitest/RTL), Slice (`@WebMvcTest`, Testcontainers, Firebase Emulator), edge-case matrix, and mobile UX verification playbooks defined. |
| **4. Implementation** | `03-implementation-stage.md` | Disjoint vertical slices assigned to model tiers (`flash_lite` / `flash` / `pro`), tasks checked off with passing verification commands, and rulings logged. |
