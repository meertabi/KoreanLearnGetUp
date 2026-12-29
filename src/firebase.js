import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  browserLocalPersistence,
  setPersistence,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  updateDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
// Explicit database ID is mandatory for AI Studio Enterprise Firestore instances.
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

// Keep learners signed in persistently across page reloads and browser restarts.
export const persistenceReady = setPersistence(auth, browserLocalPersistence).catch((err) => {
  console.warn('Auth persistence setup failed:', err);
});

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

export function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules.
export const USERNAME_REGEX = /^[a-z0-9_]{3,24}$/;
export const DISPLAY_NAME_REGEX = /^[a-zA-Z0-9_.\- ]+$/;
export const DATE_KEY_REGEX = /^(|[0-9]{4}-[0-9]{2}-[0-9]{2})$/;
export const VALID_THEMES = ['light', 'night', 'oled'];
export const VALID_GOALS = [30, 45, 60];
export const MAX_COMPLETED = 50;
export const MAX_KNOWN_CARDS = 300;
export const MAX_WEEK_CHECKS = 120;
export const MAX_DAY_CHECKS = 100;

const SYNTHETIC_DOMAIN = 'koreanlearn.app';

export function normalizeUsername(raw) {
  return String(raw || '').trim().toLowerCase();
}

export function validateUsernameInput(raw) {
  const normalized = normalizeUsername(raw);
  if (!normalized) return { ok: false, normalized: '', error: 'Username likhein.' };
  if (normalized.length < 3 || normalized.length > 24) {
    return { ok: false, normalized, error: 'Username 3 se 24 characters ka hona chahiye.' };
  }
  if (!USERNAME_REGEX.test(normalized)) {
    return {
      ok: false,
      normalized,
      error: 'Sirf lowercase letters (a-z), numbers (0-9) aur underscore (_) use karein.',
    };
  }
  return { ok: true, normalized, error: '' };
}

export function usernameToEmail(raw) {
  const check = validateUsernameInput(raw);
  if (!check.ok) throw new Error(check.error);
  return {
    normalized: check.normalized,
    email: `${check.normalized}@${SYNTHETIC_DOMAIN}`,
  };
}

