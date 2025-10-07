import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { UsersApi } from '../services/api/users';
import { AuthApi } from '../services/api/auth';
import type { UserProfile } from '../services/api/types';

interface AuthState {
  user: { id: string; email: string; displayName: string } | null;
  userProfile: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

interface AuthActions {
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  setUser: (user: { id: string; email: string; displayName: string } | null) => void;
  setUserProfile: (profile: UserProfile | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState & AuthActions>()(
  subscribeWithSelector((set, get) => ({
    // State
    user: null,
    userProfile: null,
    isLoading: false,
    isAuthenticated: false,
    error: null,

    // Actions
    signIn: async (email: string, password: string) => {
      try {
        console.log('🔐 AuthStore: Starting sign in process...');
        set({ isLoading: true, error: null });

        await AuthApi.login({ email, password });
        console.log('✅ AuthStore: User signed in successfully');

        const profile = await UsersApi.getProfile();
        console.log('✅ AuthStore: User profile loaded');

        set({
          user: { id: profile.id, email: profile.email, displayName: profile.displayName },
          userProfile: profile,
          isAuthenticated: true,
          isLoading: false
        });

        console.log('✅ AuthStore: Sign in process completed');
      } catch (error: any) {
        console.error('❌ AuthStore: Sign in failed:', error);
        set({
          error: error.message || 'Authentication failed',
          isLoading: false
        });
        throw error;
      }
    },

    signUp: async (email: string, password: string, displayName: string) => {
      try {
        set({ isLoading: true, error: null });
        await AuthApi.register({ email, password, displayName });
        const profile = await UsersApi.getProfile();

        set({
          user: { id: profile.id, email: profile.email, displayName: profile.displayName },
          userProfile: profile,
          isAuthenticated: true,
          isLoading: false
        });
      } catch (error: any) {
        set({
          error: error.message,
          isLoading: false
        });
        throw error;
      }
    },

    signOut: async () => {
      try {
        set({ isLoading: true });
        await AuthApi.logout();
        set({
          user: null,
          userProfile: null,
          isAuthenticated: false,
          isLoading: false
        });
      } catch (error: any) {
        set({
          error: error.message,
          isLoading: false
        });
      }
    },

    resetPassword: async (_email: string) => {
      try {
        set({ isLoading: true, error: null });
        // TODO: implement backend password reset endpoint
        set({ isLoading: false });
      } catch (error: any) {
        set({
          error: error.message,
          isLoading: false
        });
        throw error;
      }
    },

    updateProfile: async (data: Partial<UserProfile>) => {
      try {
        const { user, userProfile } = get();
        if (!user || !userProfile) return;

        set({ isLoading: true, error: null });
        const updatedProfile = await UsersApi.updateProfile(data);
        set({
          userProfile: updatedProfile,
          isLoading: false
        });
      } catch (error: any) {
        set({
          error: error.message,
          isLoading: false
        });
        throw error;
      }
    },

    setUser: (user) => set({ user, isAuthenticated: !!user }),

    setUserProfile: (userProfile) => set({ userProfile }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),
    clearError: () => set({ error: null })
  }))
);
