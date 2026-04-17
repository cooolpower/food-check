import { createGlobalTheme } from '@vanilla-extract/css';

export const vars = createGlobalTheme(':root', {
  color: {
    primary: '#065f46',      // Deep Emerald 800
    primaryLight: '#10b981', // Emerald 500
    background: '#f8fafc',  // Slate 50
    text: '#0f172a',        // Slate 900
    textMuted: '#475569',   // Slate 600
    border: '#e2e8f0',      // Slate 200
    error: '#ef4444',       // Red 500
    white: '#ffffff',
  },
  space: {
    none: '0',
    xs: '4px',
    small: '8px',
    medium: '16px',
    large: '24px',
    xl: '32px',
  },
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '12px',
    full: '9999px',
  },
  fontFamily: {
    heading: 'Lexend, system-ui, sans-serif',
    body: '"Source Sans 3", system-ui, sans-serif',
  },
});
