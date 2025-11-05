export type ThemeName = 'default' | 'ocean' | 'forest' | 'sunset' | 'midnight' | 'rose';

export interface Theme {
  name: ThemeName;
  label: string;
  colors: {
    primary: string;
    primaryForeground: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    card: string;
    cardForeground: string;
    muted: string;
    mutedForeground: string;
    border: string;
  };
  gradients: {
    header: string;
    footer: string;
    card: string;
  };
  icon: string; // Emoji or symbol for theme preview
}

export const themes: Record<ThemeName, Theme> = {
  default: {
    name: 'default',
    label: 'Purple Dream',
    icon: '💜',
    colors: {
      primary: '262 83% 58%', // Deep purple #673AB7
      primaryForeground: '0 0% 100%',
      secondary: '240 5% 96%',
      accent: '174 100% 29%', // Teal #009688
      background: '0 0% 100%',
      foreground: '240 10% 4%',
      card: '0 0% 100%',
      cardForeground: '240 10% 4%',
      muted: '240 5% 96%',
      mutedForeground: '240 4% 46%',
      border: '240 6% 90%',
    },
    gradients: {
      header: 'from-purple-50 via-white to-purple-100/20',
      footer: 'from-purple-50/50 to-purple-100/30',
      card: 'from-purple-50/30 to-transparent',
    },
  },
  ocean: {
    name: 'ocean',
    label: 'Ocean Breeze',
    icon: '🌊',
    colors: {
      primary: '199 89% 48%', // Blue #0EA5E9
      primaryForeground: '0 0% 100%',
      secondary: '210 40% 96%',
      accent: '175 84% 32%', // Teal #0891B2
      background: '210 100% 99%',
      foreground: '222 47% 11%',
      card: '0 0% 100%',
      cardForeground: '222 47% 11%',
      muted: '210 40% 96%',
      mutedForeground: '215 16% 47%',
      border: '214 32% 91%',
    },
    gradients: {
      header: 'from-sky-50 via-cyan-50/50 to-blue-100/20',
      footer: 'from-cyan-50/50 to-blue-100/30',
      card: 'from-sky-50/40 to-transparent',
    },
  },
  forest: {
    name: 'forest',
    label: 'Forest Calm',
    icon: '🌲',
    colors: {
      primary: '142 76% 36%', // Emerald #10B981
      primaryForeground: '0 0% 100%',
      secondary: '138 76% 97%',
      accent: '158 64% 52%', // Mint #5EEAD4
      background: '140 60% 99%',
      foreground: '140 10% 10%',
      card: '0 0% 100%',
      cardForeground: '140 10% 10%',
      muted: '138 76% 97%',
      mutedForeground: '140 10% 45%',
      border: '140 20% 88%',
    },
    gradients: {
      header: 'from-emerald-50 via-green-50/50 to-teal-100/20',
      footer: 'from-green-50/50 to-emerald-100/30',
      card: 'from-emerald-50/40 to-transparent',
    },
  },
  sunset: {
    name: 'sunset',
    label: 'Sunset Glow',
    icon: '🌅',
    colors: {
      primary: '25 95% 53%', // Orange #FB923C
      primaryForeground: '0 0% 100%',
      secondary: '24 100% 97%',
      accent: '333 71% 51%', // Rose #E11D48
      background: '30 100% 99%',
      foreground: '20 14% 9%',
      card: '0 0% 100%',
      cardForeground: '20 14% 9%',
      muted: '24 100% 97%',
      mutedForeground: '20 6% 45%',
      border: '20 13% 90%',
    },
    gradients: {
      header: 'from-orange-50 via-amber-50/50 to-pink-100/20',
      footer: 'from-amber-50/50 to-rose-100/30',
      card: 'from-orange-50/40 to-transparent',
    },
  },
  midnight: {
    name: 'midnight',
    label: 'Midnight Sky',
    icon: '🌙',
    colors: {
      primary: '221 83% 53%', // Indigo #4F46E5
      primaryForeground: '0 0% 100%',
      secondary: '220 14% 96%',
      accent: '262 52% 47%', // Purple #8B5CF6
      background: '222 47% 11%', // Dark
      foreground: '210 40% 98%',
      card: '220 13% 18%',
      cardForeground: '210 40% 98%',
      muted: '220 9% 25%',
      mutedForeground: '215 20% 65%',
      border: '220 13% 25%',
    },
    gradients: {
      header: 'from-slate-900 via-blue-900/50 to-indigo-900/30',
      footer: 'from-slate-900/50 to-indigo-900/40',
      card: 'from-slate-800/40 to-transparent',
    },
  },
  rose: {
    name: 'rose',
    label: 'Rose Garden',
    icon: '🌹',
    colors: {
      primary: '330 81% 60%', // Rose #EC4899
      primaryForeground: '0 0% 100%',
      secondary: '322 100% 98%',
      accent: '340 82% 52%', // Pink #F43F5E
      background: '340 100% 99%',
      foreground: '340 10% 10%',
      card: '0 0% 100%',
      cardForeground: '340 10% 10%',
      muted: '322 100% 98%',
      mutedForeground: '340 10% 45%',
      border: '330 20% 92%',
    },
    gradients: {
      header: 'from-pink-50 via-rose-50/50 to-fuchsia-100/20',
      footer: 'from-rose-50/50 to-pink-100/30',
      card: 'from-rose-50/40 to-transparent',
    },
  },
};

export function getTheme(name: ThemeName): Theme {
  return themes[name];
}
