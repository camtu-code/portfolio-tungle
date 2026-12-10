'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';
const THEME_KEY = 'theme-preference';
let sessionTheme: Theme | null = null;

function readTheme(): Theme {
  if (sessionTheme) return sessionTheme;
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function subscribeTheme(onChange: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const onStorage = () => { sessionTheme = null; onChange(); };
  window.addEventListener('storage', onStorage);
  window.addEventListener('theme-change', onChange);
  media.addEventListener('change', onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('theme-change', onChange);
    media.removeEventListener('change', onChange);
  };
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, (): Theme => 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', readTheme());
  }, [theme]);

  const handleToggle = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    sessionTheme = nextTheme;
    try { window.localStorage.setItem(THEME_KEY, nextTheme); } catch {}
    document.documentElement.setAttribute('data-theme', nextTheme);
    window.dispatchEvent(new Event('theme-change'));
  };

  return (
    <button type="button" onClick={handleToggle} className="icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
