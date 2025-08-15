'use client';
import React, { createContext, useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';
interface ThemeContextValue {
  theme: Theme | null; // null before hydration to prevent SSR mismatch
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  isLoaded: boolean;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    /* ignore */
  }
  return null;
}

function getPreferredTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const stored = getStoredTheme();
  if (stored) return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  // Start with null so server and initial client markup match (no theme-dependent text yet)
  const [theme, setThemeState] = useState<Theme | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Hydrate theme on mount
  useEffect(() => {
    const initial = getPreferredTheme();
    setThemeState(initial);
    setIsLoaded(true);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (!getStoredTheme()) {
        setThemeState(media.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!theme) return; // not yet mounted
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const toggleTheme = useCallback(
    () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark')),
    [],
  );

  const value: ThemeContextValue = { theme, setTheme, toggleTheme, isLoaded };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

// useTheme hook moved to hooks/useTheme.ts
