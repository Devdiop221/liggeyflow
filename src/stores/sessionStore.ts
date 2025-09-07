import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

export interface FocusSession {
  id: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in seconds
  actualDuration?: number;
  type: 'focus' | 'break';
  completed: boolean;
  interrupted: boolean;
  notes?: string;
  category?: string;
}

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
}

interface SessionActions {
  startSession: (duration: number, type: 'focus' | 'break', category?: string) => void;
  pauseSession: () => void;
  resumeSession: () => void;
  completeSession: (notes?: string) => void;
  cancelSession: () => void;
  updateTimeRemaining: (time: number) => void;
  loadTodaySessions: () => Promise<void>;
  loadWeekSessions: () => Promise<void>;
  setDailyGoal: (goal: number) => void;
  addCompletedSession: (session: FocusSession) => void;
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

    // Actions
    startSession: (duration: number, type: 'focus' | 'break', category?: string) => {
      const session: FocusSession = {
        id: `session_${Date.now()}`,
        userId: '', // Will be set from auth store
        startTime: new Date(),
        duration: duration * 60, // Convert minutes to seconds
        type,
        completed: false,
        interrupted: false,
        category
      };

      set({
        currentSession: session,
        isRunning: true,
        isPaused: false,
        timeRemaining: session.duration
      });
    },

    pauseSession: () => set({
      isRunning: false,
      isPaused: true
    }),

    resumeSession: () => set({
      isRunning: true,
      isPaused: false
    }),

    completeSession: (notes?: string) => {
      const { currentSession, timeRemaining, todaySessions } = get();
      if (!currentSession) return;

      const completedSession: FocusSession = {
        ...currentSession,
        endTime: new Date(),
        completed: true,
        actualDuration: currentSession.duration - timeRemaining,
        notes
      };

      const newCompletedToday = currentSession.type === 'focus'
        ? get().completedToday + 1
        : get().completedToday;

      set({
        currentSession: null,
        isRunning: false,
        isPaused: false,
        timeRemaining: 0,
        todaySessions: [...todaySessions, completedSession],
        completedToday: newCompletedToday
      });

      // Sync with backend
      // syncSessionToBackend(completedSession);
    },

    cancelSession: () => {
      const { currentSession } = get();
      if (currentSession) {
        const cancelledSession: FocusSession = {
          ...currentSession,
          endTime: new Date(),
          completed: false,
          interrupted: true
        };

        set({
          currentSession: null,
          isRunning: false,
          isPaused: false,
          timeRemaining: 0,
          todaySessions: [...get().todaySessions, cancelledSession]
        });
      }
    },

    updateTimeRemaining: (time: number) => set({ timeRemaining: Math.max(0, time) }),

    loadTodaySessions: async () => {
      try {
        // Fetch from Firebase/Backend
        // const sessions = await SessionService.getTodaySessions();
        // set({ todaySessions: sessions });

        // Calculate completed today
        const focusSessions = get().todaySessions.filter(s => s.type === 'focus' && s.completed);
        set({ completedToday: focusSessions.length });
      } catch (error) {
        console.error('Error loading today sessions:', error);
      }
    },

    loadWeekSessions: async () => {
      try {
        // const sessions = await SessionService.getWeekSessions();
        // set({ weekSessions: sessions });
      } catch (error) {
        console.error('Error loading week sessions:', error);
      }
    },

    setDailyGoal: (dailyGoal: number) => set({ dailyGoal }),

    addCompletedSession: (session: FocusSession) => {
      set(state => ({
        todaySessions: [...state.todaySessions, session],
        completedToday: session.type === 'focus' ? state.completedToday + 1 : state.completedToday
      }));
    }
  }))
);
