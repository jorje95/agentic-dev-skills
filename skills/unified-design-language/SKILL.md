---
name: unified-design-language
description: >-
  Unified cross-platform UI/UX design language for all Web (React, Angular, Tailwind v4) and Mobile (React Native, Expo) apps. Defines 14 locked dual-mode Light/Dark themes (10 core + 4 chromatic non-white/non-black in OKLCH/Hex), 4px spacing & layout grid, typography & font pairings (Geist/Inter, Instrument Serif, Plus Jakarta Sans, JetBrains Mono), concentric border-radius & clipping rules, and the locked motion stack (T1 Blur-Dissolve, T3 Shared-Layout Morph, T5 Micro-Stagger + 0.97 tactile press). Apply whenever building, styling, or refactoring any Web or Mobile UI alongside intentional-product-design.
---

# Unified UI/UX Design Language (Web & Mobile)

> Single source of truth for visual, spatial, typographic, clipping, and motion consistency across every Web (React / Angular / Tailwind v4) and Mobile (React Native / Expo) application. Always pair with `intentional-product-design` to eliminate generic AI templates.

Reference implementations live alongside this skill:
- **Web / Tailwind v4 CSS tokens:** `references/tokens.css`
- **TypeScript / React Native tokens:** `references/tokens.ts`

---

## 1. Color System — 14 Locked Dual-Mode Themes

Every app uses **7 semantic tokens** with true Light/Dark parity (`prefers-color-scheme` + explicit `[data-mode="light" | "dark"]` override):
`--bg` · `--surface` · `--border` · `--fg` · `--muted` · `--accent` · `--accent-fg`

### Core 10 Themes
| Slug | Name | Archetype | Light `Bg / Accent` | Dark `Bg / Accent` |
| :--- | :--- | :--- | :--- | :--- |
| `linear-void` | Linear Void | Obsidian SaaS & precision dashboards | `#F7F8F8` / `#5E6AD2` | `#08090A` / `#7A86F5` |
| `cal-carbon` | Cal Carbon | Flat architectural grayscale + bone | `#FFFFFF` / `#73654E` | `#101010` / `#D8D0BD` |
| `braun-chassis` | Braun Chassis | Dieter Rams matte industrial + emerald | `#ECECE8` / `#187241` | `#1C1C1E` / `#34C77B` |
| `teenage-signal` | Teenage Signal | Matte instrument greys + cobalt | `#F4F4F4` / `#1270B8` | `#141416` / `#4DA3FF` |
| `flexoki-ink` | Flexoki Ink | Analog paper & ink for long-form reading | `#FFFCF0` / `#205EA6` | `#100F0F` / `#4385BE` |
| `claude-terracotta` | Claude Terracotta | Warm parchment & clay for AI apps | `#FAF9F5` / `#B85432` | `#141413` / `#D97757` |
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

**Color Guardrails:**
- Never hardcode hex/Tailwind color literals (`bg-slate-900`, `text-white`) in components; bind strictly to semantic tokens (`bg-bg`, `bg-surface`, `border-border`, `text-fg`, `text-muted`, `bg-accent`, `text-accent-fg`).
- Every theme is contrast-verified: `≥ 7.0:1` primary text (WCAG AAA), `≥ 4.5:1` muted text & accent-on-button (WCAG AA).
- **Elevation Parity:** Light mode uses `1px solid var(--border)` + whisper shadow (`--shadow-sm`); Dark mode replaces drop shadows with **tonal surface stepping** (`--bg` → `--surface` + `1px solid var(--border)`).

---

## 2. Spacing & Layout Grid (`4px` Base Unit)

All padding, margins, gaps, and component dimensions snap to the **4px spatial grid** (`rem` on Web, `dp/pt` on React Native).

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

**Layout & Touch-Target Rules:**
- **Container Max-Widths:** `--container-prose: 68ch` (reading), `--container-dialog: 520px` (modals), `--container-app: 1280px` (dashboards/web apps).
- **Touch Targets:** Interactive controls MUST be at least `44px × 44px` on iOS and `48px × 48px` on Android (use `hitSlop` in React Native if visual height is `36px`).
- **Mobile Safe Areas:** Never hardcode status-bar/home-indicator padding; wrap screens with `react-native-safe-area-context` (`SafeAreaView` / `useSafeAreaInsets`).

---

## 3. Fonts & Typography Scale

### Strategic Font Pairings (Pick 1 per Product Type)
1. **Product & SaaS Default:** `Geist` (or `Inter`) for UI/Body + `JetBrains Mono` for code, IDs, metrics, timestamps.
2. **Editorial, AI & Portfolio:** `Instrument Serif` (regular/italic) for Display/Hero accents + `Geist`/`Inter` for UI/Body + `JetBrains Mono`.
3. **Consumer & Mobile App:** `Plus Jakarta Sans` for Screen Titles/H1–H2 + `Inter` for dense lists/body + `JetBrains Mono`.

