// src/services/api/index.ts (Version simplifiée)

// Export des classes API
export { AuthApi } from './auth';
export { UsersApi } from './users';
export { SessionsApi } from './sessions';
export { AnalyticsApi } from './analytics';
export { NotificationsApi } from './notifications';
export { apiClient } from './client';

// Export de tous les types depuis types.ts
export * from './types';
