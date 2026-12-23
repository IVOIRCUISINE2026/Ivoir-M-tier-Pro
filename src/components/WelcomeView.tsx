import React, { useState } from 'react';
import { ArrowRight, LogIn, ShieldCheck } from 'lucide-react';
import { TRADES } from '../data/curriculum';
import { TradeId } from '../types/curriculum';
import { TradeIcon } from './TradeIcon';

interface WelcomeViewProps {
  defaultName: string;
  authBusy: boolean;
  notice: string | null;
  onGoogleLogin: (targetTradeId?: TradeId) => void;
  onLocalLogin: (name: string, targetTradeId?: TradeId) => void;
}

interface RadialNodePosition {
  tradeId: TradeId;
  shortLabel: string;
  x: number; // % center inside radial container
  y: number; // % center inside radial container
  badgeBg: string;
  iconColor: string;
  pinX: number; // % inner line end toward lens
  pinY: number;
  labelAlign: 'left' | 'right' | 'center';
}

// Balanced 10-trade layout mirroring the user's radial magnifying-glass reference
// Bottom center (50%, 88%) stays open for the orange & navy handle.
// Top-right (64%, 11%) stays open for the launching orange & white rocket.
const RADIAL_NODES: RadialNodePosition[] = [
  {
    tradeId: 'solaire',
    shortLabel: 'Installation\nSolaire',
    x: 31,
    y: 13,
    badgeBg: 'bg-teal-500',
    iconColor: 'text-white',
    pinX: 41,
    pinY: 28,
    labelAlign: 'center',
  },
  {
    tradeId: 'telephone',
    shortLabel: 'Réparation\nTéléphones',
    x: 13,
    y: 28,
    badgeBg: 'bg-orange-500',
    iconColor: 'text-white',
    pinX: 30,
    pinY: 38,
    labelAlign: 'center',
  },
  {
    tradeId: 'couture',
    shortLabel: 'Couture\net Mode',
    x: 8,
    y: 49,
    badgeBg: 'bg-rose-500',
    iconColor: 'text-white',
    pinX: 27,
    pinY: 49,
    labelAlign: 'center',
  },
  {
    tradeId: 'patisserie',
    shortLabel: 'Pâtisserie &\nRestauration',
    x: 14,
    y: 70,
    badgeBg: 'bg-amber-500',
    iconColor: 'text-white',
    pinX: 31,
    pinY: 60,
    labelAlign: 'center',
  },
  {
    tradeId: 'coiffure',
    shortLabel: 'Coiffure &\nEsthétique',
    x: 29,
    y: 86,
    badgeBg: 'bg-slate-800',
    iconColor: 'text-white',
    pinX: 40,
    pinY: 69,
    labelAlign: 'center',
  },
  {
    tradeId: 'electricite',
    shortLabel: 'Électricité\nBâtiment',
    x: 83,
    y: 26,
    badgeBg: 'bg-orange-600',
    iconColor: 'text-white',
    pinX: 69,
    pinY: 37,
    labelAlign: 'center',
  },
  {
    tradeId: 'informatique',
    shortLabel: 'Informatique\nde Base',
    x: 92,
    y: 46,
    badgeBg: 'bg-sky-600',
    iconColor: 'text-white',
    pinX: 73,
    pinY: 47,
    labelAlign: 'center',
  },
  {
    tradeId: 'marketing',
    shortLabel: 'Marketing\nRéseaux',
    x: 87,
    y: 67,
    badgeBg: 'bg-rose-600',
    iconColor: 'text-white',
    pinX: 70,
    pinY: 58,
    labelAlign: 'center',
  },
  {
    tradeId: 'comptabilite',
    shortLabel: 'Comptabilité\nde Base',
    x: 72,
    y: 84,
    badgeBg: 'bg-indigo-900',
    iconColor: 'text-white',
    pinX: 61,
    pinY: 68,
    labelAlign: 'center',
  },
  {
    tradeId: 'entrepreneuriat',
    shortLabel: 'Entrepreneuriat',
    x: 50,
    y: 10,
    badgeBg: 'bg-emerald-600',
    iconColor: 'text-white',
    pinX: 50,
    pinY: 25,
    labelAlign: 'center',
  },
];

