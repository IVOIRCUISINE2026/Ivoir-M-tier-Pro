import React from 'react';
import { ArrowRight, Award, CheckCircle2, Cloud, HardDrive, Lock } from 'lucide-react';
import { TOTAL_CHAPTERS, TRADES } from '../data/curriculum';
import { AppRoute, ChapterProgress, TradeId } from '../types/curriculum';
import { getTradeStats } from '../lib/progressUtils';
import { TradeIcon } from './TradeIcon';

interface ProgressViewProps {
  progressMap: Record<string, ChapterProgress>;
  unlockedTradeIds: TradeId[];
  isSignedIn: boolean;
  onSignIn: () => void;
  onNavigate: (route: AppRoute) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progressMap,
  unlockedTradeIds,
  isSignedIn,
  onSignIn,
  onNavigate,
}) => {
  const unlockedSet = new Set(unlockedTradeIds);
  const rows = TRADES.map((trade) => ({
    trade,
    stats: getTradeStats(trade, progressMap),
    isUnlocked: unlockedSet.has(trade.id),
  }));

  const totalCompleted = rows.reduce((s, r) => s + r.stats.completedChapters, 0);
  const totalCourses = rows.reduce((s, r) => s + r.stats.coursesRead, 0);
  const totalExercises = rows.reduce((s, r) => s + r.stats.exercisesDone, 0);
  const totalHomework = rows.reduce((s, r) => s + r.stats.homeworkSubmitted, 0);
  const totalQuizzes = rows.reduce((s, r) => s + r.stats.quizzesPassed, 0);
  const overallPercent = Math.round((totalCompleted / TOTAL_CHAPTERS) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
            Suivi de progression
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-2">
            Retrouvez l’état d’avancement de vos cours, exercices pratiques, devoirs et quiz sur les 10 métiers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-lg">
              <Cloud className="w-4 h-4 text-emerald-600" />
              Sauvegarde cloud synchronisée
            </span>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-800 bg-zinc-50 border border-zinc-200 hover:border-orange-300 hover:text-orange-700 px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <HardDrive className="w-4 h-4 text-orange-600" />
              Enregistré localement · Synchroniser
            </button>
          )}
        </div>
      </div>

      {/* Global Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 border border-zinc-200 rounded-2xl bg-zinc-50/60 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 mb-10">
        <div className="p-5">
          <p className="text-xs text-zinc-500">Global</p>
          <p className="font-mono text-2xl font-semibold text-orange-600 tabular-nums mt-1">
            {overallPercent}%
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-500">Cours lus</p>
          <p className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
            {totalCourses}/{TOTAL_CHAPTERS}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-500">Exercices faits</p>
          <p className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
            {totalExercises}/{TOTAL_CHAPTERS}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-500">Devoirs soumis</p>
          <p className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
            {totalHomework}/{TOTAL_CHAPTERS}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-500">Quiz réussis</p>
          <p className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
            {totalQuizzes}/{TOTAL_CHAPTERS}
          </p>
        </div>
      </div>

      {/* Per-trade clean tabular breakdown */}
      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-600">
                <th className="py-3.5 px-5">Formation</th>
                <th className="py-3.5 px-4 text-center">Cours</th>
                <th className="py-3.5 px-4 text-center">Exercices</th>
                <th className="py-3.5 px-4 text-center">Devoirs</th>
                <th className="py-3.5 px-4 text-center">Quiz</th>
                <th className="py-3.5 px-4 text-center">Moyenne</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-sm">
              {rows.map(({ trade, stats, isUnlocked }) => (
                <tr key={trade.id} className="hover:bg-orange-50/30 transition-colors">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3 min-w-[200px]">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          isUnlocked
                            ? 'bg-orange-50 text-orange-600'
                            : 'bg-zinc-100 text-zinc-400'
                        }`}
                      >
                        {isUnlocked ? (
                          <TradeIcon tradeId={trade.id} className="w-4 h-4" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-zinc-900">{trade.title}</p>
                        {isUnlocked ? (
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-24 h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  stats.isDiplomaUnlocked ? 'bg-emerald-600' : 'bg-orange-600'
                                }`}
                                style={{ width: `${stats.percent}%` }}
                              />
                            </div>
                            <span className="font-mono text-xs text-zinc-500 tabular-nums">
                              {stats.percent}%
                            </span>
                          </div>
                        ) : (
                          <p className="text-xs text-zinc-400 mt-0.5">Verrouillé</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center font-mono text-xs tabular-nums text-zinc-700">
                    {isUnlocked ? `${stats.coursesRead}/${stats.totalChapters}` : '—'}
                  </td>
                  <td className="py-4 px-4 text-center font-mono text-xs tabular-nums text-zinc-700">
                    {isUnlocked ? `${stats.exercisesDone}/${stats.totalChapters}` : '—'}
                  </td>
                  <td className="py-4 px-4 text-center font-mono text-xs tabular-nums text-zinc-700">
                    {isUnlocked ? `${stats.homeworkSubmitted}/${stats.totalChapters}` : '—'}
                  </td>
                  <td className="py-4 px-4 text-center font-mono text-xs tabular-nums text-zinc-700">
                    {isUnlocked ? `${stats.quizzesPassed}/${stats.totalChapters}` : '—'}
                  </td>
                  <td className="py-4 px-4 text-center font-mono text-xs tabular-nums text-zinc-900 font-medium">
                    {isUnlocked && stats.averageScore > 0 ? `${stats.averageScore}%` : '—'}
                  </td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    {!isUnlocked ? (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'subscription', preselectTradeId: trade.id })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-orange-600 cursor-pointer"
                      >
                        Débloquer
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : stats.isDiplomaUnlocked ? (
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'diplomas', tradeId: trade.id })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                      >
                        <Award className="w-4 h-4" />
                        Certificat de formation
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'trade', tradeId: trade.id })}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700 cursor-pointer"
                      >
                        {stats.completedChapters > 0 ? 'Reprendre' : 'Commencer'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {totalCompleted === 0 && (
        <div className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <p className="text-sm text-zinc-800">
              Vous n’avez encore validé aucun chapitre. Choisissez un métier dans le catalogue pour démarrer immédiatement votre premier cours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="px-4 py-2 rounded-lg bg-orange-600 text-white text-sm font-medium hover:bg-orange-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Voir les formations
          </button>
        </div>
      )}
    </div>
  );
};
