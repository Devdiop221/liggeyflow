import { useSessionStore } from '~/stores/sessionStore';
import { useAuthStore } from '~/stores/authStore';
import { useUserStore } from '~/stores/userStore';
import { FirestoreService } from '~/services/firebase';

export function useFocusSession() {
  const { user } = useAuthStore();
  const { preferences } = useUserStore();
  const {
    currentSession,
    isRunning,
    isPaused,
    timeRemaining,
    todaySessions, // Cette propriété existe dans sessionStore
    weekSessions,
    dailyGoal,
    completedToday,
    startSession,
    pauseSession,
    resumeSession,
    completeSession,
    cancelSession,
    loadTodaySessions, // Cette méthode existe dans sessionStore
    loadWeekSessions
  } = useSessionStore();

  const startFocusSession = (duration?: number, category?: string) => {
    const sessionDuration = duration || preferences.focusDuration;
    startSession(sessionDuration, 'focus', category);
  };

  const startBreakSession = (isLong = false) => {
    const duration = isLong ? preferences.longBreakDuration : preferences.shortBreakDuration;
    startSession(duration, 'break');
  };

  const completeCurrentSession = async (notes?: string) => {
    if (currentSession && user) {
      try {
        // Update local state
        completeSession(notes);

        // Sync to Firebase
        const sessionData = {
          ...currentSession,
          userId: user.uid,
          endTime: new Date(),
          completed: true,
          notes
        };

        await FirestoreService.createSession(sessionData);
      } catch (error) {
        console.error('Error saving session:', error);
      }
    }
  };

  const loadUserSessions = async () => {
    if (user) {
      try {
        await loadTodaySessions();
        await loadWeekSessions();
      } catch (error) {
        console.error('Error loading sessions:', error);
      }
    }
  };

  return {
    // State
    currentSession,
    isRunning,
    isPaused,
    timeRemaining,
    todaySessions, // ✅ Maintenant disponible
    weekSessions,
    dailyGoal,
    completedToday,

    // Actions
    startFocusSession, // ✅ Maintenant disponible
    startBreakSession, // ✅ Maintenant disponible
    pauseSession,
    resumeSession,
    completeSession: completeCurrentSession,
    cancelSession,
    loadUserSessions, // ✅ Maintenant disponible

    // Computed
    progress: currentSession ?
      ((currentSession.duration - timeRemaining) / currentSession.duration) * 100 : 0,
    formattedTime: formatTime(timeRemaining),
    isGoalReached: completedToday >= dailyGoal,
    remainingSessions: Math.max(0, dailyGoal - completedToday),
    isSessionActive: !!currentSession,
    canStartSession: !currentSession, // ✅ Maintenant disponible
    sessionType: currentSession?.type || null,
  };
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}
