/**
 * Design System Tokens (TypeScript)
 *
 * Typed access to design token values for use in JS/TS.
 * CSS variables remain the source of truth — use these
 * for programmatic access (e.g., chart configs, dynamic styles).
 */

export const colors = {
  light: {
    background: 'oklch(1 0 0)',
    foreground: 'oklch(0.145 0 0)',
    card: 'oklch(1 0 0)',
    cardForeground: 'oklch(0.145 0 0)',
    popover: 'oklch(1 0 0)',
    popoverForeground: 'oklch(0.145 0 0)',
    primary: 'oklch(0.205 0 0)',
    primaryForeground: 'oklch(0.985 0 0)',
    secondary: 'oklch(0.97 0 0)',
    secondaryForeground: 'oklch(0.205 0 0)',
    muted: 'oklch(0.97 0 0)',
    mutedForeground: 'oklch(0.556 0 0)',
    accent: 'oklch(0.97 0 0)',
    accentForeground: 'oklch(0.205 0 0)',
    destructive: 'oklch(0.577 0.245 27.325)',
    border: 'oklch(0.922 0 0)',
    input: 'oklch(0.922 0 0)',
    ring: 'oklch(0.708 0 0)',
  },
  dark: {
    background: 'oklch(0.145 0 0)',
    foreground: 'oklch(0.985 0 0)',
    card: 'oklch(0.205 0 0)',
    cardForeground: 'oklch(0.985 0 0)',
    popover: 'oklch(0.205 0 0)',
    popoverForeground: 'oklch(0.985 0 0)',
    primary: 'oklch(0.922 0 0)',
    primaryForeground: 'oklch(0.205 0 0)',
    secondary: 'oklch(0.269 0 0)',
    secondaryForeground: 'oklch(0.985 0 0)',
    muted: 'oklch(0.269 0 0)',
    mutedForeground: 'oklch(0.708 0 0)',
    accent: 'oklch(0.269 0 0)',
    accentForeground: 'oklch(0.985 0 0)',
    destructive: 'oklch(0.704 0.191 22.216)',
    border: 'oklch(1 0 0 / 10%)',
    input: 'oklch(1 0 0 / 15%)',
    ring: 'oklch(0.556 0 0)',
  },
  chart: {
    light: {
      1: 'oklch(0.646 0.222 41.116)',
      2: 'oklch(0.6 0.118 184.704)',
      3: 'oklch(0.398 0.07 227.392)',
      4: 'oklch(0.828 0.189 84.429)',
      5: 'oklch(0.769 0.188 70.08)',
    },
    dark: {
      1: 'oklch(0.488 0.243 264.376)',
      2: 'oklch(0.696 0.17 162.48)',
      3: 'oklch(0.769 0.188 70.08)',
      4: 'oklch(0.627 0.265 303.9)',
      5: 'oklch(0.645 0.246 16.439)',
    },
  },
  sidebar: {
    light: {
      background: 'oklch(0.985 0 0)',
      foreground: 'oklch(0.145 0 0)',
      primary: 'oklch(0.205 0 0)',
      primaryForeground: 'oklch(0.985 0 0)',
      accent: 'oklch(0.97 0 0)',
      accentForeground: 'oklch(0.205 0 0)',
      border: 'oklch(0.922 0 0)',
      ring: 'oklch(0.708 0 0)',
    },
    dark: {
      background: 'oklch(0.205 0 0)',
      foreground: 'oklch(0.985 0 0)',
      primary: 'oklch(0.488 0.243 264.376)',
      primaryForeground: 'oklch(0.985 0 0)',
      accent: 'oklch(0.269 0 0)',
      accentForeground: 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      ring: 'oklch(0.556 0 0)',
    },
  },
} as const;

export const radius = {
  sm: 'calc(0.625rem * 0.6)',
  md: 'calc(0.625rem * 0.8)',
  lg: '0.625rem',
  xl: 'calc(0.625rem * 1.4)',
  '2xl': 'calc(0.625rem * 1.8)',
  '3xl': 'calc(0.625rem * 2.2)',
  '4xl': 'calc(0.625rem * 2.6)',
  full: '9999px',
} as const;

export const typography = {
  fontFamily: {
    sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  },
  fontSize: {
    xs: ['0.75rem', '1rem'],
    sm: ['0.875rem', '1.25rem'],
    base: ['1rem', '1.5rem'],
    lg: ['1.125rem', '1.75rem'],
    xl: ['1.25rem', '1.75rem'],
    '2xl': ['1.5rem', '2rem'],
    '3xl': ['1.875rem', '2.25rem'],
    '4xl': ['2.25rem', '2.5rem'],
  },
} as const;

export const spacing = {
  base: '0.25rem',
  scale: (n: number) => `calc(0.25rem * ${n})`,
} as const;

export const animation = {
  duration: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
  },
} as const;

export const zIndex = {
  dropdown: 50,
  sticky: 40,
  overlay: 30,
  modal: 50,
  popover: 50,
  toast: 100,
} as const;
