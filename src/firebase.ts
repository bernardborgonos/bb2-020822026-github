import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  onAuthStateChanged, 
  User 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  deleteDoc, 
  doc, 
  setDoc, 
  orderBy, 
  Firestore,
  Unsubscribe 
} from 'firebase/firestore';
import firebaseConfigData from '../firebase-applet-config.json';
import { WaterLog, UserSettings } from './types';

// Initialize Firebase
let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfigData);
} else {
  app = getApp();
}

export const auth = getAuth(app);

// Custom firestore instance with databaseId if specified
export const db: Firestore = getFirestore(app, firebaseConfigData.firestoreDatabaseId || undefined);

// Anonymous Auth helper
export function initAuth(onUser: (user: User | null) => void) {
  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      try {
        const cred = await signInAnonymously(auth);
        onUser(cred.user);
      } catch (err) {
        console.warn('Firebase anonymous auth fallback:', err);
        // Fallback user object representation if auth fails
        onUser({
          uid: 'local-guest-user',
          isAnonymous: true,
        } as User);
      }
    } else {
      onUser(user);
    }
  });
}

// LocalStorage helpers for resilient offline/fallback experience
const LOCAL_LOGS_KEY = 'github_test_water_logs';
const LOCAL_SETTINGS_KEY = 'github_test_user_settings';

function getLocalLogs(uid: string): WaterLog[] {
  try {
    const raw = localStorage.getItem(`${LOCAL_LOGS_KEY}_${uid}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalLogs(uid: string, logs: WaterLog[]) {
  try {
    localStorage.setItem(`${LOCAL_LOGS_KEY}_${uid}`, JSON.stringify(logs));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
}

export function subscribeToWaterLogs(uid: string, onUpdate: (logs: WaterLog[]) => void): Unsubscribe {
  // Sync local cache first for instant feedback
  const cached = getLocalLogs(uid);
  if (cached.length > 0) {
    onUpdate(cached);
  }

  try {
    const logsRef = collection(db, 'water_logs');
    const q = query(logsRef, where('uid', '==', uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const logs: WaterLog[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          logs.push({
            id: docSnap.id,
            uid: data.uid,
            amountMl: data.amountMl,
            type: data.type || 'water',
            dateStr: data.dateStr,
            timestamp: data.timestamp,
            note: data.note || '',
          });
        });
        // Sort newest first
        logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        saveLocalLogs(uid, logs);
        onUpdate(logs);
      },
      (error) => {
        console.warn('Firestore snapshot listener error, using local fallback:', error);
        onUpdate(getLocalLogs(uid));
      }
    );

    return unsubscribe;
  } catch (err) {
    console.warn('Firestore subscription failed, falling back to local state:', err);
    onUpdate(getLocalLogs(uid));
    return () => {};
  }
}

export async function addWaterLog(uid: string, log: Omit<WaterLog, 'id' | 'uid'>): Promise<string> {
  const newLogObj: WaterLog = {
    ...log,
    id: `local_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    uid,
  };

  // Always update local cache instantly
  const currentLogs = getLocalLogs(uid);
  const updatedLogs = [newLogObj, ...currentLogs];
  saveLocalLogs(uid, updatedLogs);

  try {
    const docRef = await addDoc(collection(db, 'water_logs'), {
      uid,
      amountMl: log.amountMl,
      type: log.type,
      dateStr: log.dateStr,
      timestamp: log.timestamp,
      note: log.note || '',
    });
    return docRef.id;
  } catch (err) {
    console.warn('Firestore write warning (using offline/local mode):', err);
    return newLogObj.id;
  }
}

export async function removeWaterLog(uid: string, logId: string): Promise<void> {
  // Update local cache instantly
  const currentLogs = getLocalLogs(uid);
  const updatedLogs = currentLogs.filter((l) => l.id !== logId);
  saveLocalLogs(uid, updatedLogs);

  if (!logId.startsWith('local_')) {
    try {
      await deleteDoc(doc(db, 'water_logs', logId));
    } catch (err) {
      console.warn('Firestore delete warning:', err);
    }
  }
}

export async function saveUserSettings(settings: UserSettings): Promise<void> {
  try {
    localStorage.setItem(`${LOCAL_SETTINGS_KEY}_${settings.uid}`, JSON.stringify(settings));
  } catch (e) {
    console.error('Local storage settings error:', e);
  }

  try {
    await setDoc(doc(db, 'user_settings', settings.uid), {
      uid: settings.uid,
      dailyGoalMl: settings.dailyGoalMl,
      unit: settings.unit,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.warn('Firestore settings write warning:', err);
  }
}

export function loadLocalUserSettings(uid: string): UserSettings {
  try {
    const raw = localStorage.getItem(`${LOCAL_SETTINGS_KEY}_${uid}`);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    uid,
    dailyGoalMl: 2000,
    unit: 'ml',
  };
}
