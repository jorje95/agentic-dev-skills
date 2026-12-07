---
name: unified-design-language
description: >-
  Unified cross-platform UI/UX design language for all Web (React, Angular, Tailwind v4) and Mobile (React Native, Expo) apps. Defines 14 locked dual-mode Light/Dark themes x 13 semantic tokens (10 core + 4 chromatic non-white/non-black in OKLCH/Hex, with surface-elevated, surface-hover, and theme-harmonized success/warning/danger/info), 4px spacing & optional compact density, self-hosted typography (Geist/Inter + JetBrains Mono default), concentric border-radius & clipping rules, and the locked motion stack (T1 Blur-Dissolve, T3 Shared-Layout Morph, T5 Micro-Stagger + 0.97 tactile press). Apply whenever building, styling, or refactoring any Web or Mobile UI alongside intentional-product-design.
---

# Unified UI/UX Design Language (Web & Mobile)

> Single source of truth for visual, spatial, typographic, clipping, and motion consistency across every Web (React / Angular / Tailwind v4) and Mobile (React Native / Expo) application. Always pair with `intentional-product-design` to eliminate generic AI templates.

Reference implementations live alongside this skill:
- **Web / Tailwind v4 CSS tokens:** `references/tokens.css` (14 themes × 13 tokens + density + motion)
- **TypeScript / React Native tokens:** `references/tokens.ts` (typed `THEMES`, `DENSITY`, `SPACING`, `RADII`, `TYPOGRAPHY`, `MOTION`)

---

## 1. Color System — 14 Locked Dual-Mode Themes × 13 Semantic Tokens

