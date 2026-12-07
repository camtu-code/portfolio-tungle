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
  const theme = useSyncExternalStore(subscribeTheme, readTheme, (): Theme => 'dark');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggle = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    sessionTheme = nextTheme;
    try { window.localStorage.setItem(THEME_KEY, nextTheme); } catch {}
    document.documentElement.setAttribute('data-theme', nextTheme);
    window.dispatchEvent(new Event('theme-change'));
  };

  return (
    <button onClick={handleToggle} className="p-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" aria-label="Toggle theme">
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
