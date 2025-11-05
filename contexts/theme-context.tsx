'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeName, getTheme, type Theme } from '@/lib/themes';

interface ThemeContextType {
  theme: Theme;
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>('default');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('codeclarity-theme') as ThemeName;
    if (savedTheme) {
      setThemeName(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const theme = getTheme(themeName);
    const root = document.documentElement;

    // Apply CSS custom properties with proper kebab-case naming
    Object.entries(theme.colors).forEach(([key, value]) => {
      // Convert camelCase to kebab-case (e.g., primaryForeground -> primary-foreground)
      const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      root.style.setProperty(`--${cssVarName}`, value as string);
    });

    // Save to localStorage
    localStorage.setItem('codeclarity-theme', themeName);
  }, [themeName, mounted]);

  const setTheme = (name: ThemeName) => {
    setThemeName(name);
  };

  const theme = getTheme(themeName);

  return (
    <ThemeContext.Provider value={{ theme, themeName, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
