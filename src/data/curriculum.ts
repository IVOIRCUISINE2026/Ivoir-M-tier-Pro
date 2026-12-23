import { Chapter, Trade, TradeId } from '../types/curriculum';
import { TRADES_PART_1 } from './tradesPart1';
import { TRADES_PART_2 } from './tradesPart2';
import { PHONE_EXTRA_CHAPTERS, SOLAR_EXTRA_CHAPTERS } from './extraChaptersSolarTel';
import { PASTRY_EXTRA_CHAPTERS, SEWING_EXTRA_CHAPTERS } from './extraChaptersCouPat';
import { ELECTRICITY_EXTRA_CHAPTERS, HAIR_EXTRA_CHAPTERS } from './extraChaptersEleCoi';
import { INFORMATICS_EXTRA_CHAPTERS, MARKETING_EXTRA_CHAPTERS } from './extraChaptersInfMkt';
import { ACCOUNTING_EXTRA_CHAPTERS, ENTREPRENEURSHIP_EXTRA_CHAPTERS } from './extraChaptersCptEnt';

export const HERO_IMAGE = '/src/assets/images/hero_vocational_training_1798053305691.jpg';

const EXTRA_CHAPTERS_BY_TRADE: Record<TradeId, Chapter[]> = {
  solaire: SOLAR_EXTRA_CHAPTERS,
  telephone: PHONE_EXTRA_CHAPTERS,
  couture: SEWING_EXTRA_CHAPTERS,
  patisserie: PASTRY_EXTRA_CHAPTERS,
  coiffure: HAIR_EXTRA_CHAPTERS,
  electricite: ELECTRICITY_EXTRA_CHAPTERS,
  informatique: INFORMATICS_EXTRA_CHAPTERS,
  marketing: MARKETING_EXTRA_CHAPTERS,
  comptabilite: ACCOUNTING_EXTRA_CHAPTERS,
  entrepreneuriat: ENTREPRENEURSHIP_EXTRA_CHAPTERS,
};

// Exact ordering matching the reference poster:
// 1. Installation Solaire
// 2. Réparation de Téléphones
// 3. Couture et Mode
// 4. Pâtisserie et Restauration
// 5. Coiffure et Esthétique
// 6. Électricité Bâtiment
// 7. Informatique de Base
// 8. Marketing sur les Réseaux
// 9. Comptabilité de Base
// 10. Entrepreneuriat
// Each trade now contains 10 detailed, illustrated chapters (100 total).
export const TRADES: Trade[] = [...TRADES_PART_1, ...TRADES_PART_2]
  .map((trade) => {
    const extra = EXTRA_CHAPTERS_BY_TRADE[trade.id] || [];
    const chapters = [...trade.chapters, ...extra].sort((a, b) => a.number - b.number);
    return {
      ...trade,
      duration: '24 heures',
      chapters,
    };
  })
  .sort((a, b) => a.order - b.order);

export function getTradeById(id: TradeId): Trade | undefined {
  return TRADES.find((t) => t.id === id);
}

export const TOTAL_CHAPTERS = TRADES.reduce((sum, t) => sum + t.chapters.length, 0);
