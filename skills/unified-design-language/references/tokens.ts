/**
 * Unified Design Language — Cross-Platform TypeScript & React Native Tokens
 * Mirrors references/tokens.css for Web + Expo / React Native parity.
 */

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  readonly bg: string;
  readonly surface: string;
  readonly border: string;
  readonly fg: string;
  readonly muted: string;
  readonly accent: string;
  readonly accentFg: string;
}

export interface DualModeTheme {
  readonly id: string;
  readonly name: string;
  readonly group: 'core' | 'chromatic';
  readonly light: ThemeColors;
  readonly dark: ThemeColors;
}

export const THEMES = {
  'linear-void': {
    id: '02', name: 'Linear Void', group: 'core',
    light: { bg: '#F7F8F8', surface: '#FFFFFF', border: '#E1E4E8', fg: '#08090A', muted: '#646A73', accent: '#5E6AD2', accentFg: '#FFFFFF' },
    dark:  { bg: '#08090A', surface: '#131416', border: '#23252A', fg: '#F7F8F8', muted: '#8A8F98', accent: '#7A86F5', accentFg: '#08090A' },
  },
  'cal-carbon': {
    id: '04', name: 'Cal Carbon', group: 'core',
    light: { bg: '#FFFFFF', surface: '#F7F7F7', border: '#E5E5E5', fg: '#101010', muted: '#575757', accent: '#73654E', accentFg: '#FFFFFF' },
    dark:  { bg: '#101010', surface: '#1C1C1C', border: '#2C2C2C', fg: '#F5F5F5', muted: '#9E9E9E', accent: '#D8D0BD', accentFg: '#101010' },
  },
  'braun-chassis': {
    id: '05', name: 'Braun Chassis', group: 'core',
    light: { bg: '#ECECE8', surface: '#F7F7F4', border: '#D4D4CE', fg: '#1A1A1C', muted: '#5C5C60', accent: '#187241', accentFg: '#FFFFFF' },
    dark:  { bg: '#1C1C1E', surface: '#262629', border: '#38383C', fg: '#EFEFF0', muted: '#9A9AA0', accent: '#34C77B', accentFg: '#0D1F15' },
  },
  'teenage-signal': {
    id: '06', name: 'Teenage Signal', group: 'core',
    light: { bg: '#F4F4F4', surface: '#FFFFFF', border: '#DFDFE2', fg: '#111111', muted: '#636368', accent: '#1270B8', accentFg: '#FFFFFF' },
    dark:  { bg: '#141416', surface: '#1E1E22', border: '#303036', fg: '#F4F4F6', muted: '#9898A0', accent: '#4DA3FF', accentFg: '#0A1624' },
  },
  'flexoki-ink': {
    id: '07', name: 'Flexoki Ink', group: 'core',
    light: { bg: '#FFFCF0', surface: '#F2F0E5', border: '#E6E4D9', fg: '#100F0F', muted: '#63625D', accent: '#205EA6', accentFg: '#FFFFFF' },
    dark:  { bg: '#100F0F', surface: '#1C1B1A', border: '#282726', fg: '#CECDC3', muted: '#878580', accent: '#4385BE', accentFg: '#0D141C' },
  },
  'claude-terracotta': {
    id: '08', name: 'Claude Terracotta', group: 'core',
    light: { bg: '#FAF9F5', surface: '#F0EEE6', border: '#E3E0D6', fg: '#141413', muted: '#63615A', accent: '#B85432', accentFg: '#FFFFFF' },
    dark:  { bg: '#141413', surface: '#1F1E1C', border: '#302E2B', fg: '#F2EFE9', muted: '#A6A299', accent: '#D97757', accentFg: '#1A110E' },
  },
  'everforest-sage': {
    id: '14', name: 'Everforest Sage', group: 'core',
    light: { bg: '#F8F4E6', surface: '#EFEBD9', border: '#DFD8C0', fg: '#3D484D', muted: '#616A6C', accent: '#407348', accentFg: '#FFFFFF' },
    dark:  { bg: '#232A2E', surface: '#2D353B', border: '#3D484D', fg: '#D3C6AA', muted: '#99A69C', accent: '#A7C080', accentFg: '#1A2116' },
  },
  'aesop-apothecary': {
    id: '15', name: 'Aesop Apothecary', group: 'core',
    light: { bg: '#F5F2EB', surface: '#EBE6DA', border: '#D7D0C1', fg: '#252620', muted: '#626157', accent: '#8A5A2B', accentFg: '#FFFFFF' },
    dark:  { bg: '#181915', surface: '#22241E', border: '#34372E', fg: '#ECE8DF', muted: '#9C9A8E', accent: '#D49A5A', accentFg: '#1D150C' },
  },
  'solarized-lab': {
    id: '22', name: 'Solarized Lab', group: 'core',
    light: { bg: '#FDF6E3', surface: '#EEE8D5', border: '#DDD5BF', fg: '#36474D', muted: '#53676E', accent: '#1D72B0', accentFg: '#FFFFFF' },
    dark:  { bg: '#002B36', surface: '#073642', border: '#184C59', fg: '#DBE4E6', muted: '#8DA0A3', accent: '#2EC4B6', accentFg: '#042226' },
  },
  'rose-pine': {
    id: '25', name: 'Rosé Pine', group: 'core',
    light: { bg: '#FAF4ED', surface: '#FFFDF9', border: '#E8DFD5', fg: '#4B466B', muted: '#6E6A86', accent: '#7B6496', accentFg: '#FFFFFF' },
    dark:  { bg: '#191724', surface: '#211F30', border: '#312E47', fg: '#E0DEF4', muted: '#908CAA', accent: '#C4A7E7', accentFg: '#1A1626' },
  },
  'rose-moon': {
    id: 'N2', name: 'Rosé Moon', group: 'chromatic',
    light: { bg: '#EFE3DA', surface: '#F7EEE7', border: '#D6C4B8', fg: '#382C3D', muted: '#5E4F63', accent: '#87425D', accentFg: '#FDF8F5' },
    dark:  { bg: '#232136', surface: '#2C2A44', border: '#3F3B5E', fg: '#EAE6FA', muted: '#A39EC2', accent: '#EA9A97', accentFg: '#1D1724' },
  },
  'catppuccin-frappe': {
    id: 'N3', name: 'Catppuccin Frappé', group: 'chromatic',
    light: { bg: '#E3E7F2', surface: '#EEF1F8', border: '#C5CCE0', fg: '#2B3045', muted: '#4E5570', accent: '#593EB5', accentFg: '#F5F7FC' },
    dark:  { bg: '#303446', surface: '#3A3F54', border: '#4D536E', fg: '#E1E7FC', muted: '#A8B2D4', accent: '#9BB8F5', accentFg: '#181C2E' },
  },
  'eucalyptus-spruce': {
    id: 'N4', name: 'Eucalyptus Spruce', group: 'chromatic',
    light: { bg: '#E2EAE3', surface: '#EDF3EE', border: '#C4D1C6', fg: '#1A2B24', muted: '#445C52', accent: '#1E6349', accentFg: '#F4FAF6' },
    dark:  { bg: '#1B2D29', surface: '#243A35', border: '#34524B', fg: '#E4F0EC', muted: '#98B5AC', accent: '#7AD6A8', accentFg: '#0E1F1A' },
  },
  'fjord-petrol': {
    id: 'N6', name: 'Fjord Petrol', group: 'chromatic',
    light: { bg: '#DDE8EC', surface: '#EAF2F5', border: '#BED0D6', fg: '#152930', muted: '#415B63', accent: '#136075', accentFg: '#F2FAFC' },
    dark:  { bg: '#172A33', surface: '#203640', border: '#304E5C', fg: '#E3F0F4', muted: '#96B2BD', accent: '#5CD4E3', accentFg: '#0D1C22' },
  },
} as const satisfies Record<string, DualModeTheme>;

