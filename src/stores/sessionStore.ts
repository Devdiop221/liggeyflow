import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { SessionsApi, Session, CreateSessionDto } from '../services/api/sessions';

export interface FocusSession extends Session {}

interface SessionState {
  currentSession: FocusSession | null;
  isRunning: boolean;
  isPaused: boolean;
  timeRemaining: number;
  todaySessions: FocusSession[];
  weekSessions: FocusSession[];
  dailyGoal: number;
  completedToday: number;
  streak: number;
  isLoading: boolean;
  error: string | null;
}

interface SessionActions {
  startSession: (duration: number, type: 'focus' | 'break', category?: string) => Promise<void>;
  pauseSession: () => void;
  resumeSession: () => void;
  completeSession: (notes?: string) => Promise<void>;
  cancelSession: () => Promise<void>;
  updateTimeRemaining: (time: number) => void;
  loadTodaySessions: () => Promise<void>;
  loadWeekSessions: () => Promise<void>;
  setDailyGoal: (goal: number) => void;
  setError: (error: string | null) => void;
}

export const useSessionStore = create<SessionState & SessionActions>()(
  subscribeWithSelector((set, get) => ({
    // State
    currentSession: null,
    isRunning: false,
    isPaused: false,
    timeRemaining: 0,
    todaySessions: [],
    weekSessions: [],
    dailyGoal: 4,
    completedToday: 0,
    streak: 0,
    isLoading: false,
    error: null,

    // Actions
    startSession: async (duration: number, type: 'focus' | 'break', category?: string) => {
      try {
        set({ isLoading: true, error: null });

        const sessionData: CreateSessionDto = {
          type,
          duration: duration * 60, // Convert to seconds
          startTime: new Date().toISOString(),
          category,
        };

        const session = await SessionsApi.createSession(sessionData);

        set({
          currentSession: session,
          isRunning: true,
          isPaused: false,
          timeRemaining: session.duration,
          isLoading: false,
        });
      } catch (error: any) {
        set({
          error: error.message,
          isLoading: false,
        });
      }
    },

    pauseSession: () => set({ isRunning: false, isPaused: true }),

    resumeSession: () => set({ isRunning: true, isPaused: false }),

    completeSession: async (notes?: string) => {
      const { currentSession } = get();
      if (!currentSession) return;

      try {
        set({ isLoading: true });

        const completedSession = await SessionsApi.completeSession(currentSession.id, { notes });

        set(state => ({
          currentSession: null,
          isRunning: false,
          isPaused: false,
          timeRemaining: 0,
          todaySessions: [...state.todaySessions, completedSession],
          completedToday: completedSession.type === 'focus' && completedSession.completed
            ? state.completedToday + 1
            : state.completedToday,
          isLoading: false,
        }));
      } catch (error: any) {
        set({
          error: error.message,
          isLoading: false,
        });
      }
    },

    cancelSession: async () => {
      const { currentSession } = get();
      if (!currentSession) return;

      try {
        set({ isLoading: true });

        const cancelledSession = await SessionsApi.cancelSession(currentSession.id);

        set(state => ({
          currentSession: null,
          isRunning: false,
          isPaused: false,
          timeRemaining: 0,
          todaySessions: [...state.todaySessions, cancelledSession],
          isLoading: false,
        }));
      } catch (error: any) {
        set({
          error: error.message,
          isLoading: false,
        });
      }
    },

    updateTimeRemaining: (time: number) => set({ timeRemaining: Math.max(0, time) }),

    loadTodaySessions: async () => {
      try {
        set({ isLoading: true, error: null });
        const sessions = await SessionsApi.getTodaySessions();

        const focusSessions = sessions.filter(s => s.type === 'focus' && s.completed);

        set({
          todaySessions: sessions,
          completedToday: focusSessions.length,
          isLoading: false,
        });
      } catch (error: any) {
        set({
          error: error.message,
          isLoading: false,
        });
      }
    },

    loadWeekSessions: async () => {
      try {
        const sessions = await SessionsApi.getWeekSessions();
        set({ weekSessions: sessions });
      } catch (error: any) {
        set({ error: error.message });
      }
    },

    setDailyGoal: (dailyGoal: number) => set({ dailyGoal }),
    setError: (error: string | null) => set({ error }),
  }))
);
