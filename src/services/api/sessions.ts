import { apiClient } from './client';
import type {
  Session,
  CreateSessionDto,
  UpdateSessionDto,
  CompleteSessionDto,
  SessionStats
} from './types';

export class SessionsApi {
  // POST /api/v1/sessions
  static async createSession(data: CreateSessionDto): Promise<Session> {
    return apiClient.post<Session>('/sessions', data);
  }

  // GET /api/v1/sessions
  static async getSessions(limit: number = 50): Promise<Session[]> {
    return apiClient.get<Session[]>(`/sessions?limit=${limit}`);
  }

  // GET /api/v1/sessions/today
  static async getTodaySessions(): Promise<Session[]> {
    return apiClient.get<Session[]>('/sessions/today');
  }

  // GET /api/v1/sessions/week
  static async getWeekSessions(): Promise<Session[]> {
    return apiClient.get<Session[]>('/sessions/week');
  }

  // GET /api/v1/sessions/stats
  static async getSessionStats(): Promise<SessionStats> {
    return apiClient.get<SessionStats>('/sessions/stats');
  }

  // GET /api/v1/sessions/category/:category
  static async getSessionsByCategory(category: string): Promise<Session[]> {
    return apiClient.get<Session[]>(`/sessions/category/${category}`);
  }

  // GET /api/v1/sessions/:id
  static async getSession(id: string): Promise<Session> {
    return apiClient.get<Session>(`/sessions/${id}`);
  }

  // PATCH /api/v1/sessions/:id
  static async updateSession(id: string, data: UpdateSessionDto): Promise<Session> {
    return apiClient.patch<Session>(`/sessions/${id}`, data);
  }

  // POST /api/v1/sessions/:id/complete
  static async completeSession(id: string, data: CompleteSessionDto = {}): Promise<Session> {
    return apiClient.post<Session>(`/sessions/${id}/complete`, data);
  }

  // POST /api/v1/sessions/:id/cancel
  static async cancelSession(id: string): Promise<Session> {
    return apiClient.post<Session>(`/sessions/${id}/cancel`, {});
  }

  // DELETE /api/v1/sessions/:id
  static async deleteSession(id: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/sessions/${id}`);
  }
}

// Re-export types
export type {
  Session,
  CreateSessionDto,
  UpdateSessionDto,
  CompleteSessionDto,
  SessionStats
} from './types';
