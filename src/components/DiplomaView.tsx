import React, { useMemo, useState } from 'react';
import { ArrowRight, Award, Check, Copy, Lock, Printer } from 'lucide-react';
import { TRADES } from '../data/curriculum';
import { AppRoute, ChapterProgress, DiplomaRecord, TradeId } from '../types/curriculum';
import {
  formatFrenchDate,
  generateCertificateCode,
  getTradeStats,
} from '../lib/progressUtils';
import { TradeIcon } from './TradeIcon';

interface DiplomaViewProps {
  selectedTradeId?: TradeId;
  unlockedTradeIds: TradeId[];
  progressMap: Record<string, ChapterProgress>;
  diplomas: Record<string, DiplomaRecord>;
  learnerName: string;
  onChangeLearnerName: (name: string) => void;
  onIssueDiploma: (diploma: DiplomaRecord) => void;
  onNavigate: (route: AppRoute) => void;
}

export const DiplomaView: React.FC<DiplomaViewProps> = ({
  selectedTradeId,
  unlockedTradeIds,
  progressMap,
  diplomas,
  learnerName,
  onChangeLearnerName,
  onIssueDiploma,
  onNavigate,
}) => {
  const unlockedSet = useMemo(() => new Set(unlockedTradeIds), [unlockedTradeIds]);

  const tradeStates = useMemo(
    () =>
      TRADES.map((trade) => ({
        trade,
        stats: getTradeStats(trade, progressMap),
        issued: diplomas[trade.id],
        isSubscribed: unlockedSet.has(trade.id),
      })),
    [progressMap, diplomas, unlockedSet],
  );

  const firstUnlocked =
    tradeStates.find((t) => t.stats.isDiplomaUnlocked)?.trade.id ||
    tradeStates.find((t) => t.isSubscribed)?.trade.id;
  const [activeTradeId, setActiveTradeId] = useState<TradeId>(
    selectedTradeId || firstUnlocked || 'solaire',
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const activeEntry =
    tradeStates.find((t) => t.trade.id === activeTradeId) || tradeStates[0];
  const { trade, stats, issued, isSubscribed } = activeEntry;

  const displayName =
    issued?.learnerName || learnerName.trim() || 'Nom et Prénom du Lauréat';
  const serialCode =
    issued?.certificateCode ||
    generateCertificateCode(trade.code, `${displayName}-${trade.id}`);
  const averageScore = issued?.averageScore ?? stats.averageScore;
  const issuedDate = formatFrenchDate(issued?.issuedAt);

  const handleSaveAndIssue = () => {
    if (!stats.isDiplomaUnlocked) return;
    const cleanName = learnerName.trim() || 'Apprenant Ivoir’Métier Pro';
    onIssueDiploma({
      tradeId: trade.id,
      tradeTitle: trade.title,
      learnerName: cleanName,
      certificateCode: generateCertificateCode(trade.code, `${cleanName}-${trade.id}`),
      averageScore: stats.averageScore,
      chaptersCount: trade.chapters.length,
      issuedAt: new Date().toISOString(),
      status: 'issued',
    });
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(serialCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const unlockedCount = tradeStates.filter((t) => t.stats.isDiplomaUnlocked).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="no-print mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
            Certificats de formation Ivoir’Métier Pro
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 mt-2 max-w-2xl">
            Le certificat de formation officiel est délivré automatiquement dès que tous les cours, exercices pratiques, devoirs et quiz d’un métier sont validés.
          </p>
        </div>
        <div className="font-mono text-sm text-zinc-700 tabular-nums shrink-0">
          <span className="font-semibold text-orange-600">{unlockedCount}</span> / {TRADES.length}{' '}
          certificat{unlockedCount > 1 ? 's' : ''} de formation débloqué{unlockedCount > 1 ? 's' : ''}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Trade selector sidebar */}
        <aside className="no-print lg:col-span-4 bg-white border border-zinc-200 rounded-2xl overflow-hidden divide-y divide-zinc-200">
          {tradeStates.map(({ trade: t, stats: st }) => {
            const isSelected = t.id === activeTradeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTradeId(t.id)}
                className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isSelected ? 'bg-orange-50' : 'hover:bg-zinc-50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      st.isDiplomaUnlocked
                        ? 'bg-emerald-600 text-white'
                        : isSelected
                          ? 'bg-orange-600 text-white'
                          : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    <TradeIcon tradeId={t.id} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium truncate ${
                        isSelected ? 'text-orange-950' : 'text-zinc-900'
                      }`}
                    >
                      {t.title}
                    </p>
                    <p className="text-xs text-zinc-500 font-mono tabular-nums">
                      {st.completedChapters}/{st.totalChapters} chapitres
                    </p>
                  </div>
                </div>
                {st.isDiplomaUnlocked ? (
                  <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-zinc-300 shrink-0" />
                )}
              </button>
            );
          })}
        </aside>

        {/* Main Diploma Stage */}
        <div className="lg:col-span-8 space-y-6">
          {/* Controls bar */}
          <div className="no-print bg-zinc-50 border border-zinc-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex-1 min-w-0">
              <label
                htmlFor="diploma-learner-name"
                className="block text-xs font-semibold text-zinc-700 mb-1.5"
              >
                Nom et prénom inscrits sur le certificat de formation
              </label>
              <input
                id="diploma-learner-name"
                type="text"
                maxLength={120}
                disabled={Boolean(issued)}
                value={issued ? issued.learnerName : learnerName}
                onChange={(e) => onChangeLearnerName(e.target.value)}
                placeholder="Ex. Kouassi Aya Mariam"
                className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 disabled:bg-zinc-100 disabled:text-zinc-600"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {stats.isDiplomaUnlocked && !issued && (
                <button
                  type="button"
                  onClick={handleSaveAndIssue}
                  className="px-4 py-2.5 rounded-lg bg-zinc-900 text-white text-xs sm:text-sm font-semibold hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Émettre mon certificat
                </button>
              )}
              <button
                type="button"
                disabled={!stats.isDiplomaUnlocked}
                onClick={() => window.print()}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  stats.isDiplomaUnlocked
                    ? 'bg-orange-600 text-white hover:bg-orange-700 cursor-pointer'
                    : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                }`}
              >
                <Printer className="w-4 h-4" />
                Imprimer / PDF
              </button>
            </div>
          </div>

          {/* Printable Certificate Canvas */}
          <div className="print-only-diploma relative rounded-2xl border-2 border-orange-600 bg-white p-3 sm:p-5 shadow-xs">
            <div className="border border-orange-200 rounded-xl p-6 sm:p-10 relative overflow-hidden">
              {/* Top orange institutional band */}
              <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-6 mb-8">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-zinc-900">
                    Ivoir’<span className="text-orange-600">Métier</span> Pro
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    Plateforme de Formations Professionnelles · Côte d’Ivoire
                  </p>
                </div>
                <div className="text-right font-mono text-xs text-zinc-500">
                  <p>N° de certificat</p>
                  <p className="text-zinc-900 font-semibold mt-0.5 tabular-nums">
                    {stats.isDiplomaUnlocked ? serialCode : 'APERÇU NON VALIDÉ'}
                  </p>
                </div>
              </div>

              {/* Main diploma prose */}
              <div className="text-center max-w-2xl mx-auto space-y-4">
                <p className="text-xs font-semibold text-orange-600 tracking-wider uppercase">
                  Certificat de Formation Officiel
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
                  {trade.title}
                </h2>
                <p className="text-sm text-zinc-600 pt-2">
                  Il est certifié que l’apprenant(e)
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 border-b border-zinc-300 pb-2 px-4 inline-block min-w-[260px]">
                  {displayName}
                </p>
                <p className="text-sm text-zinc-700 leading-relaxed pt-2">
                  a suivi et validé avec succès l’ensemble du programme officiel{' '}
                  <strong className="font-semibold text-zinc-900">
                    « {trade.title} »
                  </strong>{' '}
                  comprenant les {trade.chapters.length} chapitres de cours illustrés, les exercices pratiques, les devoirs corrigés ainsi que les quiz d’évaluation.
                </p>

                {/* Metrics row */}
                <div className="mt-8 grid grid-cols-3 gap-4 border-y border-zinc-200 py-4 text-xs sm:text-sm">
                  <div>
                    <p className="text-zinc-500 text-xs">Chapitres validés</p>
                    <p className="font-mono font-semibold text-zinc-900 tabular-nums mt-0.5">
                      {stats.completedChapters}/{stats.totalChapters}
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs">Moyenne quiz</p>
                    <p className="font-mono font-semibold text-orange-600 tabular-nums mt-0.5">
                      {stats.isDiplomaUnlocked ? `${averageScore}%` : 'En attente'}
                    </p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs">Date de délivrance</p>
                    <p className="font-medium text-zinc-900 mt-0.5">
                      {stats.isDiplomaUnlocked ? issuedDate : '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer signature + official seal */}
              <div className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="flex items-center gap-4">
                  {/* Clean crisp geometric SVG seal */}
                  <svg
                    viewBox="0 0 80 80"
                    className="w-16 h-16 shrink-0"
                    role="img"
                    aria-label="Sceau officiel Ivoir'Métier Pro"
                  >
                    <circle cx="40" cy="40" r="36" fill="#fff7ed" stroke="#ea580c" strokeWidth="2.5" />
                    <circle cx="40" cy="40" r="29" fill="none" stroke="#ea580c" strokeWidth="1" strokeDasharray="3 2" />
                    <text x="40" y="36" textAnchor="middle" fill="#c2410c" fontSize="9" fontWeight="700">
                      IVOIR’MÉTIER
                    </text>
                    <text x="40" y="48" textAnchor="middle" fill="#18181b" fontSize="10" fontWeight="700">
                      PRO
                    </text>
                    <text x="40" y="59" textAnchor="middle" fill="#71717a" fontSize="6.5" fontWeight="600">
                      CERTIFIÉ
                    </text>
                  </svg>
                  <div className="text-xs text-zinc-600">
                    <p className="font-semibold text-zinc-900">Contact officiel</p>
                    <p className="font-mono mt-0.5">00225 0704002387</p>
                    <p className="mt-0.5">
                      {stats.isDiplomaUnlocked
                        ? 'Statut : Validé'
                        : 'Aperçu · Formation en cours'}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right">
                  <p className="font-display text-lg font-semibold text-zinc-900 italic">
                    Jean Cyrille Ahoret
                  </p>
                  <div className="h-px w-48 sm:ml-auto bg-zinc-400 my-1.5" />
                  <p className="text-xs text-zinc-600">
                    Conception & Direction Pédagogique
                  </p>
                </div>
              </div>

              {/* Lock overlay notice ONLY if not yet unlocked (non-destructive, preview stays legible) */}
              {!stats.isDiplomaUnlocked && (
                <div className="no-print mt-8 rounded-xl border border-orange-200 bg-orange-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Lock className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold text-zinc-900">
                        {isSubscribed
                          ? 'Certificat de formation en attente de validation'
                          : 'Métier non débloqué'}
                      </p>
                      <p className="text-zinc-600 mt-0.5">
                        {isSubscribed
                          ? `Cours ${stats.coursesRead}/${stats.totalChapters} · Exercices ${stats.exercisesDone}/${stats.totalChapters} · Devoirs ${stats.homeworkSubmitted}/${stats.totalChapters} · Quiz ${stats.quizzesPassed}/${stats.totalChapters}`
                          : 'Souscrivez à ce métier via la page Abonnement (Wave) pour commencer la formation.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      isSubscribed
                        ? onNavigate({ page: 'trade', tradeId: trade.id })
                        : onNavigate({ page: 'subscription', preselectTradeId: trade.id })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-600 text-white text-xs font-semibold hover:bg-orange-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSubscribed ? 'Terminer le parcours' : 'Débloquer ce métier'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {stats.isDiplomaUnlocked && (
            <div className="no-print flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600 px-1">
              <span>
                Code unique de référence :{' '}
                <strong className="font-mono text-zinc-900">{serialCode}</strong>
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 font-medium text-orange-600 hover:text-orange-700 cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Code copié
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copier le code
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
