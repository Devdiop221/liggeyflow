import { apiClient } from './client';
import type { AuthUser } from './types';

export class AuthApi {
  // GET /api/v1/auth/me
  static async getCurrentUser(): Promise<AuthUser> {
    return apiClient.get<AuthUser>('/auth/me');
  }

  // GET /api/v1/auth/verify
  static async verifyToken(): Promise<{ message: string; timestamp: string }> {
    return apiClient.get('/auth/verify');
  }
}

// Re-export types
export type { AuthUser } from './types';
