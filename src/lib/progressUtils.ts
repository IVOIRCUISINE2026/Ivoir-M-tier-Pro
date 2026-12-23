import { Chapter, ChapterProgress, Trade, TradeId } from '../types/curriculum';

export const QUIZ_PASSING_SCORE = 67;

export function getProgressKey(tradeId: TradeId, chapterId: string): string {
  return `${tradeId}__${chapterId}`;
}

export function createEmptyChapterProgress(tradeId: TradeId, chapter: Chapter): ChapterProgress {
  return {
    tradeId,
    chapterId: chapter.id,
    courseRead: false,
    exerciseDone: false,
    exerciseStepsChecked: chapter.exercise.steps.map(() => false),
    exerciseNotes: '',
    homeworkSubmitted: false,
    homeworkAnswer: '',
    quizPassed: false,
    quizScore: 0,
    quizAttempts: 0,
    quizSelectedAnswers: chapter.quiz.map(() => -1),
    chapterCompleted: false,
  };
}

export function computeChapterCompleted(p: ChapterProgress): boolean {
  return Boolean(p.courseRead && p.exerciseDone && p.homeworkSubmitted && p.quizPassed);
}

export function getTradeStats(
  trade: Trade,
  progressMap: Record<string, ChapterProgress>,
) {
  let completedChapters = 0;
  let coursesRead = 0;
  let exercisesDone = 0;
  let homeworkSubmitted = 0;
  let quizzesPassed = 0;
  let quizScoreSum = 0;
  let quizScoreCount = 0;

  for (const ch of trade.chapters) {
    const key = getProgressKey(trade.id, ch.id);
    const p = progressMap[key];
    if (!p) continue;
    if (p.courseRead) coursesRead += 1;
    if (p.exerciseDone) exercisesDone += 1;
    if (p.homeworkSubmitted) homeworkSubmitted += 1;
    if (p.quizPassed) quizzesPassed += 1;
    if (p.quizAttempts > 0) {
      quizScoreSum += p.quizScore;
      quizScoreCount += 1;
    }
    if (computeChapterCompleted(p)) completedChapters += 1;
  }

  const totalChapters = trade.chapters.length;
  const percent = totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0;
  const averageScore = quizScoreCount > 0 ? Math.round(quizScoreSum / quizScoreCount) : 0;
  const isDiplomaUnlocked = completedChapters === totalChapters && totalChapters > 0;

  return {
    totalChapters,
    completedChapters,
    coursesRead,
    exercisesDone,
    homeworkSubmitted,
    quizzesPassed,
    averageScore,
    percent,
    isDiplomaUnlocked,
  };
}

export function isChapterUnlocked(
  trade: Trade,
  chapterIndex: number,
  progressMap: Record<string, ChapterProgress>,
): boolean {
  if (chapterIndex === 0) return true;
  const prevChapter = trade.chapters[chapterIndex - 1];
  if (!prevChapter) return true;
  const prevProgress = progressMap[getProgressKey(trade.id, prevChapter.id)];
  return Boolean(prevProgress && computeChapterCompleted(prevProgress));
}

export function generateCertificateCode(tradeCode: string, seed: string): string {
  let hash = 0;
  const combined = `${tradeCode}-${seed}`;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash * 31 + combined.charCodeAt(i)) % 9999;
  }
  const suffix = String(Math.abs(hash)).padStart(4, '0');
  const year = new Date().getFullYear();
  return `IMP-${tradeCode}-${year}-${suffix}`;
}

export function formatFrenchDate(isoDate?: string): string {
  const date = isoDate ? new Date(isoDate) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
