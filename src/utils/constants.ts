export const APP_INFO = {
  name: 'LiggeyFlow',
  version: '1.0.0',
  description: 'Assistant IA pour la Productivité',
} as const;

export const COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  neutral: '#6b7280',
} as const;

export const DURATIONS = {
  FOCUS_DEFAULT: 25,
  SHORT_BREAK: 5,
  LONG_BREAK: 15,
  ANIMATION_FAST: 200,
  ANIMATION_NORMAL: 300,
  ANIMATION_SLOW: 500,
} as const;

export const STORAGE_KEYS = {
  USER_PREFERENCES: '@liggeyflow/user_preferences',
  SESSION_HISTORY: '@liggeyflow/session_history',
  ONBOARDING_COMPLETED: '@liggeyflow/onboarding_completed',
} as const;

export const ROUTES = {
  AUTH: 'Auth',
  MAIN: 'Main',
  SESSION_SETUP: 'SessionSetup',
  SETTINGS: 'Settings',
} as const;

export const TABS = {
  HOME: 'Home',
  FOCUS: 'Focus',
  STATS: 'Stats',
  PROFILE: 'Profile',
} as const;

export const SESSION_CATEGORIES = [
  { id: 'work', label: 'Travail', icon: '💼', color: '#3b82f6' },
  { id: 'study', label: 'Études', icon: '📚', color: '#8b5cf6' },
  { id: 'creative', label: 'Créatif', icon: '🎨', color: '#f59e0b' },
  { id: 'personal', label: 'Personnel', icon: '🏠', color: '#10b981' },
  { id: 'fitness', label: 'Sport', icon: '💪', color: '#ef4444' },
  { id: 'reading', label: 'Lecture', icon: '📖', color: '#06b6d4' },
] as const;

export const ACHIEVEMENTS = {
  FIRST_SESSION: { id: 'first_session', title: 'Premier pas', description: 'Première session complétée' },
  DAILY_GOAL: { id: 'daily_goal', title: 'Objectif quotidien', description: 'Objectif quotidien atteint' },
  WEEK_STREAK: { id: 'week_streak', title: 'Semaine parfaite', description: '7 jours de suite' },
  FOCUS_MASTER: { id: 'focus_master', title: 'Maître du focus', description: '100 sessions complétées' },
} as const;
