import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { ChapterProgress, DiplomaRecord, TradeId } from '../types/curriculum';
import { getProgressKey } from './progressUtils';

const LOCAL_PROGRESS_KEY = 'ivoir_metier_pro_progress_v1';
const LOCAL_DIPLOMAS_KEY = 'ivoir_metier_pro_diplomas_v1';
const LOCAL_NAME_KEY = 'ivoir_metier_pro_learner_name_v1';

export function loadLocalProgress(): Record<string, ChapterProgress> {
  try {
    const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalProgress(map: Record<string, ChapterProgress>): void {
  try {
    localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalDiplomas(): Record<string, DiplomaRecord> {
  try {
    const raw = localStorage.getItem(LOCAL_DIPLOMAS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveLocalDiplomas(map: Record<string, DiplomaRecord>): void {
  try {
    localStorage.setItem(LOCAL_DIPLOMAS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalLearnerName(): string {
  try {
    return localStorage.getItem(LOCAL_NAME_KEY) || '';
  } catch {
    return '';
  }
}

export function saveLocalLearnerName(name: string): void {
  try {
    localStorage.setItem(LOCAL_NAME_KEY, name.slice(0, 120));
  } catch {
    // ignore
  }
}

function clampString(val: string, maxLen: number): string {
  return String(val ?? '').slice(0, maxLen);
}

function clampScore(val: number): number {
  const num = Number.isFinite(val) ? Math.round(val) : 0;
  return Math.max(0, Math.min(100, num));
}

export async function ensureCloudUserProfile(uid: string, displayName: string): Promise<void> {
  const cleanName = clampString(displayName.trim() || 'Apprenant Ivoir’Métier', 120);
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: uid,
        displayName: cleanName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else if (snap.data().displayName !== cleanName) {
      await setDoc(
        ref,
        {
          ownerId: uid,
          displayName: cleanName,
          createdAt: snap.data().createdAt,
          updatedAt: serverTimestamp(),
        },
        { merge: false },
      );
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCloudProgress(uid: string): Promise<{
  progress: Record<string, ChapterProgress>;
  diplomas: Record<string, DiplomaRecord>;
  displayName?: string;
}> {
  const progress: Record<string, ChapterProgress> = {};
  const diplomas: Record<string, DiplomaRecord> = {};
  let displayName: string | undefined;

  try {
    const profileSnap = await getDoc(doc(db, 'users', uid));
    if (profileSnap.exists()) {
      const data = profileSnap.data();
      if (typeof data.displayName === 'string') {
        displayName = data.displayName;
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
  }

  const progressPath = `users/${uid}/chapterProgress`;
  try {
    const q = query(
      collection(db, progressPath),
      where('ownerId', '==', uid),
      limit(100),
    );
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      const key = docSnap.id;
      progress[key] = {
        tradeId: d.tradeId as TradeId,
        chapterId: String(d.chapterId),
        courseRead: Boolean(d.courseRead),
        exerciseDone: Boolean(d.exerciseDone),
        exerciseStepsChecked: Array.isArray(d.exerciseStepsChecked)
          ? d.exerciseStepsChecked.slice(0, 10).map(Boolean)
          : [],
        exerciseNotes: clampString(d.exerciseNotes || '', 1000),
        homeworkSubmitted: Boolean(d.homeworkSubmitted),
        homeworkAnswer: clampString(d.homeworkAnswer || '', 2500),
        quizPassed: Boolean(d.quizPassed),
        quizScore: clampScore(d.quizScore ?? 0),
        quizAttempts: Math.max(0, Math.min(1000, Number(d.quizAttempts ?? 0))),
        quizSelectedAnswers: Array.isArray(d.quizSelectedAnswers)
          ? d.quizSelectedAnswers.slice(0, 10).map((x) => Number(x))
          : [],
        chapterCompleted: Boolean(d.chapterCompleted),
        updatedAt:
          d.updatedAt && typeof d.updatedAt.toDate === 'function'
            ? d.updatedAt.toDate().toISOString()
            : new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, progressPath);
  }

  const diplomasPath = `users/${uid}/diplomas`;
  try {
    const dq = query(
      collection(db, diplomasPath),
      where('ownerId', '==', uid),
      limit(25),
    );
    const dSnap = await getDocs(dq);
    dSnap.forEach((docSnap) => {
      const d = docSnap.data();
      diplomas[docSnap.id] = {
        tradeId: d.tradeId as TradeId,
        tradeTitle: String(d.tradeTitle),
        learnerName: String(d.learnerName),
        certificateCode: String(d.certificateCode),
        averageScore: clampScore(d.averageScore ?? 0),
        chaptersCount: Number(d.chaptersCount ?? 4),
        status: 'issued',
        issuedAt:
          d.issuedAt && typeof d.issuedAt.toDate === 'function'
            ? d.issuedAt.toDate().toISOString()
            : new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, diplomasPath);
  }

  return { progress, diplomas, displayName };
}

export async function saveCloudChapterProgress(
  uid: string,
  progress: ChapterProgress,
): Promise<void> {
  const key = getProgressKey(progress.tradeId, progress.chapterId);
  const path = `users/${uid}/chapterProgress/${key}`;
  const ref = doc(db, 'users', uid, 'chapterProgress', key);

  const sanitizedSteps = progress.exerciseStepsChecked.slice(0, 10).map(Boolean);
  const sanitizedQuizAnswers = progress.quizSelectedAnswers
    .slice(0, 10)
    .map((x) => (Number.isFinite(x) ? Math.max(-1, Math.min(10, Math.round(x))) : -1));

  try {
    const existingSnap = await getDoc(ref);
    const payload = {
      ownerId: uid,
      tradeId: progress.tradeId,
      chapterId: progress.chapterId,
      courseRead: Boolean(progress.courseRead),
      exerciseDone: Boolean(progress.exerciseDone),
      exerciseStepsChecked: sanitizedSteps,
      exerciseNotes: clampString(progress.exerciseNotes, 1000),
      homeworkSubmitted: Boolean(progress.homeworkSubmitted),
      homeworkAnswer: clampString(progress.homeworkAnswer, 2500),
      quizPassed: Boolean(progress.quizPassed),
      quizScore: clampScore(progress.quizScore),
      quizAttempts: Math.max(0, Math.min(1000, Math.round(progress.quizAttempts))),
      quizSelectedAnswers: sanitizedQuizAnswers,
      chapterCompleted: Boolean(progress.chapterCompleted),
      createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function issueCloudDiploma(
  uid: string,
  diploma: DiplomaRecord,
): Promise<void> {
  const path = `users/${uid}/diplomas/${diploma.tradeId}`;
  const ref = doc(db, 'users', uid, 'diplomas', diploma.tradeId);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      // Terminal state: issued diplomas cannot be overwritten
      return;
    }
    await setDoc(ref, {
      ownerId: uid,
      tradeId: diploma.tradeId,
      tradeTitle: clampString(diploma.tradeTitle, 120),
      learnerName: clampString(diploma.learnerName.trim() || 'Apprenant Ivoir’Métier', 120),
      certificateCode: clampString(diploma.certificateCode.toUpperCase(), 40),
      averageScore: clampScore(diploma.averageScore),
      chaptersCount: Math.max(1, Math.min(20, Math.round(diploma.chaptersCount))),
      status: 'issued',
      issuedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