export const WelcomeView: React.FC<WelcomeViewProps> = ({
  defaultName,
  authBusy,
  notice,
  onGoogleLogin,
  onLocalLogin,
}) => {
  const [nameInput, setNameInput] = useState(defaultName);
  const [selectedTradeId, setSelectedTradeId] = useState<TradeId | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedTrade = selectedTradeId
    ? TRADES.find((t) => t.id === selectedTradeId)
    : undefined;

  const handleSubmitLocal = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (cleaned.length < 2) {
      setFormError('Veuillez saisir votre nom ou prénom (2 caractères minimum).');
      return;
    }
    setFormError(null);
    onLocalLogin(cleaned, selectedTradeId || undefined);
  };

  return (
    <div className="fixed inset-0 h-[100dvh] w-full overflow-hidden flex flex-col bg-gradient-to-b from-zinc-50 via-white to-orange-50/40 text-zinc-900">
      {/* Compact minimal welcome top bar */}
      <header className="shrink-0 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
        <div className="font-display text-lg sm:text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0">
          Ivoir’<span className="text-orange-600">Métier</span> Pro
        </div>
        <button
          type="button"
          onClick={() => document.getElementById('welcome-learner-name')?.focus()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 text-white text-xs sm:text-sm font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LogIn className="w-4 h-4" />
          Connexion
        </button>
      </header>

      {/* Main fixed full-viewport hero combining the French radial magnifying-glass map + Login card */}
      <main className="flex-1 min-h-0 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-4 flex items-center overflow-hidden">
        <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-10 items-center content-center">
          {/* LEFT / MAIN: Faithful French Radial Magnifying Glass Graphic with all 10 trades */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-0">
            {/* Desktop & Tablet Interactive Radial Stage — constrained by both width and viewport height */}
            <div className="hidden sm:block relative w-full max-w-[min(600px,calc(100dvh-6.5rem))] aspect-square select-none">
              {/* Connector lines, pins, rocket, and center magnifying glass SVG */}
              <svg
                viewBox="0 0 640 640"
                className="w-full h-full overflow-visible"
                role="img"
                aria-label="Ivoir'Métier Pro — Les 10 métiers autour de la loupe"
              >
                <defs>
                  <linearGradient id="lensGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f8fafc" />
                    <stop offset="55%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#e2e8f0" />
                  </linearGradient>
                  <linearGradient id="lensRim" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="50%" stopColor="#1e3a8a" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="handleNavy" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="50%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0f172a" floodOpacity="0.12" />
                  </filter>
                </defs>

                {/* Subtle radial connector pins echoing the reference image */}
                {RADIAL_NODES.map((node, i) => {
                  const x1 = (node.x / 100) * 640;
                  const y1 = (node.y / 100) * 640;
                  const x2 = (node.pinX / 100) * 640;
                  const y2 = (node.pinY / 100) * 640;
                  const isOrange = i % 2 === 0;
                  return (
                    <g key={`pin-${node.tradeId}`}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={isOrange ? '#ea580c' : '#334155'}
                        strokeWidth="2"
                        strokeOpacity="0.45"
                        strokeLinecap="round"
                      />
                      <circle
                        cx={x2}
                        cy={y2}
                        r="3.5"
                        fill={isOrange ? '#ea580c' : '#0f172a'}
                        opacity="0.7"
                      />
                    </g>
                  );
                })}

                {/* Launching Orange & White Rocket (top-right, matching reference style) */}
                <g transform="translate(425, 42) rotate(36)">
                  {/* Flame */}
                  <path
                    d="M 16 70 Q 25 104 25 112 Q 25 104 34 70 Z"
                    fill="#f97316"
                    opacity="0.9"
                  />
                  <path
                    d="M 20 70 Q 25 92 25 98 Q 25 92 30 70 Z"
                    fill="#fde047"
                  />
                  {/* Fins */}
                  <path d="M 10 48 L -4 68 L 12 66 Z" fill="#ea580c" />
                  <path d="M 40 48 L 54 68 L 38 66 Z" fill="#ea580c" />
                  {/* Rocket Body */}
                  <path
                    d="M 25 0 C 40 16 42 40 40 68 L 10 68 C 8 40 10 16 25 0 Z"
                    fill="#ffffff"
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                    filter="url(#softShadow)"
                  />
                  {/* Nose cone */}
                  <path d="M 25 0 C 33 8 36 16 37 22 L 13 22 C 14 16 17 8 25 0 Z" fill="#ea580c" />
                  {/* Window */}
                  <circle cx="25" cy="40" r="8" fill="#0f172a" stroke="#ea580c" strokeWidth="2.5" />
                  <circle cx="22.5" cy="37.5" r="2.2" fill="#e0f2fe" />
                </g>

                {/* Magnifying Glass Handle pointing down (matching reference) */}
                <g filter="url(#softShadow)">
                  {/* Orange collar */}
                  <rect x="299" y="424" width="42" height="32" rx="4" fill="#ea580c" />
                  <rect x="303" y="424" width="12" height="32" fill="#fb923c" opacity="0.55" />
                  {/* Navy handle */}
                  <rect x="293" y="454" width="54" height="128" rx="8" fill="url(#handleNavy)" />
                  <rect x="302" y="454" width="11" height="128" fill="#334155" opacity="0.45" />
                  {/* Bottom orange cap */}
                  <rect x="301" y="582" width="38" height="10" rx="4" fill="#ea580c" />
                </g>

                {/* Magnifying Glass Center Ring & Glossy Lens */}
                <g filter="url(#softShadow)">
                  <circle cx="320" cy="312" r="134" fill="url(#lensRim)" />
                  <circle cx="320" cy="312" r="118" fill="url(#lensGlass)" />
                  {/* Curved lens highlight */}
                  <path
                    d="M 226 276 A 104 104 0 0 1 398 242 A 136 136 0 0 0 226 276 Z"
                    fill="#ffffff"
                    opacity="0.82"
                  />
                  {/* Centerpiece French Brand Title */}
                  <text
                    x="320"
                    y="296"
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="26"
                    fontWeight="800"
                    letterSpacing="-0.5"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    IVOIR’MÉTIER
                  </text>
                  <text
                    x="320"
                    y="330"
                    textAnchor="middle"
                    fill="#ea580c"
                    fontSize="30"
                    fontWeight="800"
                    letterSpacing="1"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    PRO
                  </text>
                  <text
                    x="320"
                    y="356"
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="11.5"
                    fontWeight="600"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    10 Métiers · En ligne
                  </text>
                </g>
              </svg>

              {/* 10 Interactive Circular Trade Nodes positioned around the lens */}
              {RADIAL_NODES.map((node) => {
                const isSelected = selectedTradeId === node.tradeId;
                return (
                  <button
                    key={node.tradeId}
                    type="button"
                    onClick={() => setSelectedTradeId(node.tradeId)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer focus-visible:outline-none z-10"
                  >
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center shadow-md border-2 border-white transition-transform duration-150 ${node.badgeBg} ${node.iconColor} ${
                        isSelected
                          ? 'scale-115 ring-4 ring-orange-500/40'
                          : 'group-hover:scale-110'
                      }`}
                    >
                      <TradeIcon tradeId={node.tradeId} className="w-6 h-6" />
                    </div>
                    <span
                      className={`mt-1.5 text-[11px] leading-tight font-semibold text-center whitespace-pre-line px-1.5 py-0.5 rounded transition-colors ${
                        isSelected
                          ? 'bg-orange-600 text-white'
                          : 'bg-white/90 text-zinc-900 group-hover:text-orange-700'
                      }`}
                    >
                      {node.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Clean Compact Emblem + 2-Column 10-Trade Grid */}
            <div className="sm:hidden w-full space-y-2.5">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full border-[6px] border-slate-900 bg-white shadow-md flex flex-col items-center justify-center">
                  <span className="font-display text-[10px] font-bold text-slate-900 leading-tight">
                    IVOIR’MÉTIER
                  </span>
                  <span className="font-display text-sm font-extrabold text-orange-600 leading-none mt-0.5">
                    PRO
                  </span>
                  <span className="text-[8px] font-medium text-zinc-500 mt-0.5">
                    10 Métiers
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {RADIAL_NODES.map((node) => {
                  const isSelected = selectedTradeId === node.tradeId;
                  return (
                    <button
                      key={node.tradeId}
                      type="button"
                      onClick={() => setSelectedTradeId(node.tradeId)}
                      className={`px-2 py-1.5 rounded-lg border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-zinc-200 bg-white'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${node.badgeBg} ${node.iconColor}`}
                      >
                        <TradeIcon tradeId={node.tradeId} className="w-3 h-3" />
                      </div>
                      <span className="text-[10.5px] font-semibold text-zinc-900 leading-tight truncate">
                        {node.shortLabel.replace('\n', ' ')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Fixed Login Panel */}
          <div id="bloc-connexion" className="lg:col-span-5 space-y-3 sm:space-y-5">
            {/* Login Box */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-3.5 sm:space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-zinc-900">
                  Connexion à l’application
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  {selectedTrade
                    ? `Accès direct au parcours : ${selectedTrade.title}`
                    : 'Connectez-vous pour sauvegarder votre progression et vos certificats de formation.'}
                </p>
              </div>

              {(notice || formError) && (
                <div className="rounded-lg border border-orange-200 bg-orange-50 px-3.5 py-2.5 text-xs text-orange-900">
                  {formError || notice}
                </div>
              )}

              {/* Quick Name Access Form */}
              <form onSubmit={handleSubmitLocal} className="space-y-3">
                <div>
                  <label
                    htmlFor="welcome-learner-name"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    Votre nom et prénom
                  </label>
                  <input
                    id="welcome-learner-name"
                    type="text"
                    maxLength={120}
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Ex. Kouassi Aya Mariam"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 bg-white text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <LogIn className="w-4 h-4" />
                  {selectedTrade
                    ? `Connexion · Ouvrir ${selectedTrade.shortTitle}`
                    : 'Connexion'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Divider */}
              <div className="relative flex items-center py-0.5">
                <div className="flex-1 border-t border-zinc-200" />
                <span className="px-3 text-xs text-zinc-400">ou</span>
                <div className="flex-1 border-t border-zinc-200" />
              </div>

              {/* Real Firebase Google Sign-In */}
              <button
                type="button"
                disabled={authBusy}
                onClick={() => onGoogleLogin(selectedTradeId || undefined)}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-sm font-medium text-zinc-800 transition-colors cursor-pointer disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
                {authBusy ? 'Connexion en cours...' : 'Connexion avec Google'}
              </button>
            </div>

            <div className="text-xs text-zinc-500 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Conception : <strong className="text-zinc-800">Jean Cyrille Ahoret</strong></span>
              <span aria-hidden="true">·</span>
              <span>
                Contact :{' '}
                <a
                  href="tel:+2250704002387"
                  className="font-mono text-zinc-800 hover:text-orange-600"
                >
                  00225 0704002387
                </a>
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