export function sanitizeDisplayUsername(raw) {
  const cleaned = String(raw || '')
    .replace(/[^a-zA-Z0-9_.\- ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 32);
  if (cleaned.length >= 2 && DISPLAY_NAME_REGEX.test(cleaned)) {
    return cleaned;
  }
  return 'Learner';
}

export function sanitizeSettings(raw) {
  const dailyGoal = VALID_GOALS.includes(Number(raw?.dailyGoal)) ? Number(raw.dailyGoal) : 45;
  return {
    dailyGoal,
    showRomanization: typeof raw?.showRomanization === 'boolean' ? raw.showRomanization : true,
    showUrdu: typeof raw?.showUrdu === 'boolean' ? raw.showUrdu : true,
  };
}

export function sanitizeTheme(raw) {
  return VALID_THEMES.includes(raw) ? raw : 'light';
}

export function sanitizeProgress(raw) {
  const completed = Array.isArray(raw?.completed)
    ? [...new Set(raw.completed.filter((item) => typeof item === 'string' && item.length > 0 && item.length <= 64))].slice(0, MAX_COMPLETED)
    : [];

  const knownCards = Array.isArray(raw?.knownCards)
    ? [...new Set(raw.knownCards.filter((item) => typeof item === 'string' && item.length > 0 && item.length <= 64))].slice(0, MAX_KNOWN_CARDS)
    : [];

  const weekChecks = {};
  if (raw?.weekChecks && typeof raw.weekChecks === 'object' && !Array.isArray(raw.weekChecks)) {
    const entries = Object.entries(raw.weekChecks);
    for (const [key, value] of entries) {
      if (Object.keys(weekChecks).length >= MAX_WEEK_CHECKS) break;
      if (typeof key === 'string' && key.length > 0 && key.length <= 32 && Boolean(value)) {
        weekChecks[key] = true;
      }
    }
  }

  const dayChecks = {};
  if (raw?.dayChecks && typeof raw.dayChecks === 'object' && !Array.isArray(raw.dayChecks)) {
    const entries = Object.entries(raw.dayChecks);
    for (const [key, value] of entries) {
      if (Object.keys(dayChecks).length >= MAX_DAY_CHECKS) break;
      if (typeof key === 'string' && key.length > 0 && key.length <= 16 && Boolean(value)) {
        dayChecks[key] = true;
      }
    }
  }

  const rawMinutes = Number(raw?.minutes);
  const minutes = Number.isFinite(rawMinutes) ? Math.min(1000000, Math.max(0, Math.round(rawMinutes))) : 0;

  const rawStreak = Number(raw?.streak);
  const streak = Number.isFinite(rawStreak) ? Math.min(36500, Math.max(1, Math.round(rawStreak))) : 1;

  const rawBest = Number(raw?.quizBest);
  const quizBest = Number.isFinite(rawBest) ? Math.min(100, Math.max(0, Math.round(rawBest))) : 0;

  const rawLast = typeof raw?.lastStudy === 'string' ? raw.lastStudy.trim().slice(0, 10) : '';
  const lastStudy = DATE_KEY_REGEX.test(rawLast) ? rawLast : '';

  return { completed, minutes, streak, lastStudy, weekChecks, dayChecks, quizBest, knownCards };
}

export function progressToUi(data) {
  const safe = sanitizeProgress(data);
  return {
    ...safe,
    lastStudy: safe.lastStudy || null,
  };
}

export function mergeProgress(localRaw, remoteRaw) {
  const local = sanitizeProgress(localRaw);
  const remote = sanitizeProgress(remoteRaw);
  const completed = [...new Set([...remote.completed, ...local.completed])].slice(0, MAX_COMPLETED);
  const knownCards = [...new Set([...remote.knownCards, ...local.knownCards])].slice(0, MAX_KNOWN_CARDS);
  const weekChecks = { ...remote.weekChecks };
  for (const [key, val] of Object.entries(local.weekChecks)) {
    if (Object.keys(weekChecks).length >= MAX_WEEK_CHECKS) break;
    if (val) weekChecks[key] = true;
  }
  const dayChecks = { ...remote.dayChecks };
  for (const [key, val] of Object.entries(local.dayChecks)) {
    if (Object.keys(dayChecks).length >= MAX_DAY_CHECKS) break;
    if (val) dayChecks[key] = true;
  }
  const lastStudy =
    local.lastStudy && remote.lastStudy
      ? local.lastStudy > remote.lastStudy
        ? local.lastStudy
        : remote.lastStudy
      : remote.lastStudy || local.lastStudy;

  return {
    completed,
    minutes: Math.max(remote.minutes, local.minutes),
    streak: Math.max(remote.streak, local.streak),
    lastStudy,
    weekChecks,
    dayChecks,
    quizBest: Math.max(remote.quizBest, local.quizBest),
    knownCards,
  };
}

export function progressFingerprint(raw) {
  const safe = sanitizeProgress(raw);
  const sortedChecks = Object.keys(safe.weekChecks).sort().reduce((acc, k) => {
    acc[k] = safe.weekChecks[k];
    return acc;
  }, {});
  const sortedDayChecks = Object.keys(safe.dayChecks).sort().reduce((acc, k) => {
    acc[k] = safe.dayChecks[k];
    return acc;
  }, {});
  return JSON.stringify({
    ...safe,
    completed: [...safe.completed].sort(),
    knownCards: [...safe.knownCards].sort(),
    weekChecks: sortedChecks,
    dayChecks: sortedDayChecks,
  });
}

export function friendlyAuthError(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/operation-not-allowed':
      return 'Username/Password login abhi Firebase Console mein enable nahi hai. Firebase Console → Authentication → Sign-in method → Email/Password enable karein, ya Google se sign in karein.';
    case 'auth/email-already-in-use':
      return 'Yeh username pehle se registered hai. Login tab try karein ya doosra username chunein.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Username ya password galat hai. Dobara check karein.';
    case 'auth/weak-password':
      return 'Password kam az kam 6 characters ka hona chahiye.';
    case 'auth/invalid-email':
      return 'Username format sahi nahi hai. Letters, numbers aur underscore use karein.';
    case 'auth/too-many-requests':
      return 'Bahut zyada attempts hue hain. Thodi der baad try karein.';
    case 'auth/network-request-failed':
      return 'Internet connection check karein aur dobara try karein.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in cancel ho gaya.';
    case 'auth/popup-blocked':
      return 'Browser ne popup block kar diya. Popup allow karke dobara try karein.';
    default:
      return error instanceof Error ? error.message : 'Sign in failed. Dobara try karein.';
  }
}

