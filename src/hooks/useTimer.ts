
import { useEffect } from 'react';
import { useSessionStore } from '../stores/sessionStore';

export function useTimer() {
  const {
    currentSession,
    isRunning,
    isPaused,
    timeRemaining,
    updateTimeRemaining,
    completeSession
  } = useSessionStore();

  // Main timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        updateTimeRemaining(timeRemaining - 1);
      }, 1000);
    } else if (timeRemaining === 0 && currentSession && !isPaused) {
      completeSession();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeRemaining, currentSession, isPaused]);

  return {
    // State
    currentSession,
    isRunning,
    isPaused,
    timeRemaining,

    // Computed
    progress: currentSession ?
      ((currentSession.duration - timeRemaining) / currentSession.duration) * 100 : 0,
    formattedTime: formatTime(timeRemaining),
    isSessionActive: !!currentSession,
    sessionType: currentSession?.type || null,
  };
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}