### Locked Type Scale (Size · Line-Height · Tracking · Weight)
| Token | Web Size | Mobile Size | Line Height | Tracking | Weight | Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display` | `clamp(2.25rem, 4vw, 3.5rem)` | `34px` | `1.08` | `-0.025em` | `400` / `600` | Hero headlines (Serif or Sans) |
| `h1` | `2rem` (`32px`) | `26px` | `1.18` | `-0.02em` | `600` | Page / screen title |
| `h2` | `1.375rem` (`22px`) | `20px` | `1.25` | `-0.015em` | `600` | Section heading |
| `h3` | `1.0625rem` (`17px`) | `17px` | `1.32` | `-0.01em` | `600` | Card / panel title |
| `body-lg` | `1rem` (`16px`) | `16px` | `1.55` | `-0.005em` | `400` | Long-form reading, leads |
| `body` | `0.875rem` (`14px`) | `15px` | `1.50` | `0em` | `400` | Default app UI & body copy |
| `sm` | `0.8125rem` (`13px`) | `13px` | `1.45` | `0em` | `400` / `500` | Table rows, secondary UI |
| `xs` | `0.75rem` (`12px`) | `12px` | `1.35` | `+0.01em` | `500` | Captions, badges, metadata *(minimum floor)* |
| `mono` | `0.8125rem` (`13px`) | `12px` | `1.45` | `0em` | `400` / `500` | Code, hex values, KPIs, IDs |

**Typography Guardrails:**
- **Numeric Alignment:** Always apply `font-variant-numeric: tabular-nums` (Web) / `fontVariant: ['tabular-nums']` (React Native) on counters, tables, prices, timers, and KPIs.
- **Weight Discipline:** Use at most 3 weights per screen (`400`, `500`, `600`) — create hierarchy via size + color (`--fg` vs `--muted`), never loud bolding everywhere.
- **Minimum Size Floor:** Never render readable UI text below `12px`.

---

## 4. Clipping, Border Radius & Concentricity

### Radius Scale
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--radius-none` | `0px` | Full-bleed bars, flush tables |
| `--radius-xs` | `4px` | Tags, checkboxes, tight inner chips |
| `--radius-sm` | `6px` | Buttons, inputs, list hover items |
| `--radius-md` | `10px` | Standard cards, popovers, dropdowns |
| `--radius-lg` | `14px` | Modals, command palettes, feature panels |
| `--radius-xl` | `20px` | Mobile bottom sheets, hero containers |
| `--radius-full` | `9999px` | Pills, avatars, toggles |

### Concentric Radius Rule (Mandatory for Nested Elements)
Never apply identical radii to nested containers. Match inner and outer curves mathematically:

$$\text{Outer Radius} = \text{Inner Radius} + \text{Padding} \quad \Longleftrightarrow \quad \text{Inner Radius} = \max(0,\; \text{Outer Radius} - \text{Padding})$$

*Example:* A card with `--radius-lg` (`14px`) and `8px` (`--space-2`) padding holds inner tiles with `--radius-sm` (`6px`).

### Cross-Platform Clipping & Overflow Rules
- **Web (`overflow: clip` first):** Use `overflow: clip` (`overflow-clip`) instead of `overflow: hidden` whenever you only need to clip child corners/bleed without creating a scroll container or breaking `position: sticky`.
- **Web (`clip-path`):** Reserve `clip-path: inset(...)` for intentional reveal masks or graphic framing; never use it for basic rounded cards.
- **React Native (`overflow: 'hidden'` required):** React Native does **not** automatically clip child `<Image>` or background bands to a parent's `borderRadius`. Always pair `borderRadius` with `overflow: 'hidden'` on clipping `<View>` containers. Avoid CSS-only `clip-path` on mobile; animate `opacity`/`transform` inside an `overflow: 'hidden'` wrapper via Reanimated.
- **Text Truncation:** Use single-line `truncate` (`numberOfLines={1}` in RN) for toolbar labels/chips; use `line-clamp-2` (`numberOfLines={2}`) for card previews—never let text collide with sibling actions.

---

## 5. Locked Motion Stack (`T1`, `T3`, `T5` + `0.97` Baseline)

Only animate GPU-composited properties (`transform`, `opacity`, and restrained `filter: blur` on Web). Never animate `width`, `height`, `top`, `left`, or `margin`.

1. **Global Tactile Press Baseline:** Every clickable button/chip/pressable gets a `120ms ease-out` `scale(0.97)` on press (`:active` on Web; Reanimated `withTiming(0.97, { duration: 120 })` on RN `Pressable`).
2. **`T1 · Blur-Dissolve Scale` (Modals, Palettes, Overlays):** `240ms` `cubic-bezier(0.16, 1, 0.3, 1)` from `opacity: 0, translateY(6px), scale(0.97), blur(4px)` → sharp `scale(1)`. Never animate from `scale(0)`. *(On React Native, omit live `blur` for 60fps Android performance and run `opacity + translateY(6) + scale(0.97)`.)*
3. **`T3 · Shared-Layout Pill & Morph` (Tabs, Segmented Controls, Theme Switch, Card Expansion):** `260ms` `cubic-bezier(0.2, 0.9, 0.3, 1)` via FLIP / Motion `layoutId` / CSS `::view-transition` on Web, or Reanimated `LinearTransition` / spring translate on RN.
4. **`T5 · Micro-Staggered Cascade` (Lists, Feeds, Bento Grids):** `220ms ease-out` with `8px → 0` rise and `38ms` per-item delay, **strictly capped at `250ms` total delay** so long lists never feel sluggish.
5. **Mandatory Reduced Motion:** Always wrap animations in `@media (prefers-reduced-motion: reduce)` (Web) and `useReducedMotion()` (React Native), collapsing motion to an instant state swap.

---

## 6. Pre-Ship Unified Design Checklist

1. All colors reference the 7 semantic tokens (`--bg`…`--accent-fg`) and look crisp in both Light and Dark modes.
2. Every spacing value snaps to the `4px` grid; mobile interactive targets meet `≥ 44px`.
3. Typography uses one chosen pairing, `tabular-nums` on all numeric data, and stays `≥ 12px`.
4. Nested rounded containers obey concentric radius math (`r_inner = r_outer - padding`) and clip child media properly (`overflow: clip` on Web, `overflow: 'hidden'` on RN).
5. Motion uses only `T1`, `T3`, `T5`, and the `0.97` press baseline — with `prefers-reduced-motion` respected.
6. Passed the `intentional-product-design` anti-vibecoded check (no nested card overload, no decorative glows, no badge spam).
