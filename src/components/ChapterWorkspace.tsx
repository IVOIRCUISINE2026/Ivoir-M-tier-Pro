import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  HelpCircle,
  PenLine,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { AppRoute, Chapter, ChapterProgress, Trade } from '../types/curriculum';
import {
  computeChapterCompleted,
  createEmptyChapterProgress,
  QUIZ_PASSING_SCORE,
} from '../lib/progressUtils';
import { TradeDiagram } from './TradeDiagram';

interface ChapterWorkspaceProps {
  trade: Trade;
  chapter: Chapter;
  progress: ChapterProgress;
  onUpdateProgress: (next: ChapterProgress) => void;
  onNavigate: (route: AppRoute) => void;
}

type TabKey = 'course' | 'exercise' | 'homework' | 'quiz';

export const ChapterWorkspace: React.FC<ChapterWorkspaceProps> = ({
  trade,
  chapter,
  progress,
  onUpdateProgress,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('course');
  const [showHomeworkSolution, setShowHomeworkSolution] = useState(
    progress.homeworkSubmitted,
  );
  const [draftHomework, setDraftHomework] = useState(progress.homeworkAnswer);
  const [draftNotes, setDraftNotes] = useState(progress.exerciseNotes);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(() =>
    progress.quizSelectedAnswers.length === chapter.quiz.length
      ? progress.quizSelectedAnswers
      : chapter.quiz.map(() => -1),
  );
  const [quizSubmitted, setQuizSubmitted] = useState(progress.quizAttempts > 0);
  const [justCompletedBanner, setJustCompletedBanner] = useState(false);

  // Reset local tab/drafts whenever chapter changes
  useEffect(() => {
    setActiveTab('course');
    setShowHomeworkSolution(progress.homeworkSubmitted);
    setDraftHomework(progress.homeworkAnswer);
    setDraftNotes(progress.exerciseNotes);
    setSelectedAnswers(
      progress.quizSelectedAnswers.length === chapter.quiz.length
        ? progress.quizSelectedAnswers
        : chapter.quiz.map(() => -1),
    );
    setQuizSubmitted(progress.quizAttempts > 0);
    setJustCompletedBanner(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.id, trade.id]);

  const chapterIndex = trade.chapters.findIndex((c) => c.id === chapter.id);
  const nextChapter = trade.chapters[chapterIndex + 1];
  const isChapterDone = computeChapterCompleted(progress);

  const commitProgress = (patch: Partial<ChapterProgress>) => {
    const base =
      progress.chapterId === chapter.id
        ? progress
        : createEmptyChapterProgress(trade.id, chapter);
    const merged: ChapterProgress = {
      ...base,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    const wasDone = computeChapterCompleted(base);
    merged.chapterCompleted = computeChapterCompleted(merged);
    onUpdateProgress(merged);
    if (!wasDone && merged.chapterCompleted) {
      setJustCompletedBanner(true);
    }
  };

  const handleMarkCourseRead = () => {
    commitProgress({ courseRead: true });
    setActiveTab('exercise');
  };

  const handleToggleExerciseStep = (stepIndex: number) => {
    const steps =
      progress.exerciseStepsChecked.length === chapter.exercise.steps.length
        ? [...progress.exerciseStepsChecked]
        : chapter.exercise.steps.map(() => false);
    steps[stepIndex] = !steps[stepIndex];
    const allChecked = steps.every(Boolean);
    commitProgress({
      exerciseStepsChecked: steps,
      exerciseDone: allChecked,
      exerciseNotes: draftNotes,
    });
  };

  const handleSaveExercise = () => {
    const steps =
      progress.exerciseStepsChecked.length === chapter.exercise.steps.length
        ? progress.exerciseStepsChecked
        : chapter.exercise.steps.map(() => false);
    commitProgress({
      exerciseStepsChecked: steps,
      exerciseNotes: draftNotes,
      exerciseDone: steps.every(Boolean),
    });
    if (steps.every(Boolean)) {
      setActiveTab('homework');
    }
  };

  const handleSubmitHomework = () => {
    if (draftHomework.trim().length < 10) return;
    commitProgress({
      homeworkAnswer: draftHomework.trim(),
      homeworkSubmitted: true,
    });
    setShowHomeworkSolution(true);
  };

  const handleSubmitQuiz = () => {
    if (selectedAnswers.some((ans) => ans < 0)) return;
    let correct = 0;
    chapter.quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) correct += 1;
    });
    const score = Math.round((correct / chapter.quiz.length) * 100);
    const passed = score >= QUIZ_PASSING_SCORE;
    setQuizSubmitted(true);
    commitProgress({
      quizSelectedAnswers: [...selectedAnswers],
      quizScore: Math.max(score, progress.quizPassed ? progress.quizScore : 0),
      quizAttempts: progress.quizAttempts + 1,
      quizPassed: progress.quizPassed || passed,
    });
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers(chapter.quiz.map(() => -1));
    setQuizSubmitted(false);
  };

  const tabs: { key: TabKey; label: string; done: boolean; icon: React.ElementType }[] = [
    { key: 'course', label: 'Cours & schémas', done: progress.courseRead, icon: BookOpen },
    { key: 'exercise', label: 'Exercice pratique', done: progress.exerciseDone, icon: ClipboardCheck },
    { key: 'homework', label: 'Devoir & corrigé', done: progress.homeworkSubmitted, icon: PenLine },
    { key: 'quiz', label: 'Quiz', done: progress.quizPassed, icon: HelpCircle },
  ];

  const remainingSteps: string[] = [];
  if (!progress.courseRead) remainingSteps.push('lire le cours');
  if (!progress.exerciseDone) remainingSteps.push('terminer l’exercice pratique');
  if (!progress.homeworkSubmitted) remainingSteps.push('soumettre le devoir');
  if (!progress.quizPassed) remainingSteps.push('réussir le quiz (67 %+)');

  const currentQuizCorrect = chapter.quiz.filter(
    (q, i) => selectedAnswers[i] === q.correctIndex,
  ).length;
  const currentQuizScore = Math.round((currentQuizCorrect / chapter.quiz.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Top breadcrumb & chapter stepper */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'trade', tradeId: trade.id })}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-orange-600 transition-colors cursor-pointer w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          {trade.title}
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {trade.chapters.map((ch, idx) => {
            const isCurrent = ch.id === chapter.id;
            const prevUnlocked =
              idx === 0 || ch.id === chapter.id || idx <= chapterIndex;
            return (
              <button
                key={ch.id}
                type="button"
                disabled={!prevUnlocked}
                onClick={() =>
                  onNavigate({
                    page: 'chapter',
                    tradeId: trade.id,
                    chapterId: ch.id,
                  })
                }
                className={`px-3 py-1 rounded-lg font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isCurrent
                    ? 'bg-orange-600 text-white'
                    : prevUnlocked
                      ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 cursor-pointer'
                      : 'bg-zinc-50 text-zinc-300 cursor-not-allowed'
                }`}
              >
                Ch.{ch.number}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chapter Title */}
      <header className="mb-7">
        <p className="text-xs font-medium text-zinc-500 mb-2">
          Chapitre {chapter.number} sur {trade.chapters.length} · {chapter.duration} · {isChapterDone ? 'Validé' : 'En cours'}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
          {chapter.title}
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 mt-2 max-w-3xl">
          {chapter.summary}
        </p>
      </header>

      {/* Completion Banner — automatic transition trigger to next chapter or diploma */}
      {(isChapterDone || justCompletedBanner) && (
        <div className="mb-7 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-semibold text-emerald-950">
                {nextChapter
                  ? `Chapitre ${chapter.number} entièrement validé !`
                  : `Félicitations ! Formation « ${trade.title} » terminée !`}
              </h2>
              <p className="text-sm text-emerald-800 mt-0.5">
                {nextChapter
                  ? `Vous avez débloqué le chapitre suivant : ${nextChapter.title}.`
                  : 'Votre certificat de formation Ivoir’Métier Pro est maintenant prêt à être imprimé.'}
              </p>
            </div>
          </div>
          {nextChapter ? (
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  page: 'chapter',
                  tradeId: trade.id,
                  chapterId: nextChapter.id,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Chapitre suivant
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'diplomas', tradeId: trade.id })}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Award className="w-4 h-4" />
              Obtenir mon certificat de formation
            </button>
          )}
        </div>
      )}

      {/* 4 Interactive Learning Tabs */}
      <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-xl mb-8 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {tab.done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-orange-600' : 'text-zinc-400'}`} />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8">
        {/* TAB 1: COURS & SCHÉMAS */}
        {activeTab === 'course' && (
          <div className="space-y-8">
            <div className="rounded-xl bg-orange-50/70 border border-orange-100 p-5">
              <h2 className="text-xs font-semibold text-orange-800 mb-3">
                Objectifs du chapitre
              </h2>
              <ul className="space-y-2 text-sm text-zinc-800">
                {chapter.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <span className="text-orange-600 font-bold leading-5">•</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <TradeDiagram tradeId={trade.id} chapter={chapter} />

            <div className="space-y-7 max-w-3xl">
              {chapter.sections.map((section) => (
                <section key={section.title} className="space-y-3">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-900">
                    {section.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                    {section.body}
                  </p>
                  {section.bullets && (
                    <ul className="space-y-2 pl-1 text-sm sm:text-base text-zinc-700">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="text-orange-600 font-semibold leading-6">–</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.callout && (
                    <div className="mt-4 rounded-xl border border-orange-200 bg-orange-50/60 p-4 text-sm">
                      <p className="font-semibold text-orange-900 mb-1">
                        {section.callout.label}
                      </p>
                      <p className="text-zinc-800 leading-relaxed">
                        {section.callout.text}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            <div className="pt-6 border-t border-zinc-200">
              <h3 className="font-display text-base font-semibold text-zinc-900 mb-3">
                Points essentiels à retenir
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapter.keyTakeaways.map((kt, idx) => (
                  <li
                    key={kt}
                    className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-700 leading-relaxed"
                  >
                    <span className="font-mono text-xs font-semibold text-orange-600 block mb-1.5">
                      0{idx + 1}.
                    </span>
                    {kt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-zinc-500">
                {progress.courseRead
                  ? 'Cours marqué comme lu.'
                  : 'Validez cette lecture pour passer à l’exercice pratique.'}
              </span>
              <button
                type="button"
                onClick={handleMarkCourseRead}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
              >
                {progress.courseRead ? 'Aller à l’exercice pratique' : 'Marquer le cours comme lu'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: EXERCICE PRATIQUE */}
        {activeTab === 'exercise' && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <p className="text-xs font-medium text-orange-600 mb-1">
                Mise en pratique · {chapter.exercise.duration}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-900">
                {chapter.exercise.title}
              </h2>
              {chapter.exercise.scenario && (
                <p className="text-sm sm:text-base text-zinc-700 mt-2 leading-relaxed">
                  {chapter.exercise.scenario}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-xs font-semibold text-zinc-700 mb-2">Matériel recommandé</p>
              <p className="text-sm text-zinc-600">
                {chapter.exercise.materials.join(' · ')}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-900 mb-3">
                Étapes à valider (cochez au fur et à mesure)
              </p>
              <div className="space-y-2.5">
                {chapter.exercise.steps.map((step, idx) => {
                  const checked = Boolean(progress.exerciseStepsChecked[idx]);
                  return (
                    <label
                      key={step}
                      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : 'border-zinc-200 bg-white hover:bg-zinc-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleExerciseStep(idx)}
                        className="mt-1 h-4 w-4 rounded border-zinc-300 text-orange-600 focus:ring-orange-500 accent-orange-600 shrink-0"
                      />
                      <span
                        className={`text-sm leading-relaxed ${
                          checked ? 'text-zinc-900 font-medium' : 'text-zinc-700'
                        }`}
                      >
                        {step}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-orange-200 bg-orange-50/50 p-4 text-sm">
              <p className="font-semibold text-orange-900 mb-1">Résultat attendu</p>
              <p className="text-zinc-800 leading-relaxed">{chapter.exercise.expectedResult}</p>
            </div>

            <div>
              <label
                htmlFor="exercise-notes"
                className="block text-sm font-semibold text-zinc-900 mb-2"
              >
                Vos notes d’atelier / calculs (optionnel, sauvegardées)
              </label>
              <textarea
                id="exercise-notes"
                rows={4}
                maxLength={1000}
                value={draftNotes}
                onChange={(e) => setDraftNotes(e.target.value)}
                placeholder="Inscrivez vos résultats, mesures ou difficultés rencontrées..."
                className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
              />
            </div>

            <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-zinc-600">
                {progress.exerciseDone
                  ? 'Exercice pratique validé.'
                  : 'Cochez toutes les étapes ci-dessus pour valider cet exercice.'}
              </span>
              <button
                type="button"
                onClick={handleSaveExercise}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
              >
                {progress.exerciseDone ? 'Passer au devoir' : 'Enregistrer mes notes'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: DEVOIR & CORRIGÉ */}
        {activeTab === 'homework' && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <p className="text-xs font-medium text-orange-600 mb-1">
                Évaluation écrite
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-900">
                {chapter.homework.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-700 mt-2 leading-relaxed">
                {chapter.homework.prompt}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-xs font-semibold text-zinc-700 mb-2">Éléments attendus dans votre réponse</p>
              <ul className="space-y-1.5 text-sm text-zinc-700">
                {chapter.homework.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <label
                htmlFor="homework-answer"
                className="block text-sm font-semibold text-zinc-900 mb-2"
              >
                Votre devoir rédigé
              </label>
              <textarea
                id="homework-answer"
                rows={6}
                maxLength={2500}
                value={draftHomework}
                onChange={(e) => setDraftHomework(e.target.value)}
                placeholder="Rédigez votre analyse et vos calculs (minimum 10 caractères pour soumettre)..."
                className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
              />
              <div className="flex items-center justify-between mt-2 text-xs text-zinc-500">
                <span>Sauvegarde automatique après soumission</span>
                <span className="font-mono tabular-nums">{draftHomework.length}/2500</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={draftHomework.trim().length < 10}
                onClick={handleSubmitHomework}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer disabled:bg-zinc-200 disabled:text-zinc-500 disabled:cursor-not-allowed"
              >
                {progress.homeworkSubmitted ? 'Mettre à jour mon devoir' : 'Soumettre et voir le corrigé'}
              </button>

              <button
                type="button"
                onClick={() => setShowHomeworkSolution((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-zinc-200 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                {showHomeworkSolution ? 'Masquer le corrigé' : 'Consulter le corrigé'}
              </button>
            </div>

            {showHomeworkSolution && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 space-y-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-emerald-950 mb-2">
                    Corrigé officiel détaillé
                  </h3>
                  <p className="text-sm text-zinc-800 leading-relaxed">
                    {chapter.homework.modelAnswer}
                  </p>
                </div>
                <div className="pt-4 border-t border-emerald-200/80">
                  <p className="text-xs font-semibold text-emerald-900 mb-2">
                    Critères d’auto-évaluation
                  </p>
                  <ul className="space-y-1.5 text-sm text-emerald-950">
                    {chapter.homework.gradingCriteria.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {progress.homeworkSubmitted && (
              <div className="pt-4 border-t border-zinc-200 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveTab('quiz')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Passer au quiz de validation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: QUIZ & CORRIGÉ */}
        {activeTab === 'quiz' && (
          <div className="space-y-7 max-w-3xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-orange-600 mb-1">
                  Seuil de validation : {QUIZ_PASSING_SCORE} % minimum (2 bonnes réponses sur 3)
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-900">
                  Quiz de validation du chapitre {chapter.number}
                </h2>
              </div>
              {progress.quizPassed && (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                  Validé · {progress.quizScore}%
                </span>
              )}
            </div>

            <div className="space-y-6">
              {chapter.quiz.map((q, qIdx) => {
                const chosen = selectedAnswers[qIdx];
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/40 p-5 space-y-3"
                  >
                    <p className="font-medium text-sm sm:text-base text-zinc-900">
                      <span className="font-mono text-xs text-orange-600 font-semibold mr-2">
                        Q{qIdx + 1}.
                      </span>
                      {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isRight = optIdx === q.correctIndex;
                        let style =
                          'border-zinc-200 bg-white text-zinc-800 hover:border-orange-300';
                        if (quizSubmitted) {
                          if (isRight) {
                            style = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-medium';
                          } else if (isPicked && !isRight) {
                            style = 'border-red-300 bg-red-50 text-red-900';
                          } else {
                            style = 'border-zinc-200 bg-white/70 text-zinc-500';
                          }
                        } else if (isPicked) {
                          style = 'border-orange-500 bg-orange-50 text-orange-950 font-medium';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => {
                              const next = [...selectedAnswers];
                              next[qIdx] = optIdx;
                              setSelectedAnswers(next);
                            }}
                            className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${
                              quizSubmitted ? 'cursor-default' : 'cursor-pointer'
                            } ${style}`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {quizSubmitted && isPicked && !isRight && (
                              <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <p className="text-xs sm:text-sm text-zinc-700 pt-2 leading-relaxed">
                        <strong className="font-semibold text-zinc-900">Explication : </strong>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {!quizSubmitted ? (
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="text-xs text-zinc-500">
                  {selectedAnswers.filter((a) => a >= 0).length}/{chapter.quiz.length} question(s) répondue(s)
                </span>
                <button
                  type="button"
                  disabled={selectedAnswers.some((a) => a < 0)}
                  onClick={handleSubmitQuiz}
                  className="px-6 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer disabled:bg-zinc-200 disabled:text-zinc-500 disabled:cursor-not-allowed"
                >
                  Corriger mon quiz
                </button>
              </div>
            ) : (
              <div
                className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  currentQuizScore >= QUIZ_PASSING_SCORE
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-red-200 bg-red-50'
                }`}
              >
                <div>
                  <p
                    className={`font-display text-base font-semibold ${
                      currentQuizScore >= QUIZ_PASSING_SCORE
                        ? 'text-emerald-950'
                        : 'text-red-950'
                    }`}
                  >
                    Score obtenu : {currentQuizCorrect}/{chapter.quiz.length} ({currentQuizScore} %)
                  </p>
                  <p className="text-sm text-zinc-700 mt-0.5">
                    {currentQuizScore >= QUIZ_PASSING_SCORE
                      ? 'Bravo, ce quiz est validé !'
                      : 'Score insuffisant. Consultez les explications ci-dessus et réessayez.'}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleRetryQuiz}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-300 bg-white text-sm font-medium text-zinc-800 hover:bg-zinc-50 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Refaire le quiz
                  </button>
                </div>
              </div>
            )}

            {/* Gentle remaining checklist */}
            {!isChapterDone && remainingSteps.length > 0 && (
              <p className="text-xs text-zinc-600 pt-2">
                Pour valider complètement ce chapitre et passer au suivant, il reste à :{' '}
                <strong className="text-zinc-900">{remainingSteps.join(', ')}</strong>.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Bottom sequential chapter navigation */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() =>
            chapterIndex > 0
              ? onNavigate({
                  page: 'chapter',
                  tradeId: trade.id,
                  chapterId: trade.chapters[chapterIndex - 1].id,
                })
              : onNavigate({ page: 'trade', tradeId: trade.id })
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 bg-white text-sm font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {chapterIndex > 0 ? `Chapitre ${chapter.number - 1}` : 'Programme'}
        </button>

        {nextChapter ? (
          <button
            type="button"
            disabled={!isChapterDone}
            onClick={() =>
              onNavigate({
                page: 'chapter',
                tradeId: trade.id,
                chapterId: nextChapter.id,
              })
            }
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              isChapterDone
                ? 'bg-orange-600 text-white hover:bg-orange-700 cursor-pointer'
                : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
            }`}
          >
            Chapitre {nextChapter.number}
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={!isChapterDone}
            onClick={() => onNavigate({ page: 'diplomas', tradeId: trade.id })}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              isChapterDone
                ? 'bg-orange-600 text-white hover:bg-orange-700 cursor-pointer'
                : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
            }`}
          >
            <Award className="w-4 h-4" />
            Mon certificat de formation
          </button>
        )}
      </div>
    </div>
  );
};
