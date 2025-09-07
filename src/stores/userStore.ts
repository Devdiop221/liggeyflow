import { create } from 'zustand';
import { UserProfile } from '../services/firebase/auth';

interface UserPreferences {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  dailyGoal: number;
  notifications: {
    sessionReminders: boolean;
    goalAchieved: boolean;
    streakMaintenance: boolean;
  };
  theme: 'light' | 'dark' | 'system';
  language: 'fr' | 'en';
}

interface UserStats {
  totalFocusTime: number;
  totalSessions: number;
  currentStreak: number;
  longestStreak: number;
  averageSessionLength: number;
  weeklyGoalCompletion: number;
}

interface UserState {
  preferences: UserPreferences;
  stats: UserStats;
  isOnboardingComplete: boolean;
}

interface UserActions {
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  updateStats: (stats: Partial<UserStats>) => void;
  completeOnboarding: () => void;
  resetStats: () => void;
}

const defaultPreferences: UserPreferences = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  dailyGoal: 4,
  notifications: {
    sessionReminders: true,
    goalAchieved: true,
    streakMaintenance: true,
  },
  theme: 'system',
  language: 'fr',
};

const defaultStats: UserStats = {
  totalFocusTime: 0,
  totalSessions: 0,
  currentStreak: 0,
  longestStreak: 0,
  averageSessionLength: 0,
  weeklyGoalCompletion: 0,
};

export const useUserStore = create<UserState & UserActions>((set, get) => ({
  // State
  preferences: defaultPreferences,
  stats: defaultStats,
  isOnboardingComplete: false,

  // Actions
  updatePreferences: (prefs: Partial<UserPreferences>) => {
    set(state => ({
      preferences: { ...state.preferences, ...prefs }
    }));
  },

  updateStats: (stats: Partial<UserStats>) => {
    set(state => ({
      stats: { ...state.stats, ...stats }
    }));
  },

  completeOnboarding: () => {
    set({ isOnboardingComplete: true });
  },

  resetStats: () => {
    set({ stats: defaultStats });
  }
}));
