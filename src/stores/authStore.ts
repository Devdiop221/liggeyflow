import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { User } from 'firebase/auth';
import { AuthService, UserProfile } from '../services/firebase/auth';

interface AuthState {
  user: User | null;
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
  setUser: (user: User | null) => void;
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
        set({ isLoading: true, error: null });
        const user = await AuthService.signIn(email, password);
        const profile = await AuthService.getUserProfile(user.uid);

        set({
          user,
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

    signUp: async (email: string, password: string, displayName: string) => {
      try {
        set({ isLoading: true, error: null });
        const user = await AuthService.signUp(email, password, displayName);
        const profile = await AuthService.getUserProfile(user.uid);

        set({
          user,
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
        await AuthService.signOut();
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

    resetPassword: async (email: string) => {
      try {
        set({ isLoading: true, error: null });
        await AuthService.resetPassword(email);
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
        const updatedProfile = await AuthService.updateUserProfile(user.uid, data);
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

    setUser: (user) => set({
      user,
      isAuthenticated: !!user
    }),

    setUserProfile: (userProfile) => set({ userProfile }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),
    clearError: () => set({ error: null })
  }))
);
