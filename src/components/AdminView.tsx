import React, { useMemo, useState } from 'react';
import {
  Ban,
  Check,
  Copy,
  KeyRound,
  Lock,
  MessageCircle,
  Plus,
  RotateCcw,
  Search,
  Shield,
  Trash2,
} from 'lucide-react';
import { TRADES } from '../data/curriculum';
import { AccessCodeRecord, AppRoute, TradeId } from '../types/curriculum';
import {
  formatFcfa,
  generateUniqueAccessCode,
  verifyAdminPassphrase,
  WAVE_PAYMENT_NUMBER,
} from '../lib/accessCodes';
import { TradeIcon } from './TradeIcon';

interface AdminViewProps {
  accessCodes: AccessCodeRecord[];
  pricePerTradeFcfa: number;
  onUpdateCodes: (nextCodes: AccessCodeRecord[]) => void;
  onUpdatePrice: (nextPrice: number) => void;
  onNavigate: (route: AppRoute) => void;
}

const TRADE_TITLE_MAP: Record<TradeId, string> = TRADES.reduce(
  (acc, t) => {
    acc[t.id] = t.shortTitle;
    return acc;
  },
  {} as Record<TradeId, string>,
);

export const AdminView: React.FC<AdminViewProps> = ({
  accessCodes,
  pricePerTradeFcfa,
  onUpdateCodes,
  onUpdatePrice,
  onNavigate,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(false);

  const [selectedTradeIds, setSelectedTradeIds] = useState<TradeId[]>([]);
  const [learnerNote, setLearnerNote] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [genError, setGenError] = useState<string | null>(null);
  const [latestGenerated, setLatestGenerated] = useState<AccessCodeRecord[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceDraft, setPriceDraft] = useState(String(pricePerTradeFcfa));
  const [priceSavedNotice, setPriceSavedNotice] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setCheckingAuth(true);
    try {
      const ok = await verifyAdminPassphrase(passwordInput);
      if (ok) {
        setUnlocked(true);
        setPasswordInput('');
      } else {
        setAuthError('Accès refusé.');
      }
    } finally {
      setCheckingAuth(false);
    }
  };

  const toggleTrade = (id: TradeId) => {
    setSelectedTradeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectAll = () => {
    setSelectedTradeIds(TRADES.map((t) => t.id));
  };

  const handleClearTrades = () => {
    setSelectedTradeIds([]);
  };

  const handleSavePrice = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(priceDraft.replace(/\s+/g, ''));
    if (!Number.isFinite(numeric) || numeric < 0) return;
    onUpdatePrice(Math.round(numeric));
    setPriceDraft(String(Math.round(numeric)));
    setPriceSavedNotice(true);
    setTimeout(() => setPriceSavedNotice(false), 2000);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setGenError(null);

    if (selectedTradeIds.length === 0) {
      setGenError('Sélectionnez au moins un métier avant de générer un code.');
      return;
    }

    const qty = Math.min(10, Math.max(1, Math.round(quantity)));
    const existingSet = new Set(accessCodes.map((c) => c.code));
    const created: AccessCodeRecord[] = [];
    const nowIso = new Date().toISOString();
    const amount = selectedTradeIds.length * pricePerTradeFcfa;

    for (let i = 0; i < qty; i++) {
      const code = generateUniqueAccessCode(existingSet);
      existingSet.add(code);
      created.push({
        code,
        tradeIds: [...selectedTradeIds],
        learnerNote: learnerNote.trim(),
        amountFcfa: amount,
        createdAt: nowIso,
        status: 'active',
      });
    }

    onUpdateCodes([...created, ...accessCodes]);
    setLatestGenerated(created);
    setLearnerNote('');
    setQuantity(1);
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const buildWhatsAppHref = (record: AccessCodeRecord) => {
    const tradeLabels = record.tradeIds
      .map((id) => `- ${TRADES.find((t) => t.id === id)?.title || id}`)
      .join('\n');
    const message =
      `Bonjour${record.learnerNote ? ` ${record.learnerNote}` : ''},\n` +
      `Votre paiement Wave sur Ivoir'Métier Pro (${WAVE_PAYMENT_NUMBER}) est confirmé.\n` +
      `Votre code d'accès unique : ${record.code}\n` +
      `Métiers débloqués :\n${tradeLabels}\n` +
      `Saisissez ce code sur la page Abonnement puis cliquez sur "Entrée ici".`;

    const digits = record.learnerNote.replace(/[^0-9]/g, '');
    const waTarget =
      digits.length >= 10
        ? digits.startsWith('225')
          ? digits
          : `225${digits.slice(-10)}`
        : '';
    return `https://wa.me/${waTarget}?text=${encodeURIComponent(message)}`;
  };

  const handleToggleRevoke = (code: string) => {
    onUpdateCodes(
      accessCodes.map((c) => {
        if (c.code !== code) return c;
        return {
          ...c,
          status: c.status === 'revoked' ? 'active' : 'revoked',
        };
      }),
    );
  };

  const handleDelete = (code: string) => {
    onUpdateCodes(accessCodes.filter((c) => c.code !== code));
    setLatestGenerated((prev) => prev.filter((c) => c.code !== code));
  };

  const filteredCodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return accessCodes;
    return accessCodes.filter((c) => {
      const tradeText = c.tradeIds
        .map((id) => TRADE_TITLE_MAP[id] || id)
        .join(' ')
        .toLowerCase();
      return (
        c.code.toLowerCase().includes(q) ||
        c.learnerNote.toLowerCase().includes(q) ||
        (c.usedBy || '').toLowerCase().includes(q) ||
        tradeText.includes(q)
      );
    });
  }, [accessCodes, searchQuery]);

  const stats = useMemo(() => {
    const active = accessCodes.filter((c) => c.status === 'active').length;
    const used = accessCodes.filter((c) => c.status === 'used').length;
    const revoked = accessCodes.filter((c) => c.status === 'revoked').length;
    const totalRevenue = accessCodes
      .filter((c) => c.status !== 'revoked')
      .reduce((sum, c) => sum + (c.amountFcfa || 0), 0);
    return { active, used, revoked, totalRevenue };
  }, [accessCodes]);

  // Locked Admin Gate — strictly ZERO hints, clues, or password placeholders
  if (!unlocked) {
    return (
      <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center px-4 py-16 bg-zinc-50/60">
        <div className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl p-7 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-zinc-900 text-white flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-zinc-900">
                Administration
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">
                Espace réservé
              </p>
            </div>
          </div>

          {authError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
              {authError}
            </div>
          )}

          <form onSubmit={(e) => void handleLogin(e)} className="space-y-4">
            <div>
              <label
                htmlFor="admin-passphrase"
                className="block text-xs font-semibold text-zinc-700 mb-1.5"
              >
                Mot de passe
              </label>
              <input
                id="admin-passphrase"
                type="password"
                autoComplete="off"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (authError) setAuthError(null);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
              />
            </div>

            <button
              type="submit"
              disabled={checkingAuth}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer disabled:opacity-60"
            >
              <Lock className="w-4 h-4" />
              {checkingAuth ? 'Vérification...' : 'Ouvrir l’administration'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'subscription' })}
            className="w-full text-center text-xs font-medium text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer"
          >
            Retour à l’abonnement
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <p className="text-xs font-semibold text-orange-600 mb-1">
            Administration · Ivoir’Métier Pro
          </p>
          <h1 className="font-display text-3xl font-bold text-zinc-900 tracking-tight">
            Gestion des codes d’accès uniques
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Générez des combinaisons uniques aléatoires contenant les lettres I, V, O, I, R et 4 chiffres mélangés.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setUnlocked(false)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 bg-white text-sm font-semibold text-zinc-800 hover:border-orange-400 hover:text-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Lock className="w-4 h-4" />
          Verrouiller
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-zinc-200 rounded-2xl bg-zinc-50/70 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
        <div className="p-5">
          <p className="text-xs text-zinc-500">Codes actifs</p>
          <p className="font-mono text-2xl font-semibold text-orange-600 tabular-nums mt-1">
            {stats.active}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-500">Codes utilisés</p>
          <p className="font-mono text-2xl font-semibold text-emerald-700 tabular-nums mt-1">
            {stats.used}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-500">Codes révoqués</p>
          <p className="font-mono text-2xl font-semibold text-zinc-600 tabular-nums mt-1">
            {stats.revoked}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-500">Total généré</p>
          <p className="font-mono text-xl sm:text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
            {formatFcfa(stats.totalRevenue)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Code Generator Form */}
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-8 bg-white border border-zinc-200 rounded-2xl p-6 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-zinc-900 flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-orange-600" />
                Générer des codes uniques
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                Cochez le ou les métiers payés par l’usager via Wave ({WAVE_PAYMENT_NUMBER}).
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <button
                type="button"
                onClick={handleSelectAll}
                className="text-orange-600 hover:text-orange-700 cursor-pointer"
              >
                Tout sélectionner
              </button>
              {selectedTradeIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearTrades}
                  className="text-zinc-500 hover:text-zinc-800 cursor-pointer"
                >
                  Effacer
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TRADES.map((trade) => {
              const checked = selectedTradeIds.includes(trade.id);
              return (
                <button
                  key={trade.id}
                  type="button"
                  onClick={() => toggleTrade(trade.id)}
                  className={`px-3.5 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    checked
                      ? 'border-orange-500 bg-orange-50/70'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        checked ? 'bg-orange-600 text-white' : 'bg-zinc-100 text-zinc-600'
                      }`}
                    >
                      <TradeIcon tradeId={trade.id} className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-zinc-900 truncate">
                      {trade.title}
                    </span>
                  </div>
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      checked
                        ? 'bg-orange-600 border-orange-600 text-white'
                        : 'border-zinc-300 bg-white'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-zinc-100">
            <div className="sm:col-span-2">
              <label
                htmlFor="admin-learner-note"
                className="block text-xs font-semibold text-zinc-700 mb-1.5"
              >
                Nom / numéro Wave du client (optionnel)
              </label>
              <input
                id="admin-learner-note"
                type="text"
                value={learnerNote}
                onChange={(e) => setLearnerNote(e.target.value)}
                placeholder="Ex. Koné Moussa · 0700000000"
                className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
              />
            </div>

            <div>
              <label
                htmlFor="admin-code-qty"
                className="block text-xs font-semibold text-zinc-700 mb-1.5"
              >
                Nombre de codes
              </label>
              <input
                id="admin-code-qty"
                type="number"
                min={1}
                max={10}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-300 font-mono text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
              />
            </div>
          </div>

          {genError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
              {genError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-zinc-600">
              Sélection :{' '}
              <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                {selectedTradeIds.length}
              </span>{' '}
              métier{selectedTradeIds.length > 1 ? 's' : ''} · Montant par code :{' '}
              <span className="font-mono font-semibold text-orange-600 tabular-nums">
                {formatFcfa(selectedTradeIds.length * pricePerTradeFcfa)}
              </span>
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Générer le(s) code(s)
            </button>
          </div>
        </form>

        {/* Right column: Price setting + Newly generated highlight */}
        <div className="lg:col-span-4 space-y-5">
          <form
            onSubmit={handleSavePrice}
            className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4"
          >
            <div>
              <h2 className="font-display text-base font-bold text-zinc-900">
                Tarif unitaire par métier
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                Montant affiché sur la page d’abonnement Wave.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                step={100}
                value={priceDraft}
                onChange={(e) => setPriceDraft(e.target.value)}
                aria-label="Tarif par métier en FCFA"
                className="flex-1 px-3.5 py-2.5 rounded-lg border border-zinc-300 font-mono text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
              />
              <span className="text-xs font-semibold text-zinc-500 shrink-0">FCFA</span>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg border border-zinc-300 bg-zinc-50 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-700 text-xs font-semibold text-zinc-800 transition-colors cursor-pointer"
            >
              {priceSavedNotice ? 'Tarif enregistré ✓' : 'Enregistrer le tarif'}
            </button>
          </form>

          {latestGenerated.length > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-orange-700">
                  Nouveau(x) code(s) généré(s)
                </p>
                <p className="text-xs text-zinc-600 mt-0.5">
                  Transmettez ce code unique à l’usager après réception Wave.
                </p>
              </div>
              <div className="space-y-3">
                {latestGenerated.map((rec) => (
                  <div
                    key={rec.code}
                    className="bg-white border border-orange-200 rounded-xl p-3.5 space-y-2.5"
                  >
                    <p className="font-mono text-xl font-bold tracking-[0.2em] text-zinc-900 text-center tabular-nums">
                      {rec.code}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCopy(rec.code)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-xs font-semibold text-zinc-800 cursor-pointer"
                      >
                        {copiedCode === rec.code ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            Copié
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copier
                          </>
                        )}
                      </button>
                      <a
                        href={buildWhatsAppHref(rec)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-base font-bold text-zinc-900">
            Historique des codes ({accessCodes.length})
          </h2>
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un code ou client..."
              className="w-full sm:w-64 pl-9 pr-3 py-2 text-xs rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-600">
                <th className="py-3 px-5">Code unique</th>
                <th className="py-3 px-4">Métiers autorisés</th>
                <th className="py-3 px-4">Client / Note</th>
                <th className="py-3 px-4 text-right">Montant</th>
                <th className="py-3 px-4 text-center">Statut</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-xs">
              {filteredCodes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-zinc-500">
                    {accessCodes.length === 0
                      ? 'Aucun code généré pour le moment.'
                      : 'Aucun résultat ne correspond à votre recherche.'}
                  </td>
                </tr>
              ) : (
                filteredCodes.map((rec) => (
                  <tr key={rec.code} className="hover:bg-zinc-50/70">
                    <td className="py-3.5 px-5 font-mono font-bold text-sm tracking-wider text-zinc-900 whitespace-nowrap">
                      {rec.code}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-700 min-w-[200px]">
                      {rec.tradeIds.length === TRADES.length
                        ? 'Tous les 10 métiers'
                        : rec.tradeIds.map((id) => TRADE_TITLE_MAP[id] || id).join(', ')}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-600">
                      {rec.learnerNote || rec.usedBy || '—'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-zinc-900 whitespace-nowrap tabular-nums">
                      {formatFcfa(rec.amountFcfa)}
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`font-semibold ${
                          rec.status === 'active'
                            ? 'text-orange-700'
                            : rec.status === 'used'
                              ? 'text-emerald-700'
                              : 'text-zinc-500'
                        }`}
                      >
                        {rec.status === 'active'
                          ? 'Actif'
                          : rec.status === 'used'
                            ? 'Utilisé'
                            : 'Révoqué'}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          title="Copier le code"
                          onClick={() => void handleCopy(rec.code)}
                          className="p-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100 text-zinc-700 cursor-pointer"
                        >
                          {copiedCode === rec.code ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <a
                          href={buildWhatsAppHref(rec)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Envoyer par WhatsApp"
                          className="p-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          title={rec.status === 'revoked' ? 'Réactiver' : 'Révoquer'}
                          onClick={() => handleToggleRevoke(rec.code)}
                          className="p-1.5 rounded-lg border border-zinc-200 hover:bg-orange-50 hover:border-orange-200 text-zinc-600 hover:text-orange-700 cursor-pointer"
                        >
                          {rec.status === 'revoked' ? (
                            <RotateCcw className="w-3.5 h-3.5" />
                          ) : (
                            <Ban className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          title="Supprimer"
                          onClick={() => handleDelete(rec.code)}
                          className="p-1.5 rounded-lg border border-zinc-200 hover:bg-red-50 hover:border-red-200 text-zinc-600 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
