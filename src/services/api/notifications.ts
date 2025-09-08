import { apiClient } from './client';
import type { SendNotificationDto, SendToDeviceDto } from './types';

export class NotificationsApi {
  // POST /api/v1/notifications/send
  static async sendToDevice(data: SendToDeviceDto): Promise<string> {
    return apiClient.post<string>('/notifications/send', data);
  }

  // POST /api/v1/notifications/test
  static async sendTestNotification(deviceToken: string): Promise<string> {
    return apiClient.post<string>('/notifications/test', { deviceToken });
  }
}

// Re-export types
export type { SendNotificationDto, SendToDeviceDto } from './types';
