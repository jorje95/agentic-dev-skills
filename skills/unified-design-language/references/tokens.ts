/**
 * Unified Design Language — Cross-Platform TypeScript & React Native Tokens (v1.2.1)
 * Mirrors references/tokens.css (14 themes x 13 semantic tokens + density + motion).
 * Fonts: Self-host via @expo-google-fonts/inter & @expo-google-fonts/jetbrains-mono.
 */

export type ThemeMode = 'light' | 'dark';
export type DensityMode = 'comfortable' | 'compact';

export interface ThemeColors {
  readonly bg: string;
  readonly surface: string;
  readonly surfaceElevated: string;
  readonly surfaceHover: string;
  readonly border: string;
  readonly fg: string;
  readonly muted: string;
  readonly accent: string;
  readonly accentFg: string;
  readonly success: string;
  readonly warning: string;
  readonly danger: string;
  readonly info: string;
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
    light: { bg: '#F7F8F8', surface: '#FFFFFF', surfaceElevated: '#FFFFFF', surfaceHover: '#EEF0F2', border: '#E1E4E8', fg: '#08090A', muted: '#646A73', accent: '#5E6AD2', accentFg: '#FFFFFF', success: '#15803D', warning: '#A16207', danger: '#C81E1E', info: '#1D4ED8' },
    dark:  { bg: '#08090A', surface: '#131416', surfaceElevated: '#1B1D21', surfaceHover: '#1E2025', border: '#23252A', fg: '#F7F8F8', muted: '#8A8F98', accent: '#7A86F5', accentFg: '#08090A', success: '#4ADE80', warning: '#FACC15', danger: '#F87171', info: '#60A5FA' },
  },
  'cal-carbon': {
    id: '04', name: 'Cal Carbon', group: 'core',
    light: { bg: '#FFFFFF', surface: '#F7F7F7', surfaceElevated: '#FFFFFF', surfaceHover: '#EFEFEF', border: '#E5E5E5', fg: '#101010', muted: '#575757', accent: '#73654E', accentFg: '#FFFFFF', success: '#166E3E', warning: '#9A5B06', danger: '#BD2C2C', info: '#195E9E' },
    dark:  { bg: '#101010', surface: '#1C1C1C', surfaceElevated: '#242424', surfaceHover: '#282828', border: '#2C2C2C', fg: '#F5F5F5', muted: '#9E9E9E', accent: '#D8D0BD', accentFg: '#101010', success: '#34C77B', warning: '#F5B942', danger: '#F26D6D', info: '#54A4F5' },
  },
  'braun-chassis': {
    id: '05', name: 'Braun Chassis', group: 'core',
    light: { bg: '#ECECE8', surface: '#F7F7F4', surfaceElevated: '#FFFFFF', surfaceHover: '#E2E2DC', border: '#D4D4CE', fg: '#1A1A1C', muted: '#5C5C60', accent: '#187241', accentFg: '#FFFFFF', success: '#166E3E', warning: '#9A5B06', danger: '#BD2C2C', info: '#195E9E' },
    dark:  { bg: '#1C1C1E', surface: '#262629', surfaceElevated: '#2F2F33', surfaceHover: '#333338', border: '#38383C', fg: '#EFEFF0', muted: '#9A9AA0', accent: '#34C77B', accentFg: '#0D1F15', success: '#34C77B', warning: '#F5B942', danger: '#F26D6D', info: '#54A4F5' },
  },
  'teenage-signal': {
    id: '06', name: 'Teenage Signal', group: 'core',
    light: { bg: '#F4F4F4', surface: '#FFFFFF', surfaceElevated: '#FFFFFF', surfaceHover: '#EAEAEF', border: '#DFDFE2', fg: '#111111', muted: '#636368', accent: '#1270B8', accentFg: '#FFFFFF', success: '#166E3E', warning: '#9A5B06', danger: '#BD2C2C', info: '#195E9E' },
    dark:  { bg: '#141416', surface: '#1E1E22', surfaceElevated: '#27272C', surfaceHover: '#2B2B31', border: '#303036', fg: '#F4F4F6', muted: '#9898A0', accent: '#4DA3FF', accentFg: '#0A1624', success: '#34C77B', warning: '#F5B942', danger: '#F26D6D', info: '#54A4F5' },
  },
  'flexoki-ink': {
    id: '07', name: 'Flexoki Ink', group: 'core',
    light: { bg: '#FFFCF0', surface: '#F2F0E5', surfaceElevated: '#FFFDF6', surfaceHover: '#EAE7D8', border: '#E6E4D9', fg: '#100F0F', muted: '#63625D', accent: '#205EA6', accentFg: '#FFFFFF', success: '#2F6F44', warning: '#945E08', danger: '#AF3029', info: '#205EA6' },
    dark:  { bg: '#100F0F', surface: '#1C1B1A', surfaceElevated: '#242322', surfaceHover: '#292826', border: '#282726', fg: '#CECDC3', muted: '#878580', accent: '#4385BE', accentFg: '#0D141C', success: '#76B87A', warning: '#E3B341', danger: '#E56B63', info: '#5D9AD6' },
  },
  'claude-terracotta': {
    id: '08', name: 'Claude Terracotta', group: 'core',
    light: { bg: '#FAF9F5', surface: '#F0EEE6', surfaceElevated: '#FFFFFF', surfaceHover: '#E8E5DB', border: '#E3E0D6', fg: '#141413', muted: '#63615A', accent: '#B85432', accentFg: '#FFFFFF', success: '#2F6F44', warning: '#945E08', danger: '#AF3029', info: '#205EA6' },
    dark:  { bg: '#141413', surface: '#1F1E1C', surfaceElevated: '#292724', surfaceHover: '#2E2C29', border: '#302E2B', fg: '#F2EFE9', muted: '#A6A299', accent: '#D97757', accentFg: '#1A110E', success: '#76B87A', warning: '#E3B341', danger: '#E56B63', info: '#5D9AD6' },
  },
  'everforest-sage': {
    id: '14', name: 'Everforest Sage', group: 'core',
    light: { bg: '#F8F4E6', surface: '#EFEBD9', surfaceElevated: '#FCF9EE', surfaceHover: '#E6E0CA', border: '#DFD8C0', fg: '#3D484D', muted: '#616A6C', accent: '#407348', accentFg: '#FFFFFF', success: '#2E6B42', warning: '#8C5E14', danger: '#B03A3A', info: '#2B6478' },
    dark:  { bg: '#232A2E', surface: '#2D353B', surfaceElevated: '#353F46', surfaceHover: '#3A454C', border: '#3D484D', fg: '#D3C6AA', muted: '#99A69C', accent: '#A7C080', accentFg: '#1A2116', success: '#84C488', warning: '#E0B866', danger: '#F28B8B', info: '#6CB8CC' },
  },
  'aesop-apothecary': {
    id: '15', name: 'Aesop Apothecary', group: 'core',
    light: { bg: '#F5F2EB', surface: '#EBE6DA', surfaceElevated: '#FAF8F3', surfaceHover: '#E2DCD0', border: '#D7D0C1', fg: '#252620', muted: '#626157', accent: '#8A5A2B', accentFg: '#FFFFFF', success: '#2E6B42', warning: '#8C5E14', danger: '#B03A3A', info: '#2B6478' },
    dark:  { bg: '#181915', surface: '#22241E', surfaceElevated: '#2B2D26', surfaceHover: '#30332B', border: '#34372E', fg: '#ECE8DF', muted: '#9C9A8E', accent: '#D49A5A', accentFg: '#1D150C', success: '#84C488', warning: '#E0B866', danger: '#F28B8B', info: '#6CB8CC' },
  },
  'solarized-lab': {
    id: '22', name: 'Solarized Lab', group: 'core',
    light: { bg: '#FDF6E3', surface: '#EEE8D5', surfaceElevated: '#FFFBF0', surfaceHover: '#E5DEC8', border: '#DDD5BF', fg: '#36474D', muted: '#53676E', accent: '#1D72B0', accentFg: '#FFFFFF', success: '#1A7548', warning: '#825104', danger: '#C0322E', info: '#1865A8' },
    dark:  { bg: '#002B36', surface: '#073642', surfaceElevated: '#0E4351', surfaceHover: '#134B5A', border: '#184C59', fg: '#DBE4E6', muted: '#8DA0A3', accent: '#2EC4B6', accentFg: '#042226', success: '#4AD49A', warning: '#EDB847', danger: '#F27470', info: '#57B8FF' },
  },
  'rose-pine': {
    id: '25', name: 'Rosé Pine', group: 'core',
    light: { bg: '#FAF4ED', surface: '#FFFDF9', surfaceElevated: '#FFFFFF', surfaceHover: '#F2EAE0', border: '#E8DFD5', fg: '#4B466B', muted: '#6E6A86', accent: '#7B6496', accentFg: '#FFFFFF', success: '#286B5E', warning: '#824E0E', danger: '#AD3957', info: '#3D5B99' },
    dark:  { bg: '#191724', surface: '#211F30', surfaceElevated: '#2A273D', surfaceHover: '#302D45', border: '#312E47', fg: '#E0DEF4', muted: '#908CAA', accent: '#C4A7E7', accentFg: '#1A1626', success: '#7CC7BA', warning: '#F0BC74', danger: '#F58CA9', info: '#9BB8F5' },
  },
  'rose-moon': {
    id: 'N2', name: 'Rosé Moon', group: 'chromatic',
    light: { bg: '#EFE3DA', surface: '#F7EEE7', surfaceElevated: '#FCF7F3', surfaceHover: '#E6D7CC', border: '#D6C4B8', fg: '#382C3D', muted: '#5E4F63', accent: '#87425D', accentFg: '#FDF8F5', success: '#286B5E', warning: '#824E0E', danger: '#AD3957', info: '#3D5B99' },
    dark:  { bg: '#232136', surface: '#2C2A44', surfaceElevated: '#353252', surfaceHover: '#3C395C', border: '#3F3B5E', fg: '#EAE6FA', muted: '#A39EC2', accent: '#EA9A97', accentFg: '#1D1724', success: '#7CC7BA', warning: '#F0BC74', danger: '#F58CA9', info: '#9BB8F5' },
  },
  'catppuccin-frappe': {
    id: 'N3', name: 'Catppuccin Frappé', group: 'chromatic',
    light: { bg: '#E3E7F2', surface: '#EEF1F8', surfaceElevated: '#F7F9FC', surfaceHover: '#D8DEEC', border: '#C5CCE0', fg: '#2B3045', muted: '#4E5570', accent: '#593EB5', accentFg: '#F5F7FC', success: '#286B5E', warning: '#824E0E', danger: '#AD3957', info: '#3D5B99' },
    dark:  { bg: '#303446', surface: '#3A3F54', surfaceElevated: '#444A63', surfaceHover: '#4B516C', border: '#4D536E', fg: '#E1E7FC', muted: '#A8B2D4', accent: '#9BB8F5', accentFg: '#181C2E', success: '#7CC7BA', warning: '#F0BC74', danger: '#F58CA9', info: '#9BB8F5' },
  },
  'eucalyptus-spruce': {
    id: 'N4', name: 'Eucalyptus Spruce', group: 'chromatic',
    light: { bg: '#E2EAE3', surface: '#EDF3EE', surfaceElevated: '#F6FAF7', surfaceHover: '#D6E1D8', border: '#C4D1C6', fg: '#1A2B24', muted: '#445C52', accent: '#1E6349', accentFg: '#F4FAF6', success: '#2E6B42', warning: '#8C5E14', danger: '#B03A3A', info: '#2B6478' },
    dark:  { bg: '#1B2D29', surface: '#243A35', surfaceElevated: '#2D4741', surfaceHover: '#335049', border: '#34524B', fg: '#E4F0EC', muted: '#98B5AC', accent: '#7AD6A8', accentFg: '#0E1F1A', success: '#84C488', warning: '#E0B866', danger: '#F28B8B', info: '#6CB8CC' },
  },
  'fjord-petrol': {
    id: 'N6', name: 'Fjord Petrol', group: 'chromatic',
    light: { bg: '#DDE8EC', surface: '#EAF2F5', surfaceElevated: '#F4F9FB', surfaceHover: '#D0DFE5', border: '#BED0D6', fg: '#152930', muted: '#415B63', accent: '#136075', accentFg: '#F2FAFC', success: '#1A7548', warning: '#825104', danger: '#C0322E', info: '#1865A8' },
    dark:  { bg: '#172A33', surface: '#203640', surfaceElevated: '#284350', surfaceHover: '#2E4C5B', border: '#304E5C', fg: '#E3F0F4', muted: '#96B2BD', accent: '#5CD4E3', accentFg: '#0D1C22', success: '#4AD49A', warning: '#EDB847', danger: '#F27470', info: '#57B8FF' },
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

export const DENSITY = {
  comfortable: { bodySize: 15, cardPadding: 16, cardRadius: 10, controlHeight: 44 },
  compact:     { bodySize: 13, cardPadding: 12, cardRadius: 8,  controlHeight: 36 },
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
