import { apiClient } from './client';
import type { DailyStats, TotalStats } from './types';

export class AnalyticsApi {
  // GET /api/v1/analytics/today
  static async getTodayStats(): Promise<DailyStats | null> {
    return apiClient.get<DailyStats | null>('/analytics/today');
  }

  // GET /api/v1/analytics/daily?date=YYYY-MM-DD
  static async getDailyStats(date: string): Promise<DailyStats | null> {
    return apiClient.get<DailyStats | null>(`/analytics/daily?date=${date}`);
  }

  // GET /api/v1/analytics/weekly?startDate=YYYY-MM-DD
  static async getWeeklyStats(startDate: string): Promise<DailyStats[]> {
    return apiClient.get<DailyStats[]>(`/analytics/weekly?startDate=${startDate}`);
  }

  // GET /api/v1/analytics/streak
  static async getCurrentStreak(): Promise<{ currentStreak: number }> {
    return apiClient.get<{ currentStreak: number }>('/analytics/streak');
  }

  // GET /api/v1/analytics/overview
  static async getOverview(): Promise<TotalStats> {
    return apiClient.get<TotalStats>('/analytics/overview');
  }
}

// Re-export types
export type { DailyStats, TotalStats } from './types';
