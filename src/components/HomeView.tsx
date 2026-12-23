import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  LogOut,
  PenLine,
  Search,
} from 'lucide-react';
import { HERO_IMAGE, TOTAL_CHAPTERS, TRADES } from '../data/curriculum';
import { AppRoute, ChapterProgress, TradeCategory, TradeId } from '../types/curriculum';
import { getTradeStats } from '../lib/progressUtils';
import { TradeIcon } from './TradeIcon';

interface HomeViewProps {
  progressMap: Record<string, ChapterProgress>;
  unlockedTradeIds: TradeId[];
  onNavigate: (route: AppRoute) => void;
  onSignOut: () => void;
  learnerLabel?: string;
}

const CATEGORIES: Array<'Tous' | TradeCategory> = [
  'Tous',
  'Technique',
  'Artisanat & Services',
  'Numérique & Gestion',
];

export const HomeView: React.FC<HomeViewProps> = ({
  progressMap,
  unlockedTradeIds,
  onNavigate,
  onSignOut,
  learnerLabel,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Tous' | TradeCategory>('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const unlockedSet = useMemo(() => new Set(unlockedTradeIds), [unlockedTradeIds]);

  const filteredTrades = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TRADES.filter((trade) => {
      const catMatch = selectedCategory === 'Tous' || trade.category === selectedCategory;
      const textMatch =
        !q ||
        trade.title.toLowerCase().includes(q) ||
        trade.description.toLowerCase().includes(q) ||
        trade.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const totalCompletedChapters = useMemo(
    () =>
      TRADES.reduce(
        (sum, t) => sum + getTradeStats(t, progressMap).completedChapters,
        0,
      ),
    [progressMap],
  );

  const unlockedDiplomas = useMemo(
    () =>
      TRADES.filter((t) => getTradeStats(t, progressMap).isDiplomaUnlocked).length,
    [progressMap],
  );

  const scrollToCatalog = () => {
    document.getElementById('catalogue-metiers')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* Hero Split — echoes the reference poster energy in refined orange & white */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-orange-600 mb-3">
              Formations professionnelles en ligne · Côte d’Ivoire
            </p>
            <h1
              className="font-display text-zinc-900 font-bold tracking-tight leading-[1.08] mb-5"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.75rem)', textWrap: 'balance' }}
            >
              Apprendre un métier concret, pas à pas.
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl mb-8">
              Dix parcours professionnels complets sur <strong className="font-semibold text-zinc-900">Ivoir’Métier Pro</strong> : chapitres illustrés, exercices pratiques, devoirs avec corrigés, quiz de validation et certificat de formation officiel à la clé.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
              >
                Voir les cours
                <ArrowRight className="w-4 h-4" />
              </button>
              {unlockedTradeIds.length < TRADES.length ? (
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'subscription' })}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-orange-300 bg-orange-50 text-orange-800 text-sm font-semibold hover:bg-orange-100 transition-colors cursor-pointer"
                >
                  Débloquer d’autres métiers
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'diplomas' })}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-zinc-200 bg-white text-zinc-800 text-sm font-medium hover:bg-zinc-50 hover:border-zinc-300 transition-colors cursor-pointer"
                >
                  Voir mon certificat de formation
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Apprenants ivoiriens en atelier de formation solaire et électricité"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-orange-50 to-zinc-100 flex flex-col items-center justify-center p-8 text-center">
                  <Award className="w-12 h-12 text-orange-600 mb-3" />
                  <p className="font-display text-lg font-semibold text-zinc-900">
                    Ivoir’Métier Pro
                  </p>
                  <p className="text-sm text-zinc-600">
                    Centre de formation professionnelle en ligne
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-orange-200 mb-1">
                  Conception · Jean Cyrille Ahoret
                </p>
                <p className="text-sm sm:text-base font-medium text-white">
                  {unlockedTradeIds.length}/{TRADES.length} métier{unlockedTradeIds.length > 1 ? 's' : ''} débloqué{unlockedTradeIds.length > 1 ? 's' : ''} sur votre compte
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip directly below hero split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-zinc-200 rounded-2xl bg-zinc-50/70 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-900 tabular-nums">
              {TRADES.length}
            </p>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1">Métiers certifiants</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-900 tabular-nums">
              {TOTAL_CHAPTERS}
            </p>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1">Chapitres illustrés</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-orange-600 tabular-nums">
              {totalCompletedChapters}/{TOTAL_CHAPTERS}
            </p>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1">Chapitres validés</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-900 tabular-nums">
              {unlockedDiplomas}
            </p>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1">
              Certificat{unlockedDiplomas > 1 ? 's' : ''} de formation débloqué{unlockedDiplomas > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </section>

      {/* Catalog of 10 trades — structured cleanly after the reference image */}
      <section
        id="catalogue-metiers"
        className="border-t border-zinc-200 bg-zinc-50/60 py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                Catalogue des 10 formations
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 mt-2">
                Choisissez un métier pour ouvrir ses 10 chapitres progressifs, exercices pratiques, devoirs corrigés et quiz.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Interactive search input */}
              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un métier..."
                  aria-label="Rechercher un métier"
                  className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm rounded-lg border border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                />
              </div>

              {/* Interactive segmented category filter */}
              <div className="flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg overflow-x-auto">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Crisp reference-inspired stacked list inside a clean bordered sheet */}
          <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden divide-y divide-zinc-200">
            {filteredTrades.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-sm text-zinc-600 mb-3">
                  Aucun métier ne correspond à « {searchQuery} ».
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Tous');
                  }}
                  className="text-sm font-medium text-orange-600 hover:text-orange-700 cursor-pointer"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              filteredTrades.map((trade) => {
                const stats = getTradeStats(trade, progressMap);
                const isUnlocked = unlockedSet.has(trade.id);
                return (
                  <button
                    key={trade.id}
                    type="button"
                    onClick={() =>
                      isUnlocked
                        ? onNavigate({ page: 'trade', tradeId: trade.id })
                        : onNavigate({ page: 'subscription', preselectTradeId: trade.id })
                    }
                    className={`w-full text-left px-5 sm:px-7 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors cursor-pointer group focus-visible:outline-none ${
                      isUnlocked
                        ? 'hover:bg-orange-50/50 focus-visible:bg-orange-50'
                        : 'bg-zinc-50/50 hover:bg-orange-50/30'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-4 min-w-0">
                      <span className="font-mono text-xs font-semibold text-zinc-400 tabular-nums w-6 shrink-0 pt-2 sm:pt-0">
                        {String(trade.order).padStart(2, '0')}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isUnlocked
                            ? 'bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white'
                            : 'bg-zinc-200 text-zinc-500'
                        }`}
                      >
                        {isUnlocked ? (
                          <TradeIcon tradeId={trade.id} className="w-5 h-5" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <h3
                            className={`font-display text-base sm:text-lg font-semibold transition-colors ${
                              isUnlocked
                                ? 'text-zinc-900 group-hover:text-orange-700'
                                : 'text-zinc-700 group-hover:text-zinc-900'
                            }`}
                          >
                            {trade.title}
                          </h3>
                          <span className="text-xs text-zinc-500">
                            {trade.category} · {trade.chapters.length} chapitres · {trade.duration}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-600 mt-1 line-clamp-1">
                          {trade.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-5 pl-10 md:pl-0 shrink-0">
                      {isUnlocked && stats.completedChapters > 0 && (
                        <div className="flex items-center gap-2.5">
                          <div className="w-20 h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                stats.isDiplomaUnlocked ? 'bg-emerald-600' : 'bg-orange-600'
                              }`}
                              style={{ width: `${stats.percent}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs text-zinc-600 tabular-nums">
                            {stats.completedChapters}/{stats.totalChapters}
                          </span>
                        </div>
                      )}

                      {!isUnlocked ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 whitespace-nowrap shrink-0">
                          <Lock className="w-3.5 h-3.5" />
                          Verrouillé
                        </span>
                      ) : stats.isDiplomaUnlocked ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          Certifié
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-orange-700 whitespace-nowrap shrink-0">
                          Débloqué
                        </span>
                      )}

                      <span
                        className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                          isUnlocked
                            ? 'text-zinc-900 group-hover:text-orange-600'
                            : 'text-orange-600 group-hover:text-orange-700'
                        }`}
                      >
                        {!isUnlocked
                          ? 'Débloquer'
                          : stats.completedChapters > 0 && !stats.isDiplomaUnlocked
                            ? 'Continuer'
                            : stats.isDiplomaUnlocked
                              ? 'Voir certificat'
                              : 'Ouvrir'}
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 4-step certification pathway */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
            Un parcours clair jusqu’au certificat de formation
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 mt-2">
            Chaque chapitre validé débloque automatiquement le chapitre suivant. La validation complète du métier délivre votre certificat de formation officiel.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: '01',
              icon: BookOpen,
              title: 'Cours & schémas détaillés',
              desc: 'Lisez les notions clés et explorez les photos annotées et schémas techniques interactifs.',
            },
            {
              num: '02',
              icon: ClipboardCheck,
              title: 'Exercice pratique',
              desc: 'Validez chaque étape terrain et notez vos observations d’atelier dans votre carnet.',
            },
            {
              num: '03',
              icon: PenLine,
              title: 'Devoir & corrigé officiel',
              desc: 'Rédigez votre réponse à un cas réel puis comparez-la au corrigé détaillé et critères.',
            },
            {
              num: '04',
              icon: Award,
              title: 'Quiz & certificat de formation',
              desc: 'Réussissez le quiz (67 % minimum) sur chaque chapitre pour débloquer le certificat de formation Ivoir’Métier Pro.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="p-6 rounded-2xl border border-zinc-200 bg-white flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-400 tabular-nums">
                    {item.num}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-zinc-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Déconnexion option at the bottom of the Formations section */}
        <div className="mt-12 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-zinc-600">
            <p className="font-medium text-zinc-900">
              {learnerLabel ? `Connecté : ${learnerLabel}` : 'Session active'}
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">
              Votre progression et vos certificats de formation restent enregistrés lors de votre déconnexion.
            </p>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-300 bg-white text-sm font-semibold text-zinc-800 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </section>
    </div>
  );
};
