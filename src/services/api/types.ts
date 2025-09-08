// Types partagés pour toute l'API

export interface UserProfile {
  id: string;
  firebaseUid: string;
  email: string;
  displayName: string;
  photoUrl?: string;
  createdAt: string;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  id: string;
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  dailyGoal: number;
  notificationsEnabled: boolean;
  theme: string;
  language: string;
}

export interface UpdateUserDto {
  displayName?: string;
  photoUrl?: string;
}

export interface UpdatePreferencesDto {
  focusDuration?: number;
  shortBreakDuration?: number;
  longBreakDuration?: number;
  dailyGoal?: number;
  notificationsEnabled?: boolean;
  theme?: string;
  language?: string;
}

export interface Session {
  id: string;
  type: 'focus' | 'break';
  category?: string;
  duration: number;
  actualDuration?: number;
  startTime: string;
  endTime?: string;
  completed: boolean;
  interrupted: boolean;
  notes?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSessionDto {
  type: 'focus' | 'break';
  category?: string;
  duration: number;
  startTime: string;
  notes?: string;
}

export interface UpdateSessionDto {
  endTime?: string;
  actualDuration?: number;
  completed?: boolean;
  interrupted?: boolean;
  notes?: string;
}

export interface CompleteSessionDto {
  notes?: string;
}

export interface SessionStats {
  totalSessions: number;
  totalFocusTime: number;
  averageSessionLength: number;
}

export interface DailyStats {
  id: string;
  date: string;
  totalFocusTime: number;
  totalSessions: number;
  completedSessions: number;
  goalReached: boolean;
  streakDay: number;
  userId: string;
}

export interface TotalStats {
  totalFocusTime: number;
  totalSessions: number;
  currentStreak: number;
  longestStreak: number;
}

export interface SendNotificationDto {
  title: string;
  body: string;
  data?: Record<string, string>;
}

export interface SendToDeviceDto {
  deviceToken: string;
  notification: SendNotificationDto;
}

export interface AuthUser {
  id: string;
  firebaseUid: string;
  email: string;
  displayName: string;
  photoUrl?: string;
  createdAt: string;
}
