import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User
} from 'firebase/auth';
import { auth } from './config';
import { UsersApi } from '../api/users';
import type { UserProfile } from '../api/types';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: any;
  updatedAt: any;
  preferences: {
    focusDuration: number;
    shortBreakDuration: number;
    longBreakDuration: number;
    dailyGoal: number;
    notifications: {
      sessionReminders: boolean;
      goalAchieved: boolean;
      streakMaintenance: boolean;
    };
    theme: 'light' | 'dark' | 'system';
    language: 'fr' | 'en';
  };
  stats: {
    totalFocusTime: number;
    totalSessions: number;
    currentStreak: number;
    longestStreak: number;
  };
  isOnboardingComplete: boolean;
}

export class AuthService {
  static async signIn(email: string, password: string): Promise<User> {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  }

  static async signUp(email: string, password: string, displayName: string): Promise<User> {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update Firebase Auth profile
    await updateProfile(user, { displayName });

    // Optionally create/sync profile in backend
    try { await UsersApi.updateProfile({ displayName }); } catch {}
    return user;
  }

  static async signOut(): Promise<void> {
    await signOut(auth);
  }

  static async resetPassword(email: string): Promise<void> {
    await sendPasswordResetEmail(auth, email);
  }

  static async getUserProfile(): Promise<UserProfile | null> {
    try { return await UsersApi.getProfile(); } catch { return null; }
  }

  static async updateUserProfile(_uid: string, data: Partial<UserProfile>): Promise<UserProfile> {
    return UsersApi.updateProfile(data as any);
  }
}
