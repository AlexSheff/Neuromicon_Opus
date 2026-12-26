import {
  doc,
  getDoc,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import type { Locale } from '../config';
import { db, handleFirestoreError, OperationType } from './firebase';

export interface PublicStats {
  visits: number;
  downloadsEn: number;
  downloadsRu: number;
}

type CounterField = 'visits' | 'downloadsEn' | 'downloadsRu';

const STATS_COLLECTION = 'stats';
const STATS_DOC_ID = 'public';
const STATS_PATH = `${STATS_COLLECTION}/${STATS_DOC_ID}`;
const VISIT_SESSION_KEY = 'neuromicon_visit_counted';
const DOWNLOAD_COOLDOWN_MS = 2000;

const lastDownloadAt: Record<Locale, number> = {
  en: 0,
  ru: 0,
};

let visitIncrementPromise: Promise<PublicStats | null> | null = null;

function normalizeStats(data: Record<string, unknown> | undefined): PublicStats {
  return {
    visits: typeof data?.visits === 'number' && data.visits >= 0 ? Math.floor(data.visits) : 0,
    downloadsEn:
      typeof data?.downloadsEn === 'number' && data.downloadsEn >= 0
        ? Math.floor(data.downloadsEn)
        : 0,
    downloadsRu:
      typeof data?.downloadsRu === 'number' && data.downloadsRu >= 0
        ? Math.floor(data.downloadsRu)
        : 0,
  };
}

function getStatsRef() {
  return doc(db, STATS_COLLECTION, STATS_DOC_ID);
}

export async function fetchPublicStats(): Promise<PublicStats> {
  try {
    const snap = await getDoc(getStatsRef());
    if (!snap.exists()) {
      return { visits: 0, downloadsEn: 0, downloadsRu: 0 };
    }
    return normalizeStats(snap.data());
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, STATS_PATH);
  }
}

async function incrementCounter(field: CounterField): Promise<void> {
  const ref = getStatsRef();
  try {
    await updateDoc(ref, {
      [field]: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code: unknown }).code)
        : '';

    // Bootstrap the single stats document once if it does not exist yet
    if (code === 'not-found') {
      try {
        await setDoc(ref, {
          visits: field === 'visits' ? 1 : 0,
          downloadsEn: field === 'downloadsEn' ? 1 : 0,
          downloadsRu: field === 'downloadsRu' ? 1 : 0,
          updatedAt: serverTimestamp(),
        });
        return;
      } catch (createError) {
        // If another visitor created the doc first, retry a single +1 update
        const createCode =
          typeof createError === 'object' && createError !== null && 'code' in createError
            ? String((createError as { code: unknown }).code)
            : '';
        if (createCode === 'permission-denied') {
          try {
            await updateDoc(ref, {
              [field]: increment(1),
              updatedAt: serverTimestamp(),
            });
            return;
          } catch (retryError) {
            handleFirestoreError(retryError, OperationType.UPDATE, STATS_PATH);
          }
        }
        handleFirestoreError(createError, OperationType.CREATE, STATS_PATH);
      }
    }

    handleFirestoreError(error, OperationType.UPDATE, STATS_PATH);
  }
}

function hasCountedVisitInSession(): boolean {
  try {
    return window.sessionStorage.getItem(VISIT_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markVisitCountedInSession(): void {
  try {
    window.sessionStorage.setItem(VISIT_SESSION_KEY, '1');
  } catch {
    // Ignore storage restrictions
  }
}

/**
 * Loads current public stats and records at most one visit per browser tab session.
 * Returns null only if stats cannot be fetched (caller shows an honest unavailable state).
 */
export async function loadAndRecordVisit(): Promise<PublicStats | null> {
  if (visitIncrementPromise) {
    return visitIncrementPromise;
  }

  visitIncrementPromise = (async () => {
    const current = await fetchPublicStats();
    if (hasCountedVisitInSession()) {
      return current;
    }

    try {
      await incrementCounter('visits');
      markVisitCountedInSession();
      return {
        ...current,
        visits: current.visits + 1,
      };
    } catch {
      return current;
    }
  })();

  try {
    return await visitIncrementPromise;
  } catch {
    visitIncrementPromise = null;
    return null;
  }
}

/**
 * Records a single PDF download for the chosen edition, debounced against rapid double clicks.
 * Returns true if the increment was written successfully.
 */
export async function recordPdfDownload(locale: Locale): Promise<boolean> {
  const now = Date.now();
  if (now - lastDownloadAt[locale] < DOWNLOAD_COOLDOWN_MS) {
    return false;
  }
  lastDownloadAt[locale] = now;

  const field: CounterField = locale === 'en' ? 'downloadsEn' : 'downloadsRu';
  try {
    await incrementCounter(field);
    return true;
  } catch {
    return false;
  }
}