export type ThemeSlug = keyof typeof THEMES;

export const SPACING = {
  0.5: 2,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

export const RADII = {
  none: 0,
  xs: 4,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 9999,
} as const;

/** Enforce concentric border radius for nested views: r_inner = max(0, r_outer - padding) */
export function concentricRadius(outerRadius: number, padding: number): number {
  return Math.max(0, outerRadius - padding);
}

export const TYPOGRAPHY = {
  display: { fontSize: 34, lineHeight: 37, letterSpacing: -0.85, fontWeight: '600' as const },
  h1:      { fontSize: 26, lineHeight: 31, letterSpacing: -0.52, fontWeight: '600' as const },
  h2:      { fontSize: 20, lineHeight: 25, letterSpacing: -0.30, fontWeight: '600' as const },
  h3:      { fontSize: 17, lineHeight: 22, letterSpacing: -0.17, fontWeight: '600' as const },
  bodyLg:  { fontSize: 16, lineHeight: 25, letterSpacing: -0.08, fontWeight: '400' as const },
  body:    { fontSize: 15, lineHeight: 22, letterSpacing: 0,     fontWeight: '400' as const },
  sm:      { fontSize: 13, lineHeight: 19, letterSpacing: 0,     fontWeight: '400' as const },
  xs:      { fontSize: 12, lineHeight: 16, letterSpacing: 0.12,  fontWeight: '500' as const },
  mono:    { fontSize: 12, lineHeight: 17, letterSpacing: 0,     fontWeight: '400' as const, fontVariant: ['tabular-nums' as const] },
} as const;

export const TOUCH_TARGET = {
  iosMin: 44,
  androidMin: 48,
} as const;

export const MOTION = {
  press: { scale: 0.97, durationMs: 120 },
  t1BlurDissolve: {
    durationMs: 240,
    easingBezier: [0.16, 1, 0.3, 1] as const,
    enterScale: 0.97,
    enterTranslateY: 6,
    webBlurPx: 4,
  },
  t3SharedMorph: {
    durationMs: 260,
    easingBezier: [0.2, 0.9, 0.3, 1] as const,
  },
  t5Stagger: {
    durationMs: 220,
    staggerStepMs: 38,
    maxTotalDelayMs: 250,
    enterTranslateY: 8,
  },
} as const;

/** React Native clipping helper: always pair borderRadius with overflow: 'hidden' */
export function clippedSurface(radius: number) {
  return { borderRadius: radius, overflow: 'hidden' as const };
}
