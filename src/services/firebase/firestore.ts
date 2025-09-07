import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp
} from 'firebase/firestore';
import { db } from './config';
import { FocusSession } from '../../stores/sessionStore';

export class FirestoreService {
  // Sessions
  static async createSession(session: Omit<FocusSession, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'sessions'), {
      ...session,
      startTime: Timestamp.fromDate(session.startTime),
      endTime: session.endTime ? Timestamp.fromDate(session.endTime) : null,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  }

  static async updateSession(sessionId: string, data: Partial<FocusSession>): Promise<void> {
    const sessionRef = doc(db, 'sessions', sessionId);
    const updateData = { ...data };

    if (data.startTime) {
      updateData.startTime = Timestamp.fromDate(data.startTime);
    }
    if (data.endTime) {
      updateData.endTime = Timestamp.fromDate(data.endTime);
    }

    await updateDoc(sessionRef, updateData);
  }

  static async getUserSessions(userId: string, limitCount: number = 50): Promise<FocusSession[]> {
    const q = query(
      collection(db, 'sessions'),
      where('userId', '==', userId),
      orderBy('startTime', 'desc'),
      limit(limitCount)
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        startTime: data.startTime.toDate(),
        endTime: data.endTime ? data.endTime.toDate() : undefined,
      } as FocusSession;
    });
  }

  static async getTodaySessions(userId: string): Promise<FocusSession[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const q = query(
      collection(db, 'sessions'),
      where('userId', '==', userId),
      where('startTime', '>=', Timestamp.fromDate(today)),
      where('startTime', '<', Timestamp.fromDate(tomorrow)),
      orderBy('startTime', 'desc')
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        startTime: data.startTime.toDate(),
        endTime: data.endTime ? data.endTime.toDate() : undefined,
      } as FocusSession;
    });
  }

  static async getWeekSessions(userId: string): Promise<FocusSession[]> {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    weekAgo.setHours(0, 0, 0, 0);

    const q = query(
      collection(db, 'sessions'),
      where('userId', '==', userId),
      where('startTime', '>=', Timestamp.fromDate(weekAgo)),
      orderBy('startTime', 'desc')
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        startTime: data.startTime.toDate(),
        endTime: data.endTime ? data.endTime.toDate() : undefined,
      } as FocusSession;
    });
  }
}
