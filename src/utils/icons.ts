import type { IconName } from '../components/atoms/Icon/Icon';

// Icônes couramment utilisées dans l'app
export const AppIcons = {
  // Navigation
  HOME: 'home' as IconName,
  FOCUS: 'focus' as IconName,
  STATS: 'stats' as IconName,
  PROFILE: 'profile' as IconName,
  SETTINGS: 'settings' as IconName,
  BACK: 'arrow-left' as IconName,

  // Actions Focus
  PLAY: 'play' as IconName,
  PAUSE: 'pause' as IconName,
  STOP: 'stop' as IconName,
  TIMER: 'timer' as IconName,
  COFFEE: 'coffee' as IconName,

  // Status
  SUCCESS: 'check-circle' as IconName,
  ERROR: 'x-circle' as IconName,
  WARNING: 'alert-circle' as IconName,
  INFO: 'info' as IconName,

  // UI
  CLOSE: 'close' as IconName,
  CHECK: 'check' as IconName,
  PLUS: 'plus' as IconName,
  MINUS: 'minus' as IconName,

  // Auth
  MAIL: 'mail' as IconName,
  LOCK: 'lock' as IconName,
  EYE: 'eye' as IconName,
  EYE_OFF: 'eye-off' as IconName,
} as const;
