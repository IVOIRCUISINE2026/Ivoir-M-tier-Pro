import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Lock,
  LogIn,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { TRADES } from '../data/curriculum';
import { AccessCodeRecord, AppRoute, TradeId } from '../types/curriculum';
import {
  formatFcfa,
  redeemAccessCodes,
  WAVE_PAYMENT_NUMBER,
  WAVE_WA_PHONE,
} from '../lib/accessCodes';
import { TradeIcon } from './TradeIcon';

interface SubscriptionViewProps {
  preselectTradeId?: TradeId;
  unlockedTradeIds: TradeId[];
  accessCodes: AccessCodeRecord[];
  pricePerTradeFcfa: number;
  learnerName: string;
  onRedeemSuccess: (nextUnlocked: TradeId[], nextCodes: AccessCodeRecord[]) => void;
  onNavigate: (route: AppRoute) => void;
}

export const SubscriptionView: React.FC<SubscriptionViewProps> = ({
  preselectTradeId,
  unlockedTradeIds,
  accessCodes,
  pricePerTradeFcfa,
  learnerName,
  onRedeemSuccess,
  onNavigate,
}) => {
  const unlockedSet = useMemo(() => new Set(unlockedTradeIds), [unlockedTradeIds]);

  const [selectedTradeIds, setSelectedTradeIds] = useState<TradeId[]>(() => {
    if (preselectTradeId && !unlockedTradeIds.includes(preselectTradeId)) {
      return [preselectTradeId];
    }
    return [];
  });
  const [codeInput, setCodeInput] = useState('');
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);
  const [copiedWave, setCopiedWave] = useState(false);

  useEffect(() => {
    if (preselectTradeId && !unlockedSet.has(preselectTradeId)) {
      setSelectedTradeIds((prev) =>
        prev.includes(preselectTradeId) ? prev : [...prev, preselectTradeId],
      );
    }
  }, [preselectTradeId, unlockedSet]);

  const lockedTrades = useMemo(
    () => TRADES.filter((t) => !unlockedSet.has(t.id)),
    [unlockedSet],
  );

  const selectedTrades = useMemo(
    () => TRADES.filter((t) => selectedTradeIds.includes(t.id) && !unlockedSet.has(t.id)),
    [selectedTradeIds, unlockedSet],
  );

  const totalAmount = selectedTrades.length * pricePerTradeFcfa;

  const toggleTrade = (id: TradeId) => {
    if (unlockedSet.has(id)) return;
    setSelectedTradeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectAllLocked = () => {
    setSelectedTradeIds(lockedTrades.map((t) => t.id));
  };

  const handleClearSelection = () => {
    setSelectedTradeIds([]);
  };

  const handleCopyWave = async () => {
    try {
      await navigator.clipboard.writeText(WAVE_PAYMENT_NUMBER);
      setCopiedWave(true);
      setTimeout(() => setCopiedWave(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const whatsappMessage = useMemo(() => {
    const names =
      selectedTrades.length > 0
        ? selectedTrades.map((t) => `- ${t.title}`).join('\n')
        : '- (Préciser les métiers choisis)';
    const learnerLine = learnerName.trim() ? `Nom : ${learnerName.trim()}\n` : '';
    return (
      `Bonjour Ivoir'Métier Pro,\n` +
      `Je souhaite souscrire à un abonnement :\n` +
      learnerLine +
      `Métiers choisis (${selectedTrades.length}) :\n${names}\n` +
      `Montant total : ${formatFcfa(totalAmount)}\n` +
      `Paiement Wave envoyé au ${WAVE_PAYMENT_NUMBER}. Merci de m'envoyer mon code d'accès unique.`
    );
  }, [selectedTrades, learnerName, totalAmount]);

  const whatsappUrl = `https://wa.me/${WAVE_WA_PHONE}?text=${encodeURIComponent(whatsappMessage)}`;

  const handleEnterApp = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackError(null);
    setFeedbackSuccess(null);

    const result = redeemAccessCodes(
      codeInput,
      learnerName,
      accessCodes,
      unlockedTradeIds,
    );

    if (!result.ok) {
      setFeedbackError(result.error || 'Code d’accès invalide.');
      return;
    }

    onRedeemSuccess(result.unlockedTradeIds, result.updatedCodes);
    setCodeInput('');
    setSelectedTradeIds([]);

    const newlyUnlocked = result.unlockedTradeIds.filter((id) => !unlockedSet.has(id));
    if (result.error) {
      setFeedbackSuccess(
        `Accès validé avec ${result.appliedCodes.join(', ')}. ${result.error}`,
      );
      return;
    }

    if (newlyUnlocked.length === 1) {
      onNavigate({ page: 'trade', tradeId: newlyUnlocked[0] });
    } else {
      onNavigate({ page: 'home' });
    }
  };

  return (
    <div className="bg-zinc-50/60 min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-orange-600 mb-2">
              Abonnement · Paiement par Wave
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Choisissez vos métiers à débloquer
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 mt-2.5 leading-relaxed">
              Sélectionnez un ou plusieurs métiers ci-dessous, effectuez votre paiement Wave au{' '}
              <span className="font-mono font-semibold text-zinc-900">{WAVE_PAYMENT_NUMBER}</span>,
              puis saisissez votre code d’accès unique. Les métiers non payés restent automatiquement verrouillés.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {unlockedTradeIds.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigate({ page: 'home' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-900 hover:border-orange-300 hover:text-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Accéder à mes {unlockedTradeIds.length} métier{unlockedTradeIds.length > 1 ? 's' : ''}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Multi-select grid of the 10 trades */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-zinc-200 rounded-2xl px-5 py-4">
              <div className="text-sm text-zinc-700">
                <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                  {unlockedTradeIds.length}/{TRADES.length}
                </span>{' '}
                métier{unlockedTradeIds.length > 1 ? 's' : ''} déjà débloqué{unlockedTradeIds.length > 1 ? 's' : ''}
                <span className="mx-2 text-zinc-300" aria-hidden="true">·</span>
                Tarif :{' '}
                <span className="font-mono font-semibold text-orange-600 tabular-nums">
                  {formatFcfa(pricePerTradeFcfa)}
                </span>{' '}
                / métier
              </div>

              {lockedTrades.length > 0 && (
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={handleSelectAllLocked}
                    className="text-orange-600 hover:text-orange-700 whitespace-nowrap cursor-pointer"
                  >
                    Tout sélectionner
                  </button>
                  {selectedTrades.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearSelection}
                      className="text-zinc-500 hover:text-zinc-800 whitespace-nowrap cursor-pointer"
                    >
                      Effacer
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TRADES.map((trade) => {
                const isUnlocked = unlockedSet.has(trade.id);
                const isSelected = selectedTradeIds.includes(trade.id) && !isUnlocked;

                return (
                  <button
                    key={trade.id}
                    type="button"
                    disabled={isUnlocked}
                    onClick={() => toggleTrade(trade.id)}
                    className={`text-left p-4 rounded-2xl border transition-colors flex items-start gap-3.5 ${
                      isUnlocked
                        ? 'border-emerald-200 bg-emerald-50/40 cursor-default'
                        : isSelected
                          ? 'border-orange-500 bg-orange-50/70 ring-1 ring-orange-500/20 cursor-pointer'
                          : 'border-zinc-200 bg-white hover:border-orange-300 hover:bg-orange-50/20 cursor-pointer'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isUnlocked
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                            ? 'bg-orange-600 text-white'
                            : 'bg-orange-50 text-orange-600'
                      }`}
                    >
                      <TradeIcon tradeId={trade.id} className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-sm font-semibold text-zinc-900 leading-snug">
                          {trade.title}
                        </p>
                        {isUnlocked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <span
                            className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isSelected
                                ? 'bg-orange-600 border-orange-600 text-white'
                                : 'border-zinc-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-zinc-500 mt-1">
                        {trade.chapters.length} chapitres · {trade.duration}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between text-xs">
                        {isUnlocked ? (
                          <span className="font-semibold text-emerald-700">Débloqué</span>
                        ) : (
                          <>
                            <span className="inline-flex items-center gap-1 text-zinc-500">
                              <Lock className="w-3 h-3" />
                              {isSelected ? 'Sélectionné' : 'Verrouillé'}
                            </span>
                            <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                              {formatFcfa(pricePerTradeFcfa)}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Wave Payment + Access Code Entry */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            {/* Step 1: Wave Payment Summary */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-5">
              <div className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-4">
                <div>
                  <p className="text-xs font-semibold text-orange-600">Étape 1</p>
                  <h2 className="font-display text-lg font-bold text-zinc-900 mt-0.5">
                    Paiement par Wave
                  </h2>
                </div>
                <div className="text-right">
                  <p className="text-xs text-zinc-500">
                    {selectedTrades.length} métier{selectedTrades.length > 1 ? 's' : ''} choisi{selectedTrades.length > 1 ? 's' : ''}
                  </p>
                  <p className="font-mono text-xl font-bold text-orange-600 tabular-nums mt-0.5">
                    {formatFcfa(totalAmount)}
                  </p>
                </div>
              </div>

              {selectedTrades.length > 0 ? (
                <div className="bg-zinc-50 rounded-xl p-3.5 text-xs text-zinc-700 space-y-1">
                  <p className="font-semibold text-zinc-900 mb-1.5">Métiers sélectionnés :</p>
                  <ul className="space-y-1">
                    {selectedTrades.map((t) => (
                      <li key={t.id} className="flex items-center justify-between gap-2">
                        <span className="truncate">{t.title}</span>
                        <span className="font-mono text-zinc-500 tabular-nums shrink-0">
                          {formatFcfa(pricePerTradeFcfa)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-xs text-zinc-500 bg-zinc-50 rounded-xl px-3.5 py-3">
                  Cochez un ou plusieurs métiers dans la liste pour calculer automatiquement votre montant d’abonnement.
                </p>
              )}

              {/* Prominent Wave number box */}
              <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-orange-600 text-white flex items-center justify-center shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-orange-900">
                      Numéro de paiement Wave
                    </p>
                    <p className="font-mono text-lg font-bold text-zinc-900 tracking-wide tabular-nums">
                      {WAVE_PAYMENT_NUMBER}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyWave}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-orange-300 bg-white text-xs font-semibold text-orange-700 hover:bg-orange-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedWave ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Numéro copié
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copier le numéro
                      </>
                    )}
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Confirmer sur WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Step 2: Unique Access Code + "Entrée ici" */}
            <form
              onSubmit={handleEnterApp}
              className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4"
            >
              <div>
                <p className="text-xs font-semibold text-orange-600">Étape 2</p>
                <h2 className="font-display text-lg font-bold text-zinc-900 mt-0.5 flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-orange-600" />
                  Saisir votre code d’accès unique
                </h2>
                <p className="text-xs text-zinc-600 mt-1">
                  Après réception de votre ou vos codes d’accès uniques, saisissez-les ci-dessous (séparés par un espace ou une virgule si vous en avez plusieurs).
                </p>
              </div>

              {feedbackError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                  {feedbackError}
                </div>
              )}

              {feedbackSuccess && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-900">
                  {feedbackSuccess}
                </div>
              )}

              <div>
                <label
                  htmlFor="subscription-access-code"
                  className="block text-xs font-semibold text-zinc-700 mb-1.5"
                >
                  Code(s) d’accès unique(s)
                </label>
                <input
                  id="subscription-access-code"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value.toUpperCase());
                    if (feedbackError) setFeedbackError(null);
                  }}
                  placeholder="Saisissez votre code unique"
                  className="w-full px-3.5 py-3 rounded-xl border border-zinc-300 bg-white font-mono text-sm tracking-widest uppercase text-zinc-900 placeholder:normal-case placeholder:tracking-normal placeholder:font-sans placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Entrée ici
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-zinc-500 flex items-start gap-2 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                <span>
                  Seuls les métiers validés par votre code d’accès seront débloqués. Les autres formations restent automatiquement verrouillées.
                </span>
              </p>
            </form>

            {/* Subtle clean link to Administration — strictly NO hint */}
            <div className="flex items-center justify-end px-1">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'admin' })}
                className="text-xs font-medium text-zinc-400 hover:text-orange-600 transition-colors cursor-pointer"
              >
                Administration
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
