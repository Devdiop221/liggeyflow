import { apiClient } from './client';
import type {
  UserProfile,
  UserPreferences,
  UpdateUserDto,
  UpdatePreferencesDto
} from './types';

export class UsersApi {
  // GET /api/v1/users/profile
  static async getProfile(): Promise<UserProfile> {
    return apiClient.get<UserProfile>('/users/profile');
  }

  // PATCH /api/v1/users/profile
  static async updateProfile(data: UpdateUserDto): Promise<UserProfile> {
    return apiClient.patch<UserProfile>('/users/profile', data);
  }

  // GET /api/v1/users/preferences
  static async getPreferences(): Promise<UserPreferences> {
    return apiClient.get<UserPreferences>('/users/preferences');
  }

  // PATCH /api/v1/users/preferences
  static async updatePreferences(data: UpdatePreferencesDto): Promise<UserPreferences> {
    return apiClient.patch<UserPreferences>('/users/preferences', data);
  }

  // DELETE /api/v1/users/account
  static async deleteAccount(): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>('/users/account');
  }
}

// Re-export types
export type {
  UserProfile,
  UserPreferences,
  UpdateUserDto,
  UpdatePreferencesDto
} from './types';
