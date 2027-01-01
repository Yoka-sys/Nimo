import {initializeApp} from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  reauthenticateWithPopup,
  signInWithPopup,
} from 'firebase/auth';
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

function createFirestoreDb() {
  try {
    return initializeFirestore(
      app,
      {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      firebaseConfig.firestoreDatabaseId,
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

export const db = createFirestoreDb();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({prompt: 'select_account'});

const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.readonly';

// Dedicated least-privilege provider used ONLY by the Admin Google Drive Textbook Importer.
// Token is cached strictly in memory (never localStorage / sessionStorage).
const driveProvider = new GoogleAuthProvider();
driveProvider.addScope(DRIVE_SCOPE);
driveProvider.setCustomParameters({prompt: 'select_account consent'});

let cachedDriveToken: string | null = null;
let cachedDriveTokenExpiresAt = 0;

interface GisTokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
}

interface GisTokenClient {
  requestAccessToken: (overrideConfig?: {prompt?: string; hint?: string}) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            hint?: string;
            callback: (resp: GisTokenResponse) => void;
            error_callback?: (err: {type?: string; message?: string}) => void;
          }) => GisTokenClient;
        };
      };
    };
  }
}

let gisLoadPromise: Promise<void> | null = null;

export function preloadGoogleDriveClient(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  if (gisLoadPromise) return gisLoadPromise;

  gisLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]',
    );
    if (existing) {
      if (window.google?.accounts?.oauth2) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), {once: true});
      existing.addEventListener(
        'error',
        () => reject(new Error('Could not load Google Sign-In script.')),
        {once: true},
      );
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      gisLoadPromise = null;
      reject(new Error('Could not load Google Sign-In script.'));
    };
    document.head.appendChild(script);
  });

  return gisLoadPromise;
}

async function connectViaGis(): Promise<string> {
  const clientId = (firebaseConfig as {oAuthClientId?: string}).oAuthClientId?.trim();
  if (!clientId) {
    throw new Error('NO_GIS_CLIENT_ID');
  }
  await preloadGoogleDriveClient();
  const oauth2 = window.google?.accounts?.oauth2;
  if (!oauth2) {
    throw new Error('GIS_UNAVAILABLE');
  }

  return new Promise<string>((resolve, reject) => {
    let settled = false;
    const client = oauth2.initTokenClient({
      client_id: clientId,
      scope: DRIVE_SCOPE,
      hint: auth.currentUser?.email ?? undefined,
      callback: (resp) => {
        if (settled) return;
        settled = true;
        if (resp.error || !resp.access_token) {
          reject(
            new Error(
              resp.error_description || resp.error || 'Google Drive authorization did not return an access token.',
            ),
          );
          return;
        }
        const ttlMs = Math.max(300, Number(resp.expires_in || 3000) - 120) * 1000;
        cachedDriveToken = resp.access_token;
        cachedDriveTokenExpiresAt = Date.now() + ttlMs;
        resolve(resp.access_token);
      },
      error_callback: (err) => {
        if (settled) return;
        settled = true;
        const type = err?.type || 'popup_error';
        if (type === 'popup_closed') {
          reject(new Error('POPUP_CANCELLED: Google Drive sign-in popup was closed before completing.'));
          return;
        }
        if (type === 'popup_failed_to_open') {
          reject(new Error('POPUP_BLOCKED: Your browser blocked the Google Drive sign-in popup. Please allow popups for this site.'));
          return;
        }
        reject(new Error(err?.message || `Google Drive popup error (${type}).`));
      },
    });
    client.requestAccessToken({prompt: 'consent', hint: auth.currentUser?.email ?? undefined});
  });
}

async function connectViaFirebasePopup(): Promise<string> {
  const result = auth.currentUser
    ? await reauthenticateWithPopup(auth.currentUser, driveProvider).catch(async (err: unknown) => {
        const code = (err as {code?: string})?.code || '';
        if (code === 'auth/user-mismatch') {
          return signInWithPopup(auth, driveProvider);
        }
        throw err;
      })
    : await signInWithPopup(auth, driveProvider);

  const credential = GoogleAuthProvider.credentialFromResult(result);
  const token = credential?.accessToken;
  if (!token) {
    throw new Error('Could not obtain a Google Drive access token from Firebase Auth.');
  }
  cachedDriveToken = token;
  cachedDriveTokenExpiresAt = Date.now() + 50 * 60 * 1000;
  return token;
}

function formatDriveConnectError(err: unknown): Error {
  const code = (err as {code?: string})?.code || '';
  const msg = err instanceof Error ? err.message : String(err);
  if (
    msg.startsWith('POPUP_CANCELLED') ||
    code === 'auth/popup-closed-by-user' ||
    code === 'auth/cancelled-popup-request'
  ) {
    return new Error('Google Drive connection was cancelled before finishing.');
  }
  if (msg.startsWith('POPUP_BLOCKED') || code === 'auth/popup-blocked') {
    return new Error('Browser blocked the Google Drive popup. Allow popups for this preview tab and click Connect Google Drive again.');
  }
  if (code === 'auth/unauthorized-domain') {
    return new Error('This preview domain is not authorized for Firebase popup auth. Please try again or use a local PDF upload.');
  }
  if (msg.includes('access_denied')) {
    return new Error('Google Drive read access was denied. Grant Drive read-only permission to browse textbook PDFs.');
  }
  return new Error(msg || 'Could not connect Google Drive. Please try again.');
}

export async function connectGoogleDrive(): Promise<string> {
  const hasGisClient = Boolean((firebaseConfig as {oAuthClientId?: string}).oAuthClientId?.trim());

  if (hasGisClient) {
    try {
      return await connectViaGis();
    } catch (gisErr) {
      const gisMsg = gisErr instanceof Error ? gisErr.message : String(gisErr);
      if (
        gisMsg.startsWith('POPUP_CANCELLED') ||
        gisMsg.startsWith('POPUP_BLOCKED') ||
        gisMsg.includes('access_denied')
      ) {
        throw formatDriveConnectError(gisErr);
      }
      // Fall back to Firebase Auth popup if GIS had a non-user-cancel error
      try {
        return await connectViaFirebasePopup();
      } catch (fbErr) {
        throw formatDriveConnectError(fbErr);
      }
    }
  }

  try {
    return await connectViaFirebasePopup();
  } catch (fbErr) {
    throw formatDriveConnectError(fbErr);
  }
}

export function getDriveAccessToken(): string | null {
  if (!cachedDriveToken || Date.now() > cachedDriveTokenExpiresAt) {
    cachedDriveToken = null;
    return null;
  }
  return cachedDriveToken;
}

export function clearDriveAccessToken(): void {
  cachedDriveToken = null;
  cachedDriveTokenExpiresAt = 0;
}

export const ADMIN_EMAIL = 'leviarchman05@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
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
