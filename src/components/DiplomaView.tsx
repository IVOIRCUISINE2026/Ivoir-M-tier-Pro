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

          {/* Printable Certificate Canvas — adapted from the royal-blue & gold reference */}
          <div className="print-only-diploma relative rounded-lg bg-white shadow-md overflow-hidden border border-amber-300/80">
            {/* Decorative SVG Background: Soft sky waves, corner ribbons, double gold frame & flourishes */}
            <svg
              viewBox="0 0 1000 707"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none select-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="certBlueDeep" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0a2e73" />
                  <stop offset="48%" stopColor="#0d5bb8" />
                  <stop offset="100%" stopColor="#062154" />
                </linearGradient>
                <linearGradient id="certBlueMid" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="50%" stopColor="#1d4ed8" />
                  <stop offset="100%" stopColor="#0c4a6e" />
                </linearGradient>
                <linearGradient id="certGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fde68a" />
                  <stop offset="38%" stopColor="#d4a017" />
                  <stop offset="68%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#92400e" />
                </linearGradient>
                <linearGradient id="certWaveSoft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.85" />
                  <stop offset="60%" stopColor="#eff6ff" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="certWaveBottom" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="#eff6ff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* White base */}
              <rect x="0" y="0" width="1000" height="707" fill="#ffffff" />

              {/* Subtle curved sky-blue background washes echoing reference */}
              <path
                d="M 0 0 L 470 0 C 310 120 140 230 0 430 Z"
                fill="url(#certWaveSoft)"
              />
              <path
                d="M 0 110 C 190 40 380 45 640 0 L 0 0 Z"
                fill="#e0f2fe"
                fillOpacity="0.45"
              />
              <path
                d="M 1000 707 L 520 707 C 700 590 850 470 1000 280 Z"
                fill="url(#certWaveBottom)"
              />
              <path
                d="M 1000 707 L 1000 460 C 890 560 760 645 620 707 Z"
                fill="#dbeafe"
                fillOpacity="0.65"
              />
              <path
                d="M 0 540 C 70 615 170 665 300 707 L 0 707 Z"
                fill="#dbeafe"
                fillOpacity="0.5"
              />

              {/* Subtle concentric guilloché arcs */}
              <circle cx="500" cy="353" r="290" fill="none" stroke="#bfdbfe" strokeWidth="1" strokeOpacity="0.35" />
              <circle cx="500" cy="353" r="325" fill="none" stroke="#bfdbfe" strokeWidth="0.75" strokeOpacity="0.25" />

              {/* Top-left royal-blue & gold ribbon sweep */}
              <path d="M 0 0 L 290 0 C 185 45 88 122 0 222 Z" fill="url(#certBlueDeep)" />
              <path d="M 0 152 C 78 96 155 48 258 0 L 236 0 C 142 44 68 88 0 138 Z" fill="url(#certGold)" />
              <path d="M 0 185 C 95 118 188 58 296 0 L 284 0 C 180 54 90 112 0 174 Z" fill="url(#certBlueMid)" />
              <path d="M 0 224 C 102 146 196 76 312 0 L 304 0 C 190 72 98 140 0 216 Z" fill="url(#certGold)" />

              {/* Bottom-right royal-blue & gold ribbon sweep */}
              <path d="M 1000 707 L 705 707 C 818 648 918 570 1000 475 Z" fill="url(#certBlueDeep)" />
              <path d="M 1000 548 C 915 612 830 662 732 707 L 752 707 C 844 664 925 616 1000 560 Z" fill="url(#certGold)" />
              <path d="M 1000 512 C 900 588 806 648 692 707 L 706 707 C 815 650 905 592 1000 524 Z" fill="url(#certBlueMid)" />
              <path d="M 1000 470 C 895 552 798 625 676 707 L 684 707 C 802 628 900 556 1000 478 Z" fill="url(#certGold)" />

              {/* Double outer gold & inner royal-blue frame */}
              <rect
                x="16"
                y="16"
                width="968"
                height="675"
                fill="none"
                stroke="url(#certGold)"
                strokeWidth="3"
              />
              <rect
                x="24"
                y="24"
                width="952"
                height="659"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="1"
                strokeOpacity="0.45"
              />

              {/* Top-right ornate gold corner flourish */}
              <g transform="translate(972, 28) scale(0.95)" fill="none" stroke="url(#certGold)" strokeWidth="2.5" strokeLinecap="round">
                <path d="M -52 0 C -26 0 -10 12 -4 34" />
                <path d="M 0 52 C 0 26 -12 10 -34 4" />
                <path d="M -18 18 C -26 6 -40 4 -44 12 C -48 20 -34 26 -24 20" fill="url(#certGold)" fillOpacity="0.35" />
                <path d="M -18 18 C -6 26 -4 40 -12 44 C -20 48 -26 34 -20 24" fill="url(#certGold)" fillOpacity="0.35" />
                <circle cx="-12" cy="12" r="4" fill="url(#certGold)" />
              </g>

              {/* Bottom-left ornate gold corner flourish */}
              <g transform="translate(28, 679) rotate(180) scale(0.95)" fill="none" stroke="url(#certGold)" strokeWidth="2.5" strokeLinecap="round">
                <path d="M -52 0 C -26 0 -10 12 -4 34" />
                <path d="M 0 52 C 0 26 -12 10 -34 4" />
                <path d="M -18 18 C -26 6 -40 4 -44 12 C -48 20 -34 26 -24 20" fill="url(#certGold)" fillOpacity="0.35" />
                <path d="M -18 18 C -6 26 -4 40 -12 44 C -20 48 -26 34 -20 24" fill="url(#certGold)" fillOpacity="0.35" />
                <circle cx="-12" cy="12" r="4" fill="url(#certGold)" />
              </g>
            </svg>

            {/* Foreground Certificate Content */}
            <div className="relative z-10 px-6 sm:px-14 pt-8 sm:pt-10 pb-8 sm:pb-10 text-center">
              {/* Top subtle Ivoir'Métier Pro institutional header */}
              <div className="flex items-center justify-between gap-4 text-[10px] sm:text-xs mb-2">
                <div className="text-left pl-6 sm:pl-12">
                  <p className="font-display font-bold text-[#0a2e73] tracking-tight">
                    Ivoir’<span className="text-orange-600">Métier</span> Pro
                  </p>
                  <p className="text-[9.5px] sm:text-[10.5px] text-slate-600">
                    Formation Professionnelle · Côte d’Ivoire
                  </p>
                </div>
                <div className="text-right pr-2 sm:pr-6 font-mono text-[9.5px] sm:text-[10.5px] text-slate-600">
                  <p className="text-slate-500">N° de certificat</p>
                  <p className="font-semibold text-[#0a2e73] tabular-nums">
                    {stats.isDiplomaUnlocked ? serialCode : 'APERÇU NON VALIDÉ'}
                  </p>
                </div>
              </div>

              {/* Centerpiece Graduation Cap + Golden Laurel Wreath + Arc of Stars */}
              <div className="flex justify-center -mb-1 sm:-mb-2">
                <svg
                  viewBox="0 0 280 98"
                  className="w-48 sm:w-64 h-auto"
                  role="img"
                  aria-label="Toque académique et couronne de laurier dorée"
                >
                  <defs>
                    <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1e40af" />
                      <stop offset="55%" stopColor="#0a2e73" />
                      <stop offset="100%" stopColor="#061d4a" />
                    </linearGradient>
                    <linearGradient id="capTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#1d4ed8" />
                      <stop offset="100%" stopColor="#0a2e73" />
                    </linearGradient>
                    <linearGradient id="laurelGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="45%" stopColor="#eab308" />
                      <stop offset="100%" stopColor="#92400e" />
                    </linearGradient>
                  </defs>

                  {/* Arc of 7 golden stars above the cap */}
                  {[
                    { x: 96, y: 26, s: 0.72 },
                    { x: 109, y: 17, s: 0.78 },
                    { x: 124, y: 11, s: 0.86 },
                    { x: 140, y: 9, s: 0.96 },
                    { x: 156, y: 11, s: 0.86 },
                    { x: 171, y: 17, s: 0.78 },
                    { x: 184, y: 26, s: 0.72 },
                  ].map((st, idx) => (
                    <polygon
                      key={idx}
                      transform={`translate(${st.x}, ${st.y}) scale(${st.s})`}
                      points="0,-6 1.8,-1.8 6,-1.8 2.6,1 3.9,5.5 0,2.8 -3.9,5.5 -2.6,1 -6,-1.8 -1.8,-1.8"
                      fill="url(#laurelGold)"
                    />
                  ))}

                  {/* Left Golden Laurel Branch */}
                  <g fill="url(#laurelGold)" stroke="#92400e" strokeWidth="0.3">
                    <path d="M 108 90 C 82 80 70 55 78 24" fill="none" stroke="url(#laurelGold)" strokeWidth="2.2" strokeLinecap="round" />
                    <ellipse cx="75" cy="34" rx="8" ry="3.2" transform="rotate(-50 75 34)" />
                    <ellipse cx="85" cy="40" rx="7.5" ry="3" transform="rotate(15 85 40)" />
                    <ellipse cx="72" cy="50" rx="8.5" ry="3.4" transform="rotate(-35 72 50)" />
                    <ellipse cx="85" cy="56" rx="8" ry="3.2" transform="rotate(28 85 56)" />
                    <ellipse cx="76" cy="67" rx="8.5" ry="3.4" transform="rotate(-18 76 67)" />
                    <ellipse cx="91" cy="71" rx="8" ry="3.2" transform="rotate(42 91 71)" />
                    <ellipse cx="87" cy="81" rx="8.5" ry="3.4" transform="rotate(6 87 81)" />
                    <ellipse cx="101" cy="83" rx="7.5" ry="3" transform="rotate(55 101 83)" />
                  </g>

                  {/* Right Golden Laurel Branch (mirrored) */}
                  <g transform="translate(280, 0) scale(-1, 1)" fill="url(#laurelGold)" stroke="#92400e" strokeWidth="0.3">
                    <path d="M 108 90 C 82 80 70 55 78 24" fill="none" stroke="url(#laurelGold)" strokeWidth="2.2" strokeLinecap="round" />
                    <ellipse cx="75" cy="34" rx="8" ry="3.2" transform="rotate(-50 75 34)" />
                    <ellipse cx="85" cy="40" rx="7.5" ry="3" transform="rotate(15 85 40)" />
                    <ellipse cx="72" cy="50" rx="8.5" ry="3.4" transform="rotate(-35 72 50)" />
                    <ellipse cx="85" cy="56" rx="8" ry="3.2" transform="rotate(28 85 56)" />
                    <ellipse cx="76" cy="67" rx="8.5" ry="3.4" transform="rotate(-18 76 67)" />
                    <ellipse cx="91" cy="71" rx="8" ry="3.2" transform="rotate(42 91 71)" />
                    <ellipse cx="87" cy="81" rx="8.5" ry="3.4" transform="rotate(6 87 81)" />
                    <ellipse cx="101" cy="83" rx="7.5" ry="3" transform="rotate(55 101 83)" />
                  </g>

                  {/* Graduation Cap Base */}
                  <path
                    d="M 111 54 L 111 72 C 111 81 169 81 169 72 L 169 54 Z"
                    fill="url(#capGrad)"
                    stroke="#061d4a"
                    strokeWidth="0.8"
                  />
                  {/* Graduation Cap Mortarboard Diamond */}
                  <polygon
                    points="140,26 196,46 140,65 84,46"
                    fill="url(#capTopGrad)"
                    stroke="#93c5fd"
                    strokeWidth="0.8"
                  />
                  {/* Center gold button */}
                  <ellipse cx="140" cy="45" rx="4.5" ry="2.2" fill="url(#laurelGold)" />
                  {/* Golden Tassel */}
                  <path d="M 140 45 L 181 51 L 181 74" fill="none" stroke="url(#laurelGold)" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="181" cy="74" r="3.2" fill="#facc15" />
                  <path d="M 178 76 L 184 76 L 186 89 L 176 89 Z" fill="url(#laurelGold)" />
                </svg>
              </div>

              {/* Main Serif Title: CERTIFICAT */}
              <h2 className="font-cert-title text-4xl sm:text-6xl font-extrabold tracking-[0.06em] text-[#0a2e73] leading-none drop-shadow-xs">
                CERTIFICAT
              </h2>

              {/* Divider "— DE —" */}
              <div className="flex items-center justify-center gap-3 my-1.5 sm:my-2">
                <span className="h-[1.5px] w-14 sm:w-24 bg-[#0a2e73]" />
                <span className="font-cert-title text-sm sm:text-lg font-bold tracking-[0.2em] text-[#0a2e73]">
                  DE
                </span>
                <span className="h-[1.5px] w-14 sm:w-24 bg-[#0a2e73]" />
              </div>

              {/* Royal Blue & Gold Ribbon Banner: FORMATION */}
              <div className="relative mx-auto max-w-[340px] sm:max-w-[460px] mb-5 sm:mb-6">
                <svg
                  viewBox="0 0 460 66"
                  className="w-full h-auto drop-shadow-sm"
                  role="img"
                  aria-label="Ruban doré et bleu Formation"
                >
                  <defs>
                    <linearGradient id="ribBlue" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1d74e8" />
                      <stop offset="50%" stopColor="#0a47a8" />
                      <stop offset="100%" stopColor="#062666" />
                    </linearGradient>
                    <linearGradient id="ribGold" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#b45309" />
                      <stop offset="25%" stopColor="#fde047" />
                      <stop offset="55%" stopColor="#d97706" />
                      <stop offset="80%" stopColor="#fde047" />
                      <stop offset="100%" stopColor="#92400e" />
                    </linearGradient>
                  </defs>

                  {/* Left ribbon tail */}
                  <polygon points="8,14 68,14 68,58 8,58 28,36" fill="#06317c" stroke="url(#ribGold)" strokeWidth="2.5" strokeLinejoin="round" />
                  {/* Right ribbon tail */}
                  <polygon points="452,14 392,14 392,58 452,58 432,36" fill="#06317c" stroke="url(#ribGold)" strokeWidth="2.5" strokeLinejoin="round" />
                  {/* Folds */}
                  <polygon points="56,50 68,58 68,50" fill="#021438" />
                  <polygon points="404,50 392,58 392,50" fill="#021438" />
                  {/* Main curved banner */}
                  <path
                    d="M 52 8 Q 230 0 408 8 L 408 50 Q 230 42 52 50 Z"
                    fill="url(#ribBlue)"
                    stroke="url(#ribGold)"
                    strokeWidth="3.2"
                  />
                  {/* Subtle inner gloss */}
                  <path
                    d="M 60 13 Q 230 6 400 13 L 400 22 Q 230 16 60 22 Z"
                    fill="#93c5fd"
                    fillOpacity="0.22"
                  />
                  {/* Left gold star */}
                  <polygon
                    transform="translate(88, 28) scale(1.35)"
                    points="0,-6 1.8,-1.8 6,-1.8 2.6,1 3.9,5.5 0,2.8 -3.9,5.5 -2.6,1 -6,-1.8 -1.8,-1.8"
                    fill="#fde047"
                    stroke="#b45309"
                    strokeWidth="0.4"
                  />
                  {/* Right gold star */}
                  <polygon
                    transform="translate(372, 28) scale(1.35)"
                    points="0,-6 1.8,-1.8 6,-1.8 2.6,1 3.9,5.5 0,2.8 -3.9,5.5 -2.6,1 -6,-1.8 -1.8,-1.8"
                    fill="#fde047"
                    stroke="#b45309"
                    strokeWidth="0.4"
                  />
                  {/* Banner Text */}
                  <text
                    x="230"
                    y="36"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="26"
                    fontWeight="700"
                    letterSpacing="4.5"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    FORMATION
                  </text>
                </svg>
              </div>

              {/* Presentation line */}
              <p className="font-cert-title text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#0a2e73] uppercase mb-3 sm:mb-4">
                Ce certificat est fièrement décerné à
              </p>

              {/* Learner Name above signature rule */}
              <div className="max-w-xl mx-auto mb-4 sm:mb-5">
                <p className="font-cert-serif text-3xl sm:text-4xl font-bold text-[#0a2e73] pb-1.5 border-b-[1.5px] border-[#0a2e73] px-4 break-words">
                  {displayName}
                </p>
              </div>

              {/* French Recognition Copy — adapted to the previous certificate */}
              <p className="font-cert-serif italic text-base sm:text-lg text-[#0f295c] leading-relaxed max-w-2xl mx-auto">
                en reconnaissance de votre travail acharné, de votre engagement et de la réussite complète de la formation{' '}
                <strong className="font-bold not-italic text-[#0a2e73]">
                  « {trade.title} »
                </strong>{' '}
                ({stats.completedChapters}/{stats.totalChapters} chapitres illustrés, exercices pratiques, devoirs corrigés et quiz validés).
              </p>

              {/* Subtle adapted metrics strip */}
              <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] sm:text-xs text-slate-600 border-y border-blue-200/80 py-1.5 px-5 bg-white/75 rounded-full">
                <span>
                  Chapitres :{' '}
                  <strong className="font-mono text-[#0a2e73] tabular-nums">
                    {stats.completedChapters}/{stats.totalChapters}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-amber-500">•</span>
                <span>
                  Moyenne quiz :{' '}
                  <strong className="font-mono text-orange-600 tabular-nums">
                    {stats.isDiplomaUnlocked ? `${averageScore}%` : 'En attente'}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-amber-500">•</span>
                <span>
                  Contact :{' '}
                  <strong className="font-mono text-[#0a2e73]">00225 0704002387</strong>
                </span>
              </div>

              {/* Bottom Signature Row: Date | Gold/Blue Book Seal | Authorized Signature */}
              <div className="mt-5 sm:mt-7 grid grid-cols-3 items-end gap-3 sm:gap-6 max-w-3xl mx-auto">
                {/* Left: Date */}
                <div className="text-center pb-2 sm:pb-4">
                  <p className="font-cert-serif text-sm sm:text-base font-semibold text-[#0a2e73] min-h-[1.5rem] flex items-end justify-center pb-1">
                    {stats.isDiplomaUnlocked ? issuedDate : '—'}
                  </p>
                  <div className="h-[1.5px] w-full bg-[#0a2e73]" />
                  <p className="font-cert-serif text-xs sm:text-sm font-semibold text-[#0a2e73] mt-1">
                    Date
                  </p>
                </div>

                {/* Center: Ornate Gold & Royal-Blue Open Book Seal */}
                <div className="flex justify-center">
                  <svg
                    viewBox="0 0 150 155"
                    className="w-24 sm:w-32 h-auto"
                    role="img"
                    aria-label="Sceau officiel doré et bleu Ivoir'Métier Pro"
                  >
                    <defs>
                      <linearGradient id="sealGold" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fef08a" />
                        <stop offset="40%" stopColor="#d97706" />
                        <stop offset="70%" stopColor="#facc15" />
                        <stop offset="100%" stopColor="#92400e" />
                      </linearGradient>
                      <linearGradient id="sealBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1d74e8" />
                        <stop offset="55%" stopColor="#0a47a8" />
                        <stop offset="100%" stopColor="#062154" />
                      </linearGradient>
                    </defs>

                    {/* Twin ribbon tails pointing down */}
                    <polygon points="56,96 72,102 52,150 40,136 26,142" fill="url(#sealBlue)" stroke="url(#sealGold)" strokeWidth="2" strokeLinejoin="round" />
                    <polygon points="94,96 78,102 98,150 110,136 124,142" fill="url(#sealBlue)" stroke="url(#sealGold)" strokeWidth="2" strokeLinejoin="round" />

                    {/* Outer Left Golden Laurel Wreath */}
                    <g fill="url(#sealGold)" stroke="#92400e" strokeWidth="0.35">
                      <path d="M 60 110 C 26 98 18 62 34 26" fill="none" stroke="url(#sealGold)" strokeWidth="2.5" strokeLinecap="round" />
                      <ellipse cx="32" cy="34" rx="7" ry="3.2" transform="rotate(-55 32 34)" />
                      <ellipse cx="26" cy="48" rx="7.5" ry="3.2" transform="rotate(-35 26 48)" />
                      <ellipse cx="24" cy="63" rx="7.5" ry="3.2" transform="rotate(-12 24 63)" />
                      <ellipse cx="27" cy="78" rx="7.5" ry="3.2" transform="rotate(14 27 78)" />
                      <ellipse cx="35" cy="92" rx="7.5" ry="3.2" transform="rotate(36 35 92)" />
                      <ellipse cx="48" cy="102" rx="7" ry="3" transform="rotate(52 48 102)" />
                    </g>

                    {/* Outer Right Golden Laurel Wreath */}
                    <g transform="translate(150, 0) scale(-1, 1)" fill="url(#sealGold)" stroke="#92400e" strokeWidth="0.35">
                      <path d="M 60 110 C 26 98 18 62 34 26" fill="none" stroke="url(#sealGold)" strokeWidth="2.5" strokeLinecap="round" />
                      <ellipse cx="32" cy="34" rx="7" ry="3.2" transform="rotate(-55 32 34)" />
                      <ellipse cx="26" cy="48" rx="7.5" ry="3.2" transform="rotate(-35 26 48)" />
                      <ellipse cx="24" cy="63" rx="7.5" ry="3.2" transform="rotate(-12 24 63)" />
                      <ellipse cx="27" cy="78" rx="7.5" ry="3.2" transform="rotate(14 27 78)" />
                      <ellipse cx="35" cy="92" rx="7.5" ry="3.2" transform="rotate(36 35 92)" />
                      <ellipse cx="48" cy="102" rx="7" ry="3" transform="rotate(52 48 102)" />
                    </g>

                    {/* Gold & Royal-Blue Medallion */}
                    <circle cx="75" cy="63" r="40" fill="url(#sealGold)" />
                    <circle cx="75" cy="63" r="34" fill="url(#sealBlue)" stroke="#fef08a" strokeWidth="1.2" />

                    {/* Inner mini golden laurel ring */}
                    <circle cx="75" cy="63" r="28" fill="none" stroke="#fde047" strokeWidth="1.2" strokeDasharray="4 3" />

                    {/* Open White Book Emblem */}
                    <g transform="translate(75, 62)">
                      <path d="M 0 -10 C -8 -15 -19 -14 -21 -11 L -21 12 C -17 9 -8 9 0 14 Z" fill="#f8fafc" stroke="#1e3a8a" strokeWidth="0.9" />
                      <path d="M 0 -10 C 8 -15 19 -14 21 -11 L 21 12 C 17 9 8 9 0 14 Z" fill="#e2e8f0" stroke="#1e3a8a" strokeWidth="0.9" />
                      {/* Lines on pages */}
                      <g stroke="#64748b" strokeWidth="1.1" strokeLinecap="round">
                        <line x1="-16" y1="-5" x2="-4" y2="-4" />
                        <line x1="-16" y1="0" x2="-4" y2="1" />
                        <line x1="-16" y1="5" x2="-4" y2="6" />
                        <line x1="4" y1="-4" x2="16" y2="-5" />
                        <line x1="4" y1="1" x2="16" y2="0" />
                        <line x1="4" y1="6" x2="16" y2="5" />
                      </g>
                    </g>
                  </svg>
                </div>

                {/* Right: Authorized Signature */}
                <div className="text-center pb-2 sm:pb-4">
                  <p className="font-cert-script text-xl sm:text-3xl text-[#0a2e73] min-h-[1.5rem] flex items-end justify-center pb-0.5 leading-none">
                    Jean Cyrille Ahoret
                  </p>
                  <div className="h-[1.5px] w-full bg-[#0a2e73]" />
                  <p className="font-cert-serif text-xs sm:text-sm font-semibold text-[#0a2e73] mt-1">
                    Signature autorisée
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-slate-500">
                    Conception & Direction Pédagogique
                  </p>
                </div>
              </div>

              {/* Lock overlay notice ONLY if not yet unlocked (non-destructive, preview stays legible) */}
              {!stats.isDiplomaUnlocked && (
                <div className="no-print mt-6 rounded-xl border border-orange-200 bg-orange-50/95 p-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
