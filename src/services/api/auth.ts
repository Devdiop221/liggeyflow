import { apiClient, setAuthToken } from './client';
import type { UserProfile } from './types';

export class AuthApi {
  static async register(data: { email: string; password: string; displayName: string }): Promise<UserProfile> {
    const res = await apiClient.post<{ user: UserProfile; accessToken: string }>('/auth/register', data);
    await setAuthToken(res.accessToken);
    return res.user;
  }

  static async login(data: { email: string; password: string }): Promise<UserProfile> {
    const res = await apiClient.post<{ user: UserProfile; accessToken: string }>('/auth/login', data);
    await setAuthToken(res.accessToken);
    return res.user;
  }

  static async logout(): Promise<void> {
    await setAuthToken(null);
  }
}

// Re-export types
export type { AuthUser } from './types';
