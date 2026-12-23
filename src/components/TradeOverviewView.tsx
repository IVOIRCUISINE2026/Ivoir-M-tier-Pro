import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  Play,
} from 'lucide-react';
import { AppRoute, ChapterProgress, Trade } from '../types/curriculum';
import {
  computeChapterCompleted,
  getProgressKey,
  getTradeStats,
  isChapterUnlocked,
} from '../lib/progressUtils';
import { TradeIcon } from './TradeIcon';

interface TradeOverviewViewProps {
  trade: Trade;
  progressMap: Record<string, ChapterProgress>;
  isTradeUnlocked: boolean;
  onNavigate: (route: AppRoute) => void;
}

export const TradeOverviewView: React.FC<TradeOverviewViewProps> = ({
  trade,
  progressMap,
  isTradeUnlocked,
  onNavigate,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const stats = getTradeStats(trade, progressMap);

  const nextChapterIndex = trade.chapters.findIndex((ch) => {
    const p = progressMap[getProgressKey(trade.id, ch.id)];
    return !(p && computeChapterCompleted(p));
  });
  const targetChapter =
    nextChapterIndex >= 0 ? trade.chapters[nextChapterIndex] : trade.chapters[0];

  if (!isTradeUnlocked) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-orange-600 transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux formations
        </button>
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 sm:p-10 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-zinc-100 text-zinc-500 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900">
              {trade.title}
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 max-w-lg mx-auto">
              Ce métier est actuellement verrouillé. Souscrivez via la page Abonnement (paiement Wave) puis saisissez votre code d’accès unique pour le débloquer.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                onNavigate({ page: 'subscription', preselectTradeId: trade.id })
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
            >
              Débloquer ce métier
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'home' })}
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-orange-600 transition-colors mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour aux 10 formations
      </button>

      {/* Trade Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 mb-3">
            <span className="text-orange-600 font-semibold">
              Formation {String(trade.order).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{trade.category}</span>
            <span aria-hidden="true">·</span>
            <span>{trade.level}</span>
            <span aria-hidden="true">·</span>
            <span>{trade.duration}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight mb-4">
            {trade.title}
          </h1>
          <p className="text-base text-zinc-600 leading-relaxed mb-6">
            {trade.description}
          </p>

          <div className="mb-7">
            <p className="text-xs font-semibold text-zinc-500 mb-2">Débouchés visés</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-zinc-800">
              {trade.careerOutcomes.map((outcome, i) => (
                <span key={outcome} className="inline-flex items-center gap-2">
                  {i > 0 && <span className="text-zinc-300" aria-hidden="true">·</span>}
                  {outcome}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  page: 'chapter',
                  tradeId: trade.id,
                  chapterId: targetChapter.id,
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              {stats.completedChapters === 0
                ? 'Commencer le chapitre 1'
                : stats.isDiplomaUnlocked
                  ? 'Revoir les chapitres'
                  : `Reprendre le chapitre ${targetChapter.number}`}
            </button>

            {stats.isDiplomaUnlocked && (
              <button
                type="button"
                onClick={() => onNavigate({ page: 'diplomas', tradeId: trade.id })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-sm font-semibold hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                <Award className="w-4 h-4" />
                Télécharger mon certificat de formation
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[240px] rounded-2xl border border-zinc-200 overflow-hidden bg-zinc-50 flex flex-col">
            {trade.imageUrl && !imgFailed ? (
              <img
                src={trade.imageUrl}
                alt={trade.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-56 lg:h-full object-cover"
              />
            ) : (
              <div className="flex-1 bg-gradient-to-br from-orange-50 via-white to-zinc-100 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-orange-600 text-white flex items-center justify-center mb-4">
                  <TradeIcon tradeId={trade.id} className="w-8 h-8" />
                </div>
                <p className="font-display text-lg font-semibold text-zinc-900">
                  {trade.title}
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  {trade.chapters.length} chapitres avec schémas techniques interactifs
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-display text-base font-semibold text-zinc-900">
              Votre progression dans cette formation
            </h2>
            <p className="text-xs text-zinc-600 mt-0.5">
              Validez les 4 composantes de chaque chapitre (cours, exercice, devoir, quiz) pour débloquer le certificat de formation.
            </p>
          </div>
          <span className="font-mono text-xl font-semibold text-orange-600 tabular-nums">
            {stats.percent}%
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-zinc-200 overflow-hidden mb-5">
          <div
            className={`h-full rounded-full transition-transform duration-300 origin-left ${
              stats.isDiplomaUnlocked ? 'bg-emerald-600' : 'bg-orange-600'
            }`}
            style={{ width: `${stats.percent}%` }}
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-zinc-500">Cours lus</span>
            <p className="font-mono text-sm font-semibold text-zinc-900 tabular-nums mt-0.5">
              {stats.coursesRead}/{stats.totalChapters}
            </p>
          </div>
          <div>
            <span className="text-zinc-500">Exercices pratiques</span>
            <p className="font-mono text-sm font-semibold text-zinc-900 tabular-nums mt-0.5">
              {stats.exercisesDone}/{stats.totalChapters}
            </p>
          </div>
          <div>
            <span className="text-zinc-500">Devoirs soumis</span>
            <p className="font-mono text-sm font-semibold text-zinc-900 tabular-nums mt-0.5">
              {stats.homeworkSubmitted}/{stats.totalChapters}
            </p>
          </div>
          <div>
            <span className="text-zinc-500">Quiz réussis</span>
            <p className="font-mono text-sm font-semibold text-zinc-900 tabular-nums mt-0.5">
              {stats.quizzesPassed}/{stats.totalChapters}
            </p>
          </div>
        </div>
      </div>

      {/* Sequential Chapters List */}
      <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 mb-5">
        Programme des chapitres
      </h2>
      <div className="space-y-4">
        {trade.chapters.map((chapter, index) => {
          const unlocked = isChapterUnlocked(trade, index, progressMap);
          const p = progressMap[getProgressKey(trade.id, chapter.id)];
          const completed = Boolean(p && computeChapterCompleted(p));

          return (
            <div
              key={chapter.id}
              className={`rounded-2xl border p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 transition-colors ${
                completed
                  ? 'border-emerald-200 bg-emerald-50/30'
                  : unlocked
                    ? 'border-zinc-200 bg-white'
                    : 'border-zinc-200 bg-zinc-50/80 opacity-85'
              }`}
            >
              <div className="flex items-start gap-4 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl font-mono text-sm font-semibold flex items-center justify-center shrink-0 ${
                    completed
                      ? 'bg-emerald-600 text-white'
                      : unlocked
                        ? 'bg-orange-600 text-white'
                        : 'bg-zinc-200 text-zinc-500'
                  }`}
                >
                  {completed ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : unlocked ? (
                    String(chapter.number).padStart(2, '0')
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-500 mb-1">
                    <span>Chapitre {chapter.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {completed
                        ? 'Validé'
                        : unlocked
                          ? 'Accessible'
                          : `Terminez le chapitre ${chapter.number - 1}`}
                    </span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-900">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1">{chapter.summary}</p>
                  {p && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3 text-xs">
                      <span className={p.courseRead ? 'text-emerald-700 font-medium' : 'text-zinc-400'}>
                        {p.courseRead ? '✓ Cours lu' : '○ Cours'}
                      </span>
                      <span className={p.exerciseDone ? 'text-emerald-700 font-medium' : 'text-zinc-400'}>
                        {p.exerciseDone ? '✓ Exercice validé' : '○ Exercice'}
                      </span>
                      <span className={p.homeworkSubmitted ? 'text-emerald-700 font-medium' : 'text-zinc-400'}>
                        {p.homeworkSubmitted ? '✓ Devoir soumis' : '○ Devoir'}
                      </span>
                      <span className={p.quizPassed ? 'text-emerald-700 font-medium' : 'text-zinc-400'}>
                        {p.quizPassed
                          ? `✓ Quiz (${p.quizScore}%)`
                          : p.quizAttempts > 0
                            ? `○ Quiz (${p.quizScore}%)`
                            : '○ Quiz'}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="shrink-0 pl-14 md:pl-0">
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() =>
                    onNavigate({
                      page: 'chapter',
                      tradeId: trade.id,
                      chapterId: chapter.id,
                    })
                  }
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    !unlocked
                      ? 'bg-zinc-200 text-zinc-500 cursor-not-allowed'
                      : completed
                        ? 'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50 cursor-pointer'
                        : 'bg-orange-600 text-white hover:bg-orange-700 cursor-pointer'
                  }`}
                >
                  {completed ? 'Réviser' : unlocked ? 'Ouvrir' : 'Verrouillé'}
                  {unlocked && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          );
        })}

        {/* Final Diploma Gate Card */}
        <div
          className={`rounded-2xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            stats.isDiplomaUnlocked
              ? 'border-orange-300 bg-orange-50'
              : 'border-dashed border-zinc-300 bg-white'
          }`}
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                stats.isDiplomaUnlocked
                  ? 'bg-orange-600 text-white'
                  : 'bg-zinc-100 text-zinc-400'
              }`}
            >
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-zinc-900">
                Certificat de formation Ivoir’Métier Pro — {trade.title}
              </h3>
              <p className="text-sm text-zinc-600 mt-0.5">
                {stats.isDiplomaUnlocked
                  ? 'Félicitations ! Tous vos cours, exercices, devoirs et quiz sont validés.'
                  : `Encore ${stats.totalChapters - stats.completedChapters} chapitre(s) à valider pour débloquer votre certificat de formation imprimable.`}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={!stats.isDiplomaUnlocked}
            onClick={() => onNavigate({ page: 'diplomas', tradeId: trade.id })}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
              stats.isDiplomaUnlocked
                ? 'bg-orange-600 text-white hover:bg-orange-700 cursor-pointer'
                : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
            }`}
          >
            {stats.isDiplomaUnlocked ? 'Afficher mon certificat' : 'Bientôt débloqué'}
          </button>
        </div>
      </div>
    </div>
  );
};
