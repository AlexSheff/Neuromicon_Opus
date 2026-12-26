import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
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

let visitLoadPromise: Promise<PublicStats | null> | null = null;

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

/**
 * Atomically creates /stats/public on first write or increments the chosen counter by +1.
 * Uses runTransaction because updateDoc on a missing document returns permission-denied
 * under strict Firestore rules instead of not-found.
 */
async function incrementCounter(field: CounterField): Promise<PublicStats> {
  const ref = getStatsRef();
  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        const initial: PublicStats = {
          visits: field === 'visits' ? 1 : 0,
          downloadsEn: field === 'downloadsEn' ? 1 : 0,
          downloadsRu: field === 'downloadsRu' ? 1 : 0,
        };
        tx.set(ref, {
          ...initial,
          updatedAt: serverTimestamp(),
        });
        return initial;
      }

      const current = normalizeStats(snap.data());
      const next: PublicStats = {
        ...current,
        [field]: current[field] + 1,
      };
      tx.update(ref, {
        [field]: next[field],
        updatedAt: serverTimestamp(),
      });
      return next;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, STATS_PATH);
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
 * Loads current public stats and atomically records at most one visit per browser tab session.
 * Returns null only if stats cannot be read at all.
 */
export async function loadAndRecordVisit(): Promise<PublicStats | null> {
  if (visitLoadPromise) {
    return visitLoadPromise;
  }

  visitLoadPromise = (async () => {
    if (hasCountedVisitInSession()) {
      return await fetchPublicStats();
    }

    try {
      const updated = await incrementCounter('visits');
      markVisitCountedInSession();
      return updated;
    } catch {
      // Fall back to read-only real counts if writing fails (e.g. quota reached)
      return await fetchPublicStats();
    }
  })();

  try {
    return await visitLoadPromise;
  } catch {
    visitLoadPromise = null;
    return null;
  }
}

/**
 * Records a single PDF download for the chosen edition, debounced against rapid double clicks.
 * Returns the updated server totals on success, or null if skipped/failed.
 */
export async function recordPdfDownload(locale: Locale): Promise<PublicStats | null> {
  const now = Date.now();
  if (now - lastDownloadAt[locale] < DOWNLOAD_COOLDOWN_MS) {
    return null;
  }
  lastDownloadAt[locale] = now;

  const field: CounterField = locale === 'en' ? 'downloadsEn' : 'downloadsRu';
  try {
    return await incrementCounter(field);
  } catch {
    return null;
  }
}
