import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { useUserStore } from '~/stores/userStore';

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export function useNotifications() {
  const { preferences } = useUserStore();

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('Notification permissions not granted');
    }
  };

  const scheduleSessionEndNotification = async (timeInSeconds: number) => {
    if (!preferences.notifications.sessionReminders) return;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Session terminée ! 🎯',
          body: 'Félicitations ! Il est temps de faire une pause.',
          sound: true,
        },
        trigger: {
          seconds: timeInSeconds,
        },
      });
    } catch (error) {
      console.error('Error scheduling notification:', error);
    }
  };

  const scheduleBreakEndNotification = async (timeInSeconds: number) => {
    if (!preferences.notifications.sessionReminders) return;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Pause terminée ! ⚡',
          body: 'Prêt pour une nouvelle session de focus ?',
          sound: true,
        },
        trigger: {
          seconds: timeInSeconds,
        },
      });
    } catch (error) {
      console.error('Error scheduling break notification:', error);
    }
  };

  const sendGoalAchievedNotification = async () => {
    if (!preferences.notifications.goalAchieved) return;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Objectif atteint ! 🏆',
          body: 'Bravo ! Tu as atteint ton objectif quotidien.',
          sound: true,
        },
        trigger: null, // Send immediately
      });
    } catch (error) {
      console.error('Error sending goal notification:', error);
    }
  };

  const cancelAllNotifications = async () => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error cancelling notifications:', error);
    }
  };

  return {
    scheduleSessionEndNotification,
    scheduleBreakEndNotification,
    sendGoalAchievedNotification,
    cancelAllNotifications,
  };
}
