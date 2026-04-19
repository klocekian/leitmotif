/**
 * Theme utilities for toggling light/dark mode
 */

type Theme = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'theme';

function getSystemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(resolved: 'light' | 'dark'): void {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(resolved);

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', resolved === 'dark' ? '#09090b' : '#ffffff');
  }
}

export function getTheme(): Theme {
  return (localStorage.getItem(STORAGE_KEY) as Theme) ?? 'system';
}

export function getResolvedTheme(): 'light' | 'dark' {
  const theme = getTheme();
  return theme === 'system' ? getSystemTheme() : theme;
}

export function setTheme(theme: Theme): void {
  localStorage.setItem(STORAGE_KEY, theme);
  applyTheme(theme === 'system' ? getSystemTheme() : theme);
}

export function initTheme(): () => void {
  applyTheme(getResolvedTheme());

  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = () => {
    if (getTheme() === 'system') {
      applyTheme(getSystemTheme());
    }
  };
  mql.addEventListener('change', handler);

  return () => mql.removeEventListener('change', handler);
}
