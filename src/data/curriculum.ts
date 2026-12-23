import { Trade, TradeId } from '../types/curriculum';
import { TRADES_PART_1 } from './tradesPart1';
import { TRADES_PART_2 } from './tradesPart2';

export const HERO_IMAGE = '/src/assets/images/hero_vocational_training_1798053305691.jpg';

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
export const TRADES: Trade[] = [...TRADES_PART_1, ...TRADES_PART_2].sort(
  (a, b) => a.order - b.order,
);

export function getTradeById(id: TradeId): Trade | undefined {
  return TRADES.find((t) => t.id === id);
}

export const TOTAL_CHAPTERS = TRADES.reduce((sum, t) => sum + t.chapters.length, 0);