let pendingRegistrationPromise = null;

export async function awaitPendingRegistration() {
  if (pendingRegistrationPromise) {
    try {
      await pendingRegistrationPromise;
    } catch {
      // Errors are surfaced to the registration form caller.
    }
  }
}

export async function registerWithUsername(rawUsername, password, initialPrefs, localProgress) {
  await persistenceReady;
  const { normalized, email } = usernameToEmail(rawUsername);
  if (typeof password !== 'string' || password.length < 6) {
    throw new Error('Password kam az kam 6 characters ka hona chahiye.');
  }

  let resolvePending;
  pendingRegistrationPromise = new Promise((resolve) => {
    resolvePending = resolve;
  });

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const displayName = sanitizeDisplayUsername(normalized);
    try {
      await updateProfile(cred.user, { displayName });
    } catch (err) {
      console.warn('Could not update Auth displayName:', err);
    }

    const safePrefs = sanitizeSettings(initialPrefs);
    const safeTheme = sanitizeTheme(initialPrefs?.theme);
    const safeProgress = sanitizeProgress(localProgress);

    const profileRef = doc(db, 'users', cred.user.uid);
    const progressRef = doc(db, 'users', cred.user.uid, 'progress', 'state');

    const profilePayload = {
      userId: cred.user.uid,
      username: displayName,
      normalizedUsername: normalized,
      theme: safeTheme,
      dailyGoal: safePrefs.dailyGoal,
      showRomanization: safePrefs.showRomanization,
      showUrdu: safePrefs.showUrdu,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const progressPayload = {
      userId: cred.user.uid,
      ...safeProgress,
      updatedAt: serverTimestamp(),
    };

    try {
      const batch = writeBatch(db);
      batch.set(profileRef, profilePayload);
      batch.set(progressRef, progressPayload);
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${cred.user.uid}`);
    }

    return {
      user: cred.user,
      profile: { ...profilePayload, username: displayName },
      progress: progressToUi(safeProgress),
    };
  } finally {
    resolvePending?.();
    pendingRegistrationPromise = null;
  }
}

export async function loginWithUsername(rawUsername, password) {
  await persistenceReady;
  const { email } = usernameToEmail(rawUsername);
  if (typeof password !== 'string' || password.length === 0) {
    throw new Error('Password likhein.');
  }
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function loginWithGoogle() {
  await persistenceReady;
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export async function ensureUserDocuments(user, initialPrefs, localProgress) {
  const uid = user.uid;
  const profilePath = `users/${uid}`;
  const progressPath = `users/${uid}/progress/state`;
  const profileRef = doc(db, 'users', uid);
  const progressRef = doc(db, 'users', uid, 'progress', 'state');

  let profileSnap;
  let progressSnap;
  try {
    [profileSnap, progressSnap] = await Promise.all([getDoc(profileRef), getDoc(progressRef)]);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, profilePath);
  }

  const emailPrefix = user.email && user.email.endsWith(`@${SYNTHETIC_DOMAIN}`)
    ? user.email.slice(0, -(SYNTHETIC_DOMAIN.length + 1))
    : '';
  const safeNorm = USERNAME_REGEX.test(emailPrefix) ? emailPrefix : '';
  const fallbackName = sanitizeDisplayUsername(
    safeNorm || user.displayName || (user.email ? user.email.split('@')[0] : 'Learner'),
  );

  if (!profileSnap.exists() || !progressSnap.exists()) {
    const safePrefs = sanitizeSettings(initialPrefs);
    const safeTheme = sanitizeTheme(initialPrefs?.theme);
    const merged = progressSnap.exists()
      ? mergeProgress(localProgress, progressSnap.data())
      : sanitizeProgress(localProgress);

    try {
      const batch = writeBatch(db);
      if (!profileSnap.exists()) {
        batch.set(profileRef, {
          userId: uid,
          username: fallbackName,
          normalizedUsername: safeNorm,
          theme: safeTheme,
          dailyGoal: safePrefs.dailyGoal,
          showRomanization: safePrefs.showRomanization,
          showUrdu: safePrefs.showUrdu,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      if (!progressSnap.exists()) {
        batch.set(progressRef, {
          userId: uid,
          ...merged,
          updatedAt: serverTimestamp(),
        });
      } else if (progressFingerprint(merged) !== progressFingerprint(progressSnap.data())) {
        batch.update(progressRef, {
          ...merged,
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, profilePath);
    }

    return {
      profile: profileSnap.exists()
        ? profileSnap.data()
        : {
            userId: uid,
            username: fallbackName,
            normalizedUsername: safeNorm,
            theme: safeTheme,
            ...safePrefs,
          },
      progress: progressToUi(merged),
      isNewOrMerged: true,
    };
  }

  const profileData = profileSnap.data();
  const remoteProgress = sanitizeProgress(progressSnap.data());
  const localSafe = sanitizeProgress(localProgress);
  const hasLocalWork =
    localSafe.completed.length > 0 ||
    localSafe.knownCards.length > 0 ||
    localSafe.quizBest > 0 ||
    localSafe.minutes > 0 ||
    Object.keys(localSafe.weekChecks).length > 0 ||
    Object.keys(localSafe.dayChecks).length > 0;

  if (hasLocalWork) {
    const merged = mergeProgress(localSafe, remoteProgress);
    if (progressFingerprint(merged) !== progressFingerprint(remoteProgress)) {
      try {
        await updateDoc(progressRef, {
          ...merged,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, progressPath);
      }
    }
    return { profile: profileData, progress: progressToUi(merged), isNewOrMerged: true };
  }

  return { profile: profileData, progress: progressToUi(remoteProgress), isNewOrMerged: false };
}

export async function saveUserProgress(uid, progress) {
  if (!uid) return;
  const path = `users/${uid}/progress/state`;
  const safe = sanitizeProgress(progress);
  try {
    await updateDoc(doc(db, 'users', uid, 'progress', 'state'), {
      ...safe,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveUserProfile(uid, profilePatch) {
  if (!uid) return;
  const path = `users/${uid}`;
  const update = { updatedAt: serverTimestamp() };
  if (typeof profilePatch.username === 'string') {
    update.username = sanitizeDisplayUsername(profilePatch.username);
  }
  if (profilePatch.theme !== undefined) {
    update.theme = sanitizeTheme(profilePatch.theme);
  }
  if (profilePatch.dailyGoal !== undefined) {
    update.dailyGoal = VALID_GOALS.includes(Number(profilePatch.dailyGoal))
      ? Number(profilePatch.dailyGoal)
      : 45;
  }
  if (typeof profilePatch.showRomanization === 'boolean') {
    update.showRomanization = profilePatch.showRomanization;
  }
  if (typeof profilePatch.showUrdu === 'boolean') {
    update.showUrdu = profilePatch.showUrdu;
  }
  try {
    await updateDoc(doc(db, 'users', uid), update);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
