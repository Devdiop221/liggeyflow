export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export type SessionType = 'focus' | 'break';
export type SessionStatus = 'active' | 'paused' | 'completed' | 'cancelled';

export interface SessionStats {
  totalSessions: number;
  totalFocusTime: number; // in minutes
  averageSessionLength: number; // in minutes
  completionRate: number; // percentage
  currentStreak: number;
  longestStreak: number;
}

export interface WeeklyStats {
  weekStart: Date;
  weekEnd: Date;
  totalSessions: number;
  totalFocusTime: number;
  dailyBreakdown: Array<{
    date: Date;
    sessions: number;
    focusTime: number;
  }>;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  isUnlocked: boolean;
}

export interface NotificationPreferences {
  sessionReminders: boolean;
  goalAchieved: boolean;
  streakMaintenance: boolean;
  dailyRecap: boolean;
  weeklyReport: boolean;
}

export interface AppError {
  code: string;
  message: string;
  details?: any;
}

export type Theme = 'light' | 'dark' | 'system';
export type Language = 'fr' | 'en';

export interface FormError {
  field: string;
  message: string;
}
