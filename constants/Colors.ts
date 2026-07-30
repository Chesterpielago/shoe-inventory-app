const tintColorLight = '#2563eb';
const tintColorDark = '#60a5fa';

export default {
  light: {
    text: '#0f172a',
    background: '#f8fafc',
    tint: tintColorLight,
    tabIconDefault: '#94a3b8',
    tabIconSelected: tintColorLight,
    card: '#ffffff',
    border: '#e2e8f0',
    muted: '#64748b',
    danger: '#dc2626',
    success: '#16a34a',
    warning: '#d97706',
  },
  dark: {
    text: '#f1f5f9',
    background: '#0f172a',
    tint: tintColorDark,
    tabIconDefault: '#64748b',
    tabIconSelected: tintColorDark,
    card: '#1e293b',
    border: '#334155',
    muted: '#94a3b8',
    danger: '#f87171',
    success: '#4ade80',
    warning: '#fbbf24',
  },
};

export type AppColorScheme = 'light' | 'dark';