Every app uses **13 semantic tokens** with true Light/Dark parity (`prefers-color-scheme` + explicit `[data-mode="light" | "dark"]` override):
- **Surfaces & Ink (7):** `--bg` · `--surface` · `--surface-elevated` (popovers/modals) · `--surface-hover` (row/button hover fills) · `--border` · `--fg` · `--muted`
- **Brand Action (2):** `--accent` · `--accent-fg`
- **Theme-Harmonized Status (4):** `--success` · `--warning` · `--danger` · `--info` *(calibrated per theme family's temperature/chroma — never raw neon `#00FF00`/`#FF0000`)*

### Core 10 Themes
| Slug | Name | Archetype | Light `Bg / Accent` | Dark `Bg / Accent` |
| :--- | :--- | :--- | :--- | :--- |
| `linear-void` | Linear Void | Obsidian SaaS & precision dashboards *(default dev/SaaS)* | `#F7F8F8` / `#5E6AD2` | `#08090A` / `#7A86F5` |
| `cal-carbon` | Cal Carbon | Flat architectural grayscale + bone | `#FFFFFF` / `#73654E` | `#101010` / `#D8D0BD` |
| `braun-chassis` | Braun Chassis | Dieter Rams matte industrial + emerald | `#ECECE8` / `#187241` | `#1C1C1E` / `#34C77B` |
| `teenage-signal` | Teenage Signal | Matte instrument greys + cobalt | `#F4F4F4` / `#1270B8` | `#141416` / `#4DA3FF` |
| `flexoki-ink` | Flexoki Ink | Analog paper & ink for long-form reading | `#FFFCF0` / `#205EA6` | `#100F0F` / `#4385BE` |
| `claude-terracotta` | Claude Terracotta | Warm parchment & clay *(default AI/editorial)* | `#FAF9F5` / `#B85432` | `#141413` / `#D97757` |
| `everforest-sage` | Everforest Sage | Low-strain mossy parchment & slate | `#F8F4E6` / `#407348` | `#232A2E` / `#A7C080` |
| `aesop-apothecary` | Aesop Apothecary | Earthy olive-taupe + warm amber | `#F5F2EB` / `#8A5A2B` | `#181915` / `#D49A5A` |
| `solarized-lab` | Solarized Lab | CIELAB-balanced parchment & ocean teal | `#FDF6E3` / `#1D72B0` | `#002B36` / `#2EC4B6` |
| `rose-pine` | Rosé Pine | Dawn cream & poetic Soho violet-iris | `#FAF4ED` / `#7B6496` | `#191724` / `#C4A7E7` |

### Chromatic 4 Themes (Zero White / Zero Black Backgrounds)
| Slug | Name | Archetype | Light `Bg / Accent` | Dark `Bg / Accent` |
| :--- | :--- | :--- | :--- | :--- |
| `rose-moon` | Rosé Moon | Dusty rose-stone & velvet twilight indigo | `#EFE3DA` / `#87425D` | `#232136` / `#EA9A97` |
| `catppuccin-frappe` | Catppuccin Frappé | Periwinkle mist & twilight slate-blue | `#E3E7F2` / `#593EB5` | `#303446` / `#9BB8F5` |
| `eucalyptus-spruce` | Eucalyptus Spruce | Dusty sage paper & deep spruce forest | `#E2EAE3` / `#1E6349` | `#1B2D29` / `#7AD6A8` |
| `fjord-petrol` | Fjord Petrol | Glacier teal mist & deep maritime petrol | `#DDE8EC` / `#136075` | `#172A33` / `#5CD4E3` |

**Theme Assignment & Guardrails:**
- **Project Selection Policy:** Pick **1 best-fit theme per project** at spec time (`01-design.md`, defaulting to `linear-void` for dev/SaaS or `claude-terracotta` for AI/editorial). Always ship a **Light/Dark mode toggle** synced with `prefers-color-scheme`; exposing a multi-theme switcher is **opt-in**.
- **Zero Raw Color Literals:** Never hardcode hex or Tailwind raw colors (`bg-slate-900`, `text-white`) in components; bind strictly to the 13 semantic tokens.
- **Verified Contrast:** All 364 tokens (14 themes × 2 modes × 13 tokens) pass WCAG contrast (`≥ 7.0:1` primary text, `≥ 4.5:1` muted, accent, and all 4 status colors on both `--bg` and `--surface`).
- **Elevation Parity:** Light mode uses `1px solid var(--border)` + whisper shadow (`--shadow-sm`); Dark mode replaces drop shadows with **tonal surface stepping** (`--bg` → `--surface` → `--surface-elevated` + `1px solid var(--border)`).

---

## 2. Spacing, Density & Styling Bridge

### Cross-Platform Styling Bridge
- **Web (`React` & `Angular`):** Consume `references/tokens.css` via **Tailwind v4 `@theme inline`** semantic utilities (`bg-bg`, `bg-surface`, `bg-surface-elevated`, `hover:bg-surface-hover`, `text-fg`, `text-muted`, `text-danger`, etc.).
- **Mobile (`React Native` / `Expo`):** Consume typed `references/tokens.ts` with **`StyleSheet.create`** (or **NativeWind v4** when already installed in the project).

### Spacing Scale (`4px` Base Grid)
| Token | Value | Semantic Role |
| :--- | :--- | :--- |
| `--space-0.5` | `2px` | Hairline offsets, tight badge tweaks |
| `--space-1` | `4px` | Icon-to-label gap, micro pill padding |
| `--space-2` | `8px` | Compact control padding, tight list row gap |
| `--space-3` | `12px` | Input padding, compact card padding, toolbar gap |
| `--space-4` | `16px` | Standard card padding, mobile screen horizontal inset, grid gutter |
| `--space-5` | `20px` | Comfortable panel padding |
| `--space-6` | `24px` | Desktop page horizontal gutter, card group separation |
| `--space-8` | `32px` | Section sub-group breathing room |
| `--space-10` | `40px` | Major layout block separation |
| `--space-12` | `48px` | Page section rhythm (mobile) |
| `--space-16` | `64px` | Page section rhythm (desktop hero/sections) |

### Density Posture (Balanced-Crisp Default + Compact Opt-in)
- **Default (`comfortable` / Balanced-Crisp):** `14px` Web / `15px` Mobile body, `16px` card padding, `10px` card radius (`14px` modal radius), `36px` Web / `44px` Mobile controls.
- **Data-Dense Opt-in (`[data-density="compact"]` / `DENSITY.compact`):** `13px` body, `12px` card padding, `8px` card radius, `32px` Web / `36px` Mobile controls (use `hitSlop` on mobile to preserve `≥ 44px` tap targets).
- **Container Max-Widths:** `--container-prose: 68ch`, `--container-dialog: 520px`, `--container-app: 1280px`.
- **Mobile Touch & Safe Areas:** Minimum `44px × 44px` (iOS) / `48px × 48px` (Android) hit areas; wrap screens in `react-native-safe-area-context`.

---

## 3. Fonts & Typography Scale (Self-Hosted)

### House Default & Opt-In Pairings
- **House Default (All Apps):** `Geist` (Web) / `Inter` (Mobile) for UI & Body + `JetBrains Mono` for code, IDs, metrics, timestamps.
- **Opt-In Editorial / AI Pairing:** `Instrument Serif` (Display / Hero accents) + `Geist` / `Inter` + `JetBrains Mono`.
- **Opt-In Consumer Mobile Pairing:** `Plus Jakarta Sans` (Screen Titles / H1–H2) + `Inter` + `JetBrains Mono`.
- **Mandatory Self-Hosting:** Bundle fonts locally via **`@fontsource`** (`@fontsource-variable/geist`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`) on Web and **`@expo-google-fonts`** (`@expo-google-fonts/inter`, `@expo-google-fonts/jetbrains-mono`) on Expo/React Native — never rely on external runtime Google Fonts CDN requests in production apps.

### Locked Type Scale
| Token | Web Size | Mobile Size | Line Height | Tracking | Weight | Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display` | `clamp(2.25rem, 4vw, 3.5rem)` | `34px` | `1.08` | `-0.025em` | `400` / `600` | Hero headlines |
| `h1` | `2rem` (`32px`) | `26px` | `1.18` | `-0.02em` | `600` | Page / screen title |
| `h2` | `1.375rem` (`22px`) | `20px` | `1.25` | `-0.015em` | `600` | Section heading |
| `h3` | `1.0625rem` (`17px`) | `17px` | `1.32` | `-0.01em` | `600` | Card / panel title |
| `body-lg` | `1rem` (`16px`) | `16px` | `1.55` | `-0.005em` | `400` | Long-form reading, leads |
| `body` | `0.875rem` (`14px`) | `15px` | `1.50` | `0em` | `400` | Default app UI & body copy |
| `sm` | `0.8125rem` (`13px`) | `13px` | `1.45` | `0em` | `400` / `500` | Table rows, compact UI |
| `xs` | `0.75rem` (`12px`) | `12px` | `1.35` | `+0.01em` | `500` | Captions, badges, metadata *(floor)* |
| `mono` | `0.8125rem` (`13px`) | `12px` | `1.45` | `0em` | `400` / `500` | Code, hex values, KPIs, IDs |

**Typography Guardrails:**
- Always apply `font-variant-numeric: tabular-nums` (Web) / `fontVariant: ['tabular-nums']` (React Native) on numbers, counters, prices, timers, and tables.
- Use at most 3 weights per screen (`400`, `500`, `600`); never render readable UI text below `12px`.

---

## 4. Clipping, Border Radius & Concentricity

### Radius Scale
`--radius-none: 0px` · `--radius-xs: 4px` (chips/tags) · `--radius-sm: 6px` (buttons/inputs) · `--radius-md: 10px` (cards/popovers) · `--radius-lg: 14px` (modals/palettes) · `--radius-xl: 20px` (mobile sheets) · `--radius-full: 9999px` (pills/avatars).

### Concentric Radius Rule (Mandatory for Nested Elements)
$$\text{Inner Radius} = \max(0,\; \text{Outer Radius} - \text{Padding})$$

### Cross-Platform Clipping Rules
- **Web:** Prefer `overflow: clip` (`overflow-clip`) over `overflow: hidden` when clipping corners so `position: sticky` keeps working; reserve `clip-path` for intentional reveal masks.
- **React Native:** Always pair `borderRadius` with `overflow: 'hidden'` on clipping `<View>` containers (use `clippedSurface(radius)` from `tokens.ts`). Avoid CSS-only `clip-path` on mobile.
- **Text Truncation:** Use single-line `truncate` (`numberOfLines={1}`) on toolbar/chip labels and `line-clamp-2` (`numberOfLines={2}`) on card previews.

---

## 5. Locked Motion Stack (`T1`, `T3`, `T5` + `0.97` Baseline)

Animate only GPU-composited properties (`transform`, `opacity`, restrained `filter: blur` on Web). Never animate layout properties (`width`, `height`, `top`, `left`, `margin`).

1. **Global Tactile Press Baseline:** `120ms ease-out` `scale(0.97)` on press (`:active` Web; Reanimated `withTiming(0.97, { duration: 120 })` on RN `Pressable`).
2. **`T1 · Blur-Dissolve Scale` (Modals, Palettes, Overlays):** `240ms` `cubic-bezier(0.16, 1, 0.3, 1)` from `opacity: 0, translateY(6px), scale(0.97), blur(4px)` → sharp `scale(1)`. Never animate from `scale(0)`. *(Omit live blur on RN Android for 60fps.)*
3. **`T3 · Shared-Layout Pill & Morph` (Tabs, Segmented Controls, Theme Switch, Card Expansion):** `260ms` `cubic-bezier(0.2, 0.9, 0.3, 1)` via FLIP / View Transitions API (Web) or Reanimated `LinearTransition` (RN).
4. **`T5 · Micro-Staggered Cascade` (Lists, Feeds, Bento Grids):** `220ms ease-out`, `8px → 0` rise, `38ms` per-item delay capped at `250ms` total.
5. **Mandatory Reduced Motion:** Wrap in `@media (prefers-reduced-motion: reduce)` (Web) and `useReducedMotion()` (RN).

---

## 6. Pre-Ship Unified Design Checklist

1. All colors reference the 13 semantic tokens (`--bg`…`--info`) and verify cleanly in Light and Dark modes.
2. Project chose 1 best-fit theme in `01-design.md` + ships a Light/Dark toggle (multi-theme picker opt-in).
3. Spacing snaps to the `4px` grid (`comfortable` default, `compact` opt-in); mobile hit targets `≥ 44px`.
4. Fonts are self-hosted (`@fontsource` / `@expo-google-fonts`), `Geist`/`Inter` + `JetBrains Mono` default, `tabular-nums` on numbers, `≥ 12px` floor.
5. Nested rounded containers obey concentric radius math and platform-safe clipping (`overflow: clip` Web, `overflow: 'hidden'` RN).
6. Motion uses only `T1`, `T3`, `T5`, and `0.97` press with reduced-motion support, and passes `intentional-product-design`.
