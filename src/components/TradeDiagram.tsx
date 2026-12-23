import React, { useEffect, useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { Chapter, DiagramNode, DiagramSpec, TradeId } from '../types/curriculum';
import { TradeIcon } from './TradeIcon';

interface TradeDiagramProps {
  tradeId: TradeId;
  chapter: Chapter;
}

export const TradeDiagram: React.FC<TradeDiagramProps> = ({ tradeId, chapter }) => {
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    chapter.hotspots && chapter.hotspots.length > 0 ? chapter.hotspots[0].id : null,
  );
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setActiveHotspotId(
      chapter.hotspots && chapter.hotspots.length > 0 ? chapter.hotspots[0].id : null,
    );
    setImgFailed(false);
  }, [chapter.id, chapter.hotspots]);

  const activeHotspot = chapter.hotspots?.find((h) => h.id === activeHotspotId);
  const hasPhoto = Boolean(chapter.imageUrl && !imgFailed);

  return (
    <div className="space-y-4">
      {hasPhoto ? (
        <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
          <div className="relative aspect-[16/9] w-full bg-zinc-100">
            <img
              src={chapter.imageUrl}
              alt={chapter.imageCaption}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
            {chapter.hotspots && chapter.hotspots.length > 0 && (
              <div className="absolute inset-0 bg-zinc-950/10">
                {chapter.hotspots.map((spot, idx) => {
                  const isActive = spot.id === activeHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      aria-label={`Repère ${idx + 1}: ${spot.label}`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono text-xs font-semibold flex items-center justify-center transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 ${
                        isActive
                          ? 'bg-orange-600 text-white scale-110 ring-4 ring-white/90'
                          : 'bg-white text-zinc-900 border border-zinc-300 hover:bg-orange-50 hover:text-orange-700'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {chapter.hotspots && chapter.hotspots.length > 0 && (
            <div className="p-4 border-t border-zinc-200 bg-zinc-50">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {chapter.hotspots.map((spot, idx) => {
                  const isActive = spot.id === activeHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-orange-600 text-white'
                          : 'bg-white border border-zinc-200 text-zinc-700 hover:border-orange-300 hover:text-orange-700'
                      }`}
                    >
                      <span className="font-mono mr-1.5">{idx + 1}.</span>
                      {spot.label}
                    </button>
                  );
                })}
              </div>
              {activeHotspot && (
                <div className="flex items-start gap-2.5 text-sm text-zinc-700 leading-relaxed">
                  <Info className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <p>
                    <span className="font-semibold text-zinc-900">{activeHotspot.label} : </span>
                    {activeHotspot.description}
                  </p>
                </div>
              )}
            </div>
          )}

          {!chapter.hotspots && (
            <p className="px-4 py-3 text-xs text-zinc-600 border-t border-zinc-200 bg-zinc-50">
              {chapter.imageCaption}
            </p>
          )}
        </div>
      ) : null}

      {/* Always render crisp interactive technical schematic when no photo, with hotspots, or with custom diagramSpec */}
      {(!hasPhoto || chapter.hotspots || chapter.diagramSpec) && (
        <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
          <div className="px-4 py-3 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-700">
              <TradeIcon tradeId={tradeId} className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Schéma pédagogique · Chapitre {chapter.number}</span>
            </div>
            <span className="text-xs text-zinc-500 font-mono">
              {chapter.diagramSpec ? 'Illustration interactive' : 'Illustration technique'}
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-white flex items-center justify-center">
            {chapter.diagramSpec ? (
              <StructuredDiagram spec={chapter.diagramSpec} />
            ) : (
              <SchematicCanvas diagramType={chapter.diagramType} />
            )}
          </div>
          <p className="px-4 py-3 text-xs text-zinc-600 border-t border-zinc-100 bg-zinc-50/60">
            {chapter.imageCaption}
          </p>
        </div>
      )}
    </div>
  );
};

const TONE_STYLES: Record<
  NonNullable<DiagramNode['tone']>,
  { card: string; active: string; badge: string; metric: string }
> = {
  orange: {
    card: 'border-orange-200 bg-orange-50/50 hover:border-orange-400',
    active: 'border-orange-600 bg-orange-50 ring-2 ring-orange-500/20',
    badge: 'bg-orange-600 text-white',
    metric: 'text-orange-700',
  },
  emerald: {
    card: 'border-emerald-200 bg-emerald-50/40 hover:border-emerald-400',
    active: 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/20',
    badge: 'bg-emerald-600 text-white',
    metric: 'text-emerald-700',
  },
  blue: {
    card: 'border-sky-200 bg-sky-50/40 hover:border-sky-400',
    active: 'border-sky-600 bg-sky-50 ring-2 ring-sky-500/20',
    badge: 'bg-sky-600 text-white',
    metric: 'text-sky-700',
  },
  amber: {
    card: 'border-amber-200 bg-amber-50/40 hover:border-amber-400',
    active: 'border-amber-600 bg-amber-50 ring-2 ring-amber-500/20',
    badge: 'bg-amber-600 text-white',
    metric: 'text-amber-700',
  },
  zinc: {
    card: 'border-zinc-200 bg-zinc-50/70 hover:border-zinc-400',
    active: 'border-zinc-900 bg-zinc-100 ring-2 ring-zinc-400/25',
    badge: 'bg-zinc-900 text-white',
    metric: 'text-zinc-800',
  },
};

const StructuredDiagram: React.FC<{ spec: DiagramSpec }> = ({ spec }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [spec.heading]);

  const activeNode = spec.nodes[selectedIndex] || spec.nodes[0];

  const renderNodeCard = (node: DiagramNode, idx: number, showIndex: boolean) => {
    const tone = TONE_STYLES[node.tone || (idx % 2 === 0 ? 'orange' : 'zinc')];
    const isActive = idx === selectedIndex;
    return (
      <button
        key={`${node.label}-${idx}`}
        type="button"
        onClick={() => setSelectedIndex(idx)}
        className={`w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
          isActive ? tone.active : tone.card
        }`}
      >
        <div className="flex items-start justify-between gap-2 mb-1.5">
          {showIndex && (
            <span
              className={`w-6 h-6 rounded-md font-mono text-[11px] font-bold flex items-center justify-center shrink-0 ${tone.badge}`}
            >
              {idx + 1}
            </span>
          )}
          {node.metric && (
            <span className={`font-mono text-[11px] font-semibold tabular-nums ml-auto ${tone.metric}`}>
              {node.metric}
            </span>
          )}
        </div>
        <p className="font-display text-sm font-semibold text-zinc-900 leading-snug">
          {node.label}
        </p>
        <p className="text-xs text-zinc-600 mt-1 line-clamp-2 leading-relaxed">
          {node.detail}
        </p>
      </button>
    );
  };

  return (
    <div className="w-full max-w-4xl space-y-4">
      <div className="text-center sm:text-left">
        <h4 className="font-display text-base font-bold text-zinc-900">{spec.heading}</h4>
        {spec.subtitle && (
          <p className="text-xs text-zinc-500 mt-0.5">{spec.subtitle}</p>
        )}
      </div>

      {spec.layout === 'flow' && (
        <div className="flex flex-col md:flex-row md:items-stretch gap-2.5">
          {spec.nodes.map((node, idx) => (
            <React.Fragment key={`${node.label}-${idx}`}>
              <div className="flex-1 min-w-0">{renderNodeCard(node, idx, true)}</div>
              {idx < spec.nodes.length - 1 && (
                <div className="hidden md:flex items-center justify-center text-orange-500 shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {spec.layout === 'compare' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {spec.nodes.map((node, idx) => renderNodeCard(node, idx, false))}
        </div>
      )}

      {spec.layout === 'layers' && (
        <div className="space-y-2">
          {spec.nodes.map((node, idx) => renderNodeCard(node, idx, true))}
        </div>
      )}

      {(spec.layout === 'grid' || spec.layout === 'steps') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {spec.nodes.map((node, idx) =>
            renderNodeCard(node, idx, spec.layout === 'steps'),
          )}
        </div>
      )}

      {activeNode && (
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 px-4 py-3.5 flex items-start gap-3">
          <Info className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-zinc-800 leading-relaxed min-w-0">
            <p className="font-semibold text-zinc-900">
              {activeNode.label}
              {activeNode.metric ? (
                <span className="ml-2 font-mono text-xs text-orange-700 tabular-nums">
                  ({activeNode.metric})
                </span>
              ) : null}
            </p>
            <p className="mt-0.5 text-zinc-700">{activeNode.detail}</p>
          </div>
        </div>
      )}

      {spec.note && (
        <p className="text-[11px] text-zinc-500 italic">{spec.note}</p>
      )}
    </div>
  );
};

const SchematicCanvas: React.FC<{ diagramType: Chapter['diagramType'] }> = ({ diagramType }) => {
  switch (diagramType) {
    case 'solar-chain':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Chaîne photovoltaïque DC vers AC">
          <defs>
            <marker id="arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c" />
            </marker>
            <marker id="arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#27272a" />
            </marker>
          </defs>
          {/* Background guide */}
          <rect x="16" y="16" width="540" height="188" rx="12" fill="#fff7ed" stroke="#fed7aa" strokeDasharray="6 4" />
          <text x="32" y="38" fill="#c2410c" fontSize="11" fontWeight="600">ZONE COURANT CONTINU (DC)</text>
          <rect x="572" y="16" width="212" height="188" rx="12" fill="#f4f4f5" stroke="#d4d4d8" strokeDasharray="6 4" />
          <text x="588" y="38" fill="#3f3f46" fontSize="11" fontWeight="600">ZONE ALTERNATIVE (AC)</text>

          {/* Blocks */}
          <g transform="translate(36, 70)">
            <rect width="125" height="90" rx="10" fill="#ffffff" stroke="#ea580c" strokeWidth="2" />
            <rect x="22" y="14" width="80" height="34" rx="4" fill="#1e293b" />
            <line x1="42" y1="14" x2="42" y2="48" stroke="#94a3b8" strokeWidth="1" />
            <line x1="62" y1="14" x2="62" y2="48" stroke="#94a3b8" strokeWidth="1" />
            <line x1="82" y1="14" x2="82" y2="48" stroke="#94a3b8" strokeWidth="1" />
            <line x1="22" y1="31" x2="102" y2="31" stroke="#94a3b8" strokeWidth="1" />
            <text x="62" y="68" textAnchor="middle" fill="#18181b" fontSize="12" fontWeight="600">Panneaux PV</text>
            <text x="62" y="82" textAnchor="middle" fill="#71717a" fontSize="10">Monocristallin</text>
          </g>

          <line x1="163" y1="115" x2="206" y2="115" stroke="#ea580c" strokeWidth="2.5" markerEnd="url(#arr-orange)" />
          <text x="184" y="106" textAnchor="middle" fill="#c2410c" fontSize="10" fontWeight="600">DC</text>

          <g transform="translate(212, 70)">
            <rect width="120" height="90" rx="10" fill="#ffffff" stroke="#ea580c" strokeWidth="2" />
            <rect x="30" y="14" width="60" height="30" rx="5" fill="#ea580c" />
            <text x="60" y="33" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">MPPT</text>
            <text x="60" y="66" textAnchor="middle" fill="#18181b" fontSize="12" fontWeight="600">Régulateur</text>
            <text x="60" y="80" textAnchor="middle" fill="#71717a" fontSize="10">+ Protection DC</text>
          </g>

          <line x1="334" y1="115" x2="378" y2="115" stroke="#ea580c" strokeWidth="2.5" markerEnd="url(#arr-orange)" />

          <g transform="translate(384, 70)">
            <rect width="145" height="90" rx="10" fill="#ffffff" stroke="#27272a" strokeWidth="2" />
            <rect x="42" y="15" width="60" height="30" rx="4" fill="#18181b" />
            <text x="72" y="34" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="700">12/24/48V</text>
            <text x="72" y="66" textAnchor="middle" fill="#18181b" fontSize="12" fontWeight="600">Batteries LFP</text>
            <text x="72" y="80" textAnchor="middle" fill="#71717a" fontSize="10">DoD utile 80%</text>
          </g>

          <line x1="531" y1="115" x2="588" y2="115" stroke="#27272a" strokeWidth="2.5" markerEnd="url(#arr-dark)" />

          <g transform="translate(594, 70)">
            <rect width="170" height="90" rx="10" fill="#18181b" />
            <text x="85" y="34" textAnchor="middle" fill="#fb923c" fontSize="12" fontWeight="700">Onduleur Pur Sinus</text>
            <text x="85" y="54" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">220 V / 50 Hz</text>
            <text x="85" y="74" textAnchor="middle" fill="#a1a1aa" fontSize="10">Frigo · TV · LED · Ventil.</text>
          </g>
        </svg>
      );

    case 'solar-sizing':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Formules de dimensionnement solaire">
          {[
            { x: 20, step: '01', title: 'Bilan journalier (Ej)', formula: 'Σ (Puissance W × Heures)', note: 'Ex. 60W × 8h = 480 Wh' },
            { x: 215, step: '02', title: 'Énergie à produire', formula: 'Ej × 1,3 (pertes)', note: 'Câbles + poussière' },
            { x: 410, step: '03', title: 'Panneaux (Wc)', formula: '(Ej × 1,3) ÷ HSP', note: 'HSP ≈ 4,5 à 5,2 h/j' },
            { x: 605, step: '04', title: 'Batterie (Wh)', formula: '(Ej × Auton.) ÷ DoD', note: 'LFP 0,8 | Gel 0,5' },
          ].map((box, i) => (
            <g key={box.step} transform={`translate(${box.x}, 36)`}>
              <rect width="175" height="148" rx="12" fill={i === 2 ? '#fff7ed' : '#f4f4f5'} stroke={i === 2 ? '#ea580c' : '#d4d4d8'} strokeWidth={i === 2 ? '2' : '1'} />
              <text x="16" y="30" fill="#ea580c" fontSize="13" fontWeight="700">{box.step}.</text>
              <text x="16" y="54" fill="#18181b" fontSize="13" fontWeight="600">{box.title}</text>
              <rect x="14" y="72" width="147" height="36" rx="6" fill="#ffffff" stroke="#e4e4e7" />
              <text x="87" y="94" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600">{box.formula}</text>
              <text x="16" y="130" fill="#52525b" fontSize="11">{box.note}</text>
            </g>
          ))}
        </svg>
      );

    case 'solar-wiring':
    case 'solar-maintenance':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Câblage série vs parallèle">
          {/* Serie */}
          <rect x="20" y="20" width="365" height="180" rx="12" fill="#fff7ed" stroke="#fdba74" />
          <text x="40" y="46" fill="#c2410c" fontSize="13" fontWeight="700">Montage en Série (+ vers −)</text>
          <rect x="44" y="70" width="90" height="60" rx="6" fill="#1e293b" />
          <text x="89" y="104" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">24V · 10A</text>
          <rect x="204" y="70" width="90" height="60" rx="6" fill="#1e293b" />
          <text x="249" y="104" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">24V · 10A</text>
          <line x1="134" y1="100" x2="204" y2="100" stroke="#ea580c" strokeWidth="3" />
          <text x="202" y="168" textAnchor="middle" fill="#18181b" fontSize="13" fontWeight="700">Total = 48 V · 10 A (Tensions +)</text>

          {/* Parallèle */}
          <rect x="415" y="20" width="365" height="180" rx="12" fill="#f4f4f5" stroke="#d4d4d8" />
          <text x="435" y="46" fill="#18181b" fontSize="13" fontWeight="700">Montage en Parallèle (+/+ et −/−)</text>
          <rect x="445" y="64" width="90" height="44" rx="6" fill="#1e293b" />
          <text x="490" y="90" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">24V · 10A</text>
          <rect x="445" y="120" width="90" height="44" rx="6" fill="#1e293b" />
          <text x="490" y="146" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">24V · 10A</text>
          <line x1="535" y1="86" x2="585" y2="86" stroke="#ea580c" strokeWidth="2.5" />
          <line x1="535" y1="142" x2="585" y2="142" stroke="#ea580c" strokeWidth="2.5" />
          <line x1="585" y1="86" x2="585" y2="142" stroke="#ea580c" strokeWidth="2.5" />
          <text x="676" y="108" textAnchor="middle" fill="#18181b" fontSize="13" fontWeight="700">Total = 24 V</text>
          <text x="676" y="128" textAnchor="middle" fill="#ea580c" fontSize="13" fontWeight="700">20 A (Courants +)</text>
        </svg>
      );

    case 'phone-board':
    case 'phone-diagnostic':
    case 'phone-screen':
    case 'phone-charging':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Architecture interne smartphone et chaîne de charge">
          <rect x="40" y="25" width="720" height="170" rx="14" fill="#fafafa" stroke="#d4d4d8" />
          {/* Phone outline */}
          <rect x="80" y="45" width="120" height="130" rx="16" fill="#18181b" />
          <rect x="92" y="60" width="96" height="96" rx="6" fill="#27272a" />
          <rect x="102" y="70" width="38" height="44" rx="4" fill="#ea580c" />
          <text x="121" y="96" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">CPU</text>
          <rect x="146" y="70" width="34" height="72" rx="4" fill="#059669" />
          <text x="163" y="109" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700">BAT</text>
          <rect x="102" y="124" width="38" height="20" rx="3" fill="#52525b" />
          <text x="121" y="137" textAnchor="middle" fill="#fff" fontSize="7">USB-C</text>

          {/* Diagnostic chain */}
          {[
            { x: 245, title: '1. Chargeur 5V', sub: 'Tester câble & bloc', color: '#ea580c' },
            { x: 380, title: '2. Port USB-C', sub: 'Nettoyer / mesurer', color: '#18181b' },
            { x: 515, title: '3. Circuit PMIC', sub: 'Contrôle court-circuit', color: '#18181b' },
            { x: 650, title: '4. Batterie', sub: '3,7 V à 4,2 V saine', color: '#059669' },
          ].map((step, idx) => (
            <g key={step.title} transform={`translate(${step.x}, 70)`}>
              <rect width="108" height="80" rx="10" fill="#ffffff" stroke={step.color} strokeWidth="2" />
              <text x="54" y="34" textAnchor="middle" fill={step.color} fontSize="11" fontWeight="700">{step.title}</text>
              <text x="54" y="54" textAnchor="middle" fill="#52525b" fontSize="10">{step.sub}</text>
              {idx < 3 && (
                <line x1="108" y1="40" x2="135" y2="40" stroke="#a1a1aa" strokeWidth="2" />
              )}
            </g>
          ))}
        </svg>
      );

    case 'sewing-tools':
    case 'sewing-measurements':
    case 'sewing-pattern':
    case 'sewing-assembly':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Patron de corsage et repères droit-fil">
          <rect x="24" y="20" width="752" height="180" rx="12" fill="#fafafa" stroke="#d4d4d8" />
          {/* Fabric fold */}
          <line x1="130" y1="36" x2="130" y2="184" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="78" y="114" textAnchor="middle" fill="#c2410c" fontSize="11" fontWeight="700">PLIURE</text>
          <text x="78" y="130" textAnchor="middle" fill="#71717a" fontSize="10">Milieu devant</text>
          {/* Bodice outline */}
          <path d="M 130 56 Q 170 76 190 50 L 250 64 Q 245 104 282 110 L 260 176 L 130 176 Z" fill="#fff7ed" stroke="#18181b" strokeWidth="2" />
          {/* Darts */}
          <line x1="196" y1="176" x2="206" y2="118" stroke="#ea580c" strokeWidth="1.5" />
          <line x1="216" y1="176" x2="206" y2="118" stroke="#ea580c" strokeWidth="1.5" />
          {/* Labels */}
          <text x="206" y="102" textAnchor="middle" fill="#18181b" fontSize="10" fontWeight="600">Poitrine ÷ 4</text>
          <text x="390" y="68" fill="#18181b" fontSize="13" fontWeight="700">Règles de coupe Wax</text>
          <text x="390" y="96" fill="#52525b" fontSize="12">• Aisance buste : +2 à +4 cm (ajusté) ou +8 cm (ample)</text>
          <text x="390" y="120" fill="#52525b" fontSize="12">• Marge couture côtés & épaules : +1,5 cm</text>
          <text x="390" y="144" fill="#52525b" fontSize="12">• Marge ourlet bas de robe : +3 à +4 cm</text>
          <text x="390" y="168" fill="#c2410c" fontSize="12" fontWeight="600">• Droit-fil strictement parallèle à la lisière</text>
        </svg>
      );

    case 'pastry-ingredients':
    case 'pastry-lamination':
    case 'pastry-creams':
    case 'pastry-hygiene':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Repères de température en pâtisserie">
          <rect x="24" y="20" width="752" height="180" rx="12" fill="#fafafa" stroke="#d4d4d8" />
          <text x="48" y="48" fill="#18181b" fontSize="13" fontWeight="700">Échelle des températures clés en pâtisserie & hygiène HACCP</text>
          {/* Bar */}
          <rect x="48" y="88" width="704" height="22" rx="11" fill="#e4e4e7" />
          <rect x="48" y="88" width="140" height="22" rx="11" fill="#0ea5e9" />
          <rect x="188" y="88" width="150" height="22" fill="#059669" />
          <rect x="338" y="88" width="140" height="22" fill="#eab308" />
          <rect x="478" y="88" width="274" height="22" rx="11" fill="#ea580c" />
          {[
            { x: 118, temp: '+1° à +4°C', label: 'Chaîne du froid' },
            { x: 263, temp: '26° à 28°C', label: 'Pousse levure' },
            { x: 408, temp: '45° à 50°C', label: 'Mort levure' },
            { x: 560, temp: '170°–180°C', label: 'Tartes / Cakes' },
            { x: 690, temp: '190°C', label: 'Croissants' },
          ].map((mark) => (
            <g key={mark.temp}>
              <line x1={mark.x} y1="112" x2={mark.x} y2="128" stroke="#18181b" strokeWidth="1.5" />
              <text x={mark.x} y="148" textAnchor="middle" fill="#18181b" fontSize="12" fontWeight="700">{mark.temp}</text>
              <text x={mark.x} y="168" textAnchor="middle" fill="#52525b" fontSize="11">{mark.label}</text>
            </g>
          ))}
        </svg>
      );

    case 'hair-sectioning':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Sectionnement en 4 cadrans capillaires">
          <rect x="24" y="20" width="752" height="180" rx="12" fill="#fafafa" stroke="#d4d4d8" />
          <circle cx="170" cy="110" r="68" fill="#fff7ed" stroke="#18181b" strokeWidth="2.5" />
          <line x1="170" y1="42" x2="170" y2="178" stroke="#ea580c" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="102" y1="110" x2="238" y2="110" stroke="#ea580c" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="170" cy="110" r="5" fill="#ea580c" />
          <text x="136" y="88" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600">Z1</text>
          <text x="204" y="88" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600">Z2</text>
          <text x="136" y="138" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600">Z3</text>
          <text x="204" y="138" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600">Z4</text>
          <text x="170" y="34" textAnchor="middle" fill="#71717a" fontSize="10" fontWeight="600">FRONT</text>
          <text x="170" y="196" textAnchor="middle" fill="#71717a" fontSize="10" fontWeight="600">NUQUE</text>

          <text x="310" y="64" fill="#18181b" fontSize="14" fontWeight="700">Méthode de sectionnement en 4 zones</text>
          <text x="310" y="96" fill="#52525b" fontSize="12">1. Raie médiane continue : du milieu du front à la nuque.</text>
          <text x="310" y="122" fill="#52525b" fontSize="12">2. Raie transversale : d’une oreille à l’autre par le sommet (vertex).</text>
          <text x="310" y="148" fill="#52525b" fontSize="12">3. Fixer chaque cadran avec une pince crocodile propre.</text>
          <text x="310" y="174" fill="#c2410c" fontSize="12" fontWeight="600">Résultat : coupes, tresses et soins parfaitement symétriques.</text>
        </svg>
      );

    case 'hair-color':
    case 'hair-care':
    case 'hair-salon':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Neutralisation des reflets colorimétrie">
          <rect x="24" y="20" width="752" height="180" rx="12" fill="#fafafa" stroke="#d4d4d8" />
          <text x="400" y="50" textAnchor="middle" fill="#18181b" fontSize="14" fontWeight="700">Loi des couleurs complémentaires (Neutralisation)</text>
          {[
            { y: 80, c1: '#eab308', l1: 'Jaune', c2: '#7c3aed', l2: 'Violet (irisé)' },
            { y: 122, c1: '#ea580c', l1: 'Orange / Cuivré', c2: '#2563eb', l2: 'Bleu (cendré)' },
            { y: 164, c1: '#dc2626', l1: 'Rouge', c2: '#059669', l2: 'Vert (mat)' },
          ].map((pair) => (
            <g key={pair.l1}>
              <rect x="140" y={pair.y - 16} width="180" height="32" rx="16" fill={pair.c1} />
              <text x="230" y={pair.y + 4} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">{pair.l1}</text>
              <text x="400" y={pair.y + 5} textAnchor="middle" fill="#52525b" fontSize="12" fontWeight="700">↔ neutralisé par ↔</text>
              <rect x="480" y={pair.y - 16} width="180" height="32" rx="16" fill={pair.c2} />
              <text x="570" y={pair.y + 4} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">{pair.l2}</text>
            </g>
          ))}
        </svg>
      );

    case 'elec-panel':
    case 'elec-circuits':
    case 'elec-earthing':
    case 'elec-testing':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Schéma va-et-vient et code couleur">
          <rect x="24" y="20" width="752" height="180" rx="12" fill="#fafafa" stroke="#d4d4d8" />
          <text x="48" y="48" fill="#18181b" fontSize="13" fontWeight="700">Code couleur normalisé & Schéma de principe Va-et-Vient</text>
          {/* Legend */}
          <line x1="48" y1="78" x2="100" y2="78" stroke="#dc2626" strokeWidth="4" />
          <text x="110" y="82" fill="#18181b" fontSize="12" fontWeight="600">Phase (L) — Rouge / Marron</text>
          <line x1="48" y1="112" x2="100" y2="112" stroke="#2563eb" strokeWidth="4" />
          <text x="110" y="116" fill="#18181b" fontSize="12" fontWeight="600">Neutre (N) — Bleu clair</text>
          <line x1="48" y1="146" x2="100" y2="146" stroke="#16a34a" strokeWidth="4" strokeDasharray="8 6" />
          <text x="110" y="150" fill="#18181b" fontSize="12" fontWeight="600">Terre (PE) — Vert / Jaune</text>

          {/* Circuit */}
          <rect x="380" y="96" width="60" height="44" rx="6" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
          <text x="410" y="122" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700">VV1 (L)</text>
          <rect x="530" y="96" width="60" height="44" rx="6" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
          <text x="560" y="122" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700">VV2 (L)</text>
          <line x1="330" y1="118" x2="380" y2="118" stroke="#dc2626" strokeWidth="3" />
          <line x1="440" y1="108" x2="530" y2="108" stroke="#ea580c" strokeWidth="2.5" />
          <line x1="440" y1="128" x2="530" y2="128" stroke="#ea580c" strokeWidth="2.5" />
          <text x="485" y="98" textAnchor="middle" fill="#c2410c" fontSize="10" fontWeight="600">2 Navettes</text>
          <line x1="590" y1="118" x2="660" y2="118" stroke="#ea580c" strokeWidth="3" />
          <circle cx="688" cy="118" r="24" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
          <text x="688" y="122" textAnchor="middle" fill="#92400e" fontSize="10" fontWeight="700">LED</text>
          <line x1="688" y1="142" x2="688" y2="170" stroke="#2563eb" strokeWidth="3" />
          <line x1="688" y1="170" x2="330" y2="170" stroke="#2563eb" strokeWidth="3" />
          <text x="510" y="186" textAnchor="middle" fill="#2563eb" fontSize="10" fontWeight="600">Neutre direct vers le disjoncteur 10 A</text>
        </svg>
      );

    case 'pc-hardware':
    case 'pc-files':
    case 'pc-office':
    case 'pc-security':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Composants ordinateur et raccourcis">
          <rect x="24" y="20" width="752" height="180" rx="12" fill="#fafafa" stroke="#d4d4d8" />
          {[
            { x: 52, title: 'CPU (Processeur)', sub: 'Cerveau qui exécute\nles calculs', bg: '#fff7ed', stroke: '#ea580c' },
            { x: 236, title: 'RAM (Mémoire vive)', sub: 'Bureau temporaire\n8 Go recommandé', bg: '#ffffff', stroke: '#18181b' },
            { x: 420, title: 'SSD (Stockage)', sub: 'Conservation durable\nRapide & solide', bg: '#ffffff', stroke: '#18181b' },
            { x: 604, title: 'Cloud & 2FA', sub: 'Sauvegarde 3-2-1\nProtection compte', bg: '#ecfdf5', stroke: '#059669' },
          ].map((item, idx) => (
            <g key={item.title} transform={`translate(${item.x}, 54)`}>
              <rect width="144" height="96" rx="10" fill={item.bg} stroke={item.stroke} strokeWidth="2" />
              <text x="72" y="34" textAnchor="middle" fill="#18181b" fontSize="12" fontWeight="700">{item.title}</text>
              {item.sub.split('\n').map((line, i) => (
                <text key={line} x="72" y={58 + i * 16} textAnchor="middle" fill="#52525b" fontSize="10.5">{line}</text>
              ))}
              {idx < 3 && <line x1="144" y1="48" x2="184" y2="48" stroke="#a1a1aa" strokeWidth="2" />}
            </g>
          ))}
          <text x="400" y="180" textAnchor="middle" fill="#52525b" fontSize="12" fontWeight="600">
            Raccourcis clés : Ctrl+C (Copier) · Ctrl+V (Coller) · Ctrl+Z (Annuler) · Ctrl+S (Enregistrer)
          </text>
        </svg>
      );

    case 'mkt-funnel':
    case 'mkt-content':
    case 'mkt-ads':
    case 'mkt-metrics':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Entonnoir de conversion marketing">
          <rect x="24" y="20" width="752" height="180" rx="12" fill="#fafafa" stroke="#d4d4d8" />
          {[
            { w: 360, x: 220, y: 40, bg: '#ffedd5', text: '1. ATTENTION — Reel / TikTok / Post (1 000 vues)', tc: '#9a3412' },
            { w: 290, x: 255, y: 80, bg: '#fed7aa', text: '2. INTÉRÊT — Astuces & Preuves sociales (120 clics)', tc: '#9a3412' },
            { w: 220, x: 290, y: 120, bg: '#fb923c', text: '3. DÉSIR — WhatsApp Business (30 messages)', tc: '#ffffff' },
            { w: 150, x: 325, y: 160, bg: '#ea580c', text: '4. ACTION — 6 Ventes', tc: '#ffffff' },
          ].map((stage) => (
            <g key={stage.text}>
              <rect x={stage.x} y={stage.y} width={stage.w} height="32" rx="8" fill={stage.bg} />
              <text x="400" y={stage.y + 20} textAnchor="middle" fill={stage.tc} fontSize="11.5" fontWeight="700">{stage.text}</text>
            </g>
          ))}
        </svg>
      );

    case 'acc-journal':
    case 'acc-taccount':
    case 'acc-balance':
    case 'acc-cashflow':
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Équilibre Débit Crédit et Bilan">
          <rect x="24" y="20" width="752" height="180" rx="12" fill="#fafafa" stroke="#d4d4d8" />
          {/* T-account */}
          <text x="210" y="54" textAnchor="middle" fill="#18181b" fontSize="14" fontWeight="700">Compte en T (Partie double)</text>
          <line x1="70" y1="68" x2="350" y2="68" stroke="#18181b" strokeWidth="3" />
          <line x1="210" y1="68" x2="210" y2="176" stroke="#18181b" strokeWidth="3" />
          <text x="140" y="96" textAnchor="middle" fill="#ea580c" fontSize="12" fontWeight="700">DÉBIT (Emploi)</text>
          <text x="280" y="96" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">CRÉDIT (Ressource)</text>
          <text x="140" y="128" textAnchor="middle" fill="#52525b" fontSize="11">Caisse : +100 000</text>
          <text x="280" y="128" textAnchor="middle" fill="#52525b" fontSize="11">Ventes : +100 000</text>
          <text x="210" y="192" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700">Total Débit = Total Crédit</text>

          {/* Balance */}
          <rect x="420" y="42" width="160" height="130" rx="8" fill="#fff7ed" stroke="#ea580c" strokeWidth="2" />
          <text x="500" y="68" textAnchor="middle" fill="#c2410c" fontSize="12" fontWeight="700">ACTIF (Emplois)</text>
          <text x="500" y="96" textAnchor="middle" fill="#3f3f46" fontSize="11">Matériel · Stock</text>
          <text x="500" y="116" textAnchor="middle" fill="#3f3f46" fontSize="11">Clients · Caisse</text>
          <text x="500" y="150" textAnchor="middle" fill="#18181b" fontSize="12" fontWeight="700">800 000 FCFA</text>

          <rect x="594" y="42" width="160" height="130" rx="8" fill="#f4f4f5" stroke="#18181b" strokeWidth="2" />
          <text x="674" y="68" textAnchor="middle" fill="#18181b" fontSize="12" fontWeight="700">PASSIF (Origines)</text>
          <text x="674" y="96" textAnchor="middle" fill="#3f3f46" fontSize="11">Capital propre</text>
          <text x="674" y="116" textAnchor="middle" fill="#3f3f46" fontSize="11">Emprunts · Dettes</text>
          <text x="674" y="150" textAnchor="middle" fill="#18181b" fontSize="12" fontWeight="700">800 000 FCFA</text>
        </svg>
      );

    case 'ent-bmc':
    case 'ent-pricing':
    case 'ent-marketing':
    case 'ent-plan':
    default:
      return (
        <svg viewBox="0 0 800 220" className="w-full h-auto max-w-3xl" role="img" aria-label="Business Model Canvas simplifié">
          <rect x="24" y="20" width="752" height="180" rx="10" fill="#ffffff" stroke="#18181b" strokeWidth="2" />
          {/* Vertical dividers */}
          <line x1="174" y1="20" x2="174" y2="150" stroke="#d4d4d8" strokeWidth="1.5" />
          <line x1="324" y1="20" x2="324" y2="150" stroke="#d4d4d8" strokeWidth="1.5" />
          <line x1="474" y1="20" x2="474" y2="150" stroke="#d4d4d8" strokeWidth="1.5" />
          <line x1="624" y1="20" x2="624" y2="150" stroke="#d4d4d8" strokeWidth="1.5" />
          {/* Bottom bar */}
          <line x1="24" y1="150" x2="776" y2="150" stroke="#18181b" strokeWidth="1.5" />
          <line x1="400" y1="150" x2="400" y2="200" stroke="#d4d4d8" strokeWidth="1.5" />
          {/* Center highlight */}
          <rect x="325" y="21" width="148" height="128" fill="#fff7ed" />
          <text x="99" y="54" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700">Partenaires</text>
          <text x="99" y="72" textAnchor="middle" fill="#71717a" fontSize="10">Fournisseurs clés</text>
          <text x="249" y="54" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700">Activités & Ressources</text>
          <text x="249" y="72" textAnchor="middle" fill="#71717a" fontSize="10">Outils · Savoir-faire</text>
          <text x="399" y="54" textAnchor="middle" fill="#c2410c" fontSize="12" fontWeight="700">Proposition</text>
          <text x="399" y="72" textAnchor="middle" fill="#c2410c" fontSize="12" fontWeight="700">de valeur</text>
          <text x="399" y="96" textAnchor="middle" fill="#52525b" fontSize="10">Quel problème</text>
          <text x="399" y="110" textAnchor="middle" fill="#52525b" fontSize="10">résolvez-vous ?</text>
          <text x="549" y="54" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700">Relation & Canaux</text>
          <text x="549" y="72" textAnchor="middle" fill="#71717a" fontSize="10">WhatsApp · Boutique</text>
          <text x="699" y="54" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700">Clients cibles</text>
          <text x="699" y="72" textAnchor="middle" fill="#71717a" fontSize="10">Segments rentables</text>
          <text x="212" y="180" textAnchor="middle" fill="#18181b" fontSize="11.5" fontWeight="700">Structure de coûts (fixes + variables)</text>
          <text x="588" y="180" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="700">Sources de revenus (ventes & acomptes)</text>
        </svg>
      );
  }
};
