import NetInfo from '@react-native-community/netinfo';

export class ConnectivityService {
  private static isOnline = true;
  private static listeners: ((isOnline: boolean) => void)[] = [];

  static init() {
    // Monitor network connectivity
    NetInfo.addEventListener((state) => {
      const wasOnline = this.isOnline;
      this.isOnline = state.isConnected ?? false;

      console.log(`🌐 Network status: ${this.isOnline ? 'Online' : 'Offline'}`);

      // No Firebase network toggling; backend client uses fetch which handles connectivity.

      // Notify listeners
      this.listeners.forEach((listener) => listener(this.isOnline));
    });
  }

  static getConnectionStatus(): boolean {
    return this.isOnline;
  }

  static addListener(callback: (isOnline: boolean) => void) {
    this.listeners.push(callback);

    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter((listener) => listener !== callback);
    };
  }

  static async checkConnection(): Promise<boolean> {
    const state = await NetInfo.fetch();
    this.isOnline = state.isConnected ?? false;
    return this.isOnline;
  }
}

// Initialize connectivity monitoring
ConnectivityService.init();
