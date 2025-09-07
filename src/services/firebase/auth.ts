import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db } from './config';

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

    // Create user document in Firestore
    const userProfile: UserProfile = {
      uid: user.uid,
      email: user.email!,
      displayName,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      preferences: {
        focusDuration: 25,
        shortBreakDuration: 5,
        longBreakDuration: 15,
        dailyGoal: 4,
        notifications: {
          sessionReminders: true,
          goalAchieved: true,
          streakMaintenance: true,
        },
        theme: 'system',
        language: 'fr',
      },
      stats: {
        totalFocusTime: 0,
        totalSessions: 0,
        currentStreak: 0,
        longestStreak: 0,
      },
      isOnboardingComplete: false
    };

    await setDoc(doc(db, 'users', user.uid), userProfile);
    return user;
  }

  static async signOut(): Promise<void> {
    await signOut(auth);
  }

  static async resetPassword(email: string): Promise<void> {
    await sendPasswordResetEmail(auth, email);
  }

  static async getUserProfile(uid: string): Promise<UserProfile | null> {
    const docSnap = await getDoc(doc(db, 'users', uid));
    return docSnap.exists() ? docSnap.data() as UserProfile : null;
  }

  static async updateUserProfile(uid: string, data: Partial<UserProfile>): Promise<UserProfile> {
    const userRef = doc(db, 'users', uid);
    const updateData = {
      ...data,
      updatedAt: serverTimestamp()
    };

    await updateDoc(userRef, updateData);

    // Return updated profile
    const updatedProfile = await this.getUserProfile(uid);
    return updatedProfile!;
  }
}
