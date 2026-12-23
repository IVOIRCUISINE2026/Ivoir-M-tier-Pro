import { AccessCodeRecord, TradeId } from '../types/curriculum';
import { TRADES } from '../data/curriculum';

export const WAVE_PAYMENT_NUMBER = '0704002487';
export const WAVE_WA_PHONE = '2250704002487';
export const DEFAULT_PRICE_PER_TRADE_FCFA = 2000;

const CODES_STORAGE_KEY = 'ivoir_metier_pro_codes_v1';
const UNLOCKED_TRADES_STORAGE_KEY = 'ivoir_metier_pro_unlocked_trades_v1';
const PRICE_STORAGE_KEY = 'ivoir_metier_pro_price_v1';

// SHA-256 digest of the administrator passphrase (never stored in plaintext)
const ADMIN_PASSPHRASE_SHA256 =
  'ddaed968d4466834aa74e1e6de549a687ceea622bbc6ec076523f64cfba2747e';

const VALID_TRADE_IDS = new Set<TradeId>(TRADES.map((t) => t.id));

function randomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    let value = 0;
    do {
      crypto.getRandomValues(buf);
      value = buf[0];
    } while (value >= limit);
    return value % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

/**
 * Generates a unique 9-character access code combining the exact letters
 * I, V, O, I, R with 4 random digits (0-9), shuffled uniformly in probability mode.
 */
export function generateUniqueAccessCode(existingCodes: Set<string>): string {
  for (let attempt = 0; attempt < 500; attempt++) {
    const chars: string[] = ['I', 'V', 'O', 'I', 'R'];
    for (let i = 0; i < 4; i++) {
      chars.push(String(randomInt(10)));
    }
    // Uniform Fisher-Yates shuffle
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      const tmp = chars[i];
      chars[i] = chars[j];
      chars[j] = tmp;
    }
    const code = chars.join('');
    if (!existingCodes.has(code)) {
      return code;
    }
  }
  throw new Error('Impossible de générer un code unique.');
}

/**
 * Checks whether a candidate code matches the expected structure:
 * 9 characters containing exactly the multiset I, I, O, R, V plus 4 digits.
 */
export function isValidAccessCodeFormat(raw: string): boolean {
  const code = normalizeAccessCode(raw);
  if (code.length !== 9) return false;
  const digits = code.replace(/[^0-9]/g, '');
  const letters = code.replace(/[^A-Z]/g, '').split('').sort().join('');
  return digits.length === 4 && letters === 'IIORV';
}

export function normalizeAccessCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export async function verifyAdminPassphrase(input: string): Promise<boolean> {
  if (!input) return false;
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  return hashHex === ADMIN_PASSPHRASE_SHA256;
}

export function loadAccessCodes(): AccessCodeRecord[] {
  try {
    const raw = localStorage.getItem(CODES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is AccessCodeRecord =>
        item &&
        typeof item.code === 'string' &&
        Array.isArray(item.tradeIds) &&
        typeof item.status === 'string',
    );
  } catch {
    return [];
  }
}

export function saveAccessCodes(codes: AccessCodeRecord[]): void {
  try {
    localStorage.setItem(CODES_STORAGE_KEY, JSON.stringify(codes));
  } catch {
    // ignore storage quota errors
  }
}

export function loadUnlockedTradeIds(): TradeId[] {
  try {
    const raw = localStorage.getItem(UNLOCKED_TRADES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((id): id is TradeId => VALID_TRADE_IDS.has(id as TradeId))),
    );
  } catch {
    return [];
  }
}

export function saveUnlockedTradeIds(tradeIds: TradeId[]): void {
  try {
    const unique = Array.from(new Set(tradeIds));
    localStorage.setItem(UNLOCKED_TRADES_STORAGE_KEY, JSON.stringify(unique));
  } catch {
    // ignore storage quota errors
  }
}

export function loadPricePerTradeFcfa(): number {
  try {
    const raw = localStorage.getItem(PRICE_STORAGE_KEY);
    if (!raw) return DEFAULT_PRICE_PER_TRADE_FCFA;
    const num = Number(raw);
    if (!Number.isFinite(num) || num < 0) return DEFAULT_PRICE_PER_TRADE_FCFA;
    return Math.round(num);
  } catch {
    return DEFAULT_PRICE_PER_TRADE_FCFA;
  }
}

export function savePricePerTradeFcfa(price: number): void {
  try {
    const safe = Math.max(0, Math.round(Number.isFinite(price) ? price : DEFAULT_PRICE_PER_TRADE_FCFA));
    localStorage.setItem(PRICE_STORAGE_KEY, String(safe));
  } catch {
    // ignore storage quota errors
  }
}

export function formatFcfa(amount: number): string {
  return `${new Intl.NumberFormat('fr-FR').format(Math.round(amount))} FCFA`;
}

export interface RedeemResult {
  ok: boolean;
  unlockedTradeIds: TradeId[];
  appliedCodes: string[];
  updatedCodes: AccessCodeRecord[];
  error?: string;
}

/**
 * Redeems one or several access codes separated by commas, spaces, semicolons, or new lines.
 */
export function redeemAccessCodes(
  rawInput: string,
  learnerName: string,
  existingCodes: AccessCodeRecord[],
  currentlyUnlocked: TradeId[],
): RedeemResult {
  const tokens = rawInput
    .split(/[\s,;/]+/)
    .map((t) => normalizeAccessCode(t))
    .filter(Boolean);

  if (tokens.length === 0) {
    return {
      ok: false,
      unlockedTradeIds: currentlyUnlocked,
      appliedCodes: [],
      updatedCodes: existingCodes,
      error: 'Veuillez saisir au moins un code d’accès unique.',
    };
  }

  const nextCodes = existingCodes.map((c) => ({ ...c }));
  const unlockedSet = new Set<TradeId>(currentlyUnlocked);
  const appliedCodes: string[] = [];
  const invalidCodes: string[] = [];
  const revokedCodes: string[] = [];

  for (const token of new Set(tokens)) {
    const record = nextCodes.find((c) => normalizeAccessCode(c.code) === token);
    if (!record) {
      invalidCodes.push(token);
      continue;
    }
    if (record.status === 'revoked') {
      revokedCodes.push(token);
      continue;
    }

    // Valid active code (or already redeemed on this device)
    record.status = 'used';
    if (!record.usedAt) {
      record.usedAt = new Date().toISOString();
    }
    if (learnerName.trim() && !record.usedBy) {
      record.usedBy = learnerName.trim();
    }
    record.tradeIds.forEach((id) => {
      if (VALID_TRADE_IDS.has(id)) {
        unlockedSet.add(id);
      }
    });
    appliedCodes.push(record.code);
  }

  if (appliedCodes.length === 0) {
    if (revokedCodes.length > 0) {
      return {
        ok: false,
        unlockedTradeIds: currentlyUnlocked,
        appliedCodes: [],
        updatedCodes: existingCodes,
        error: `Ce code a été révoqué par l’administration : ${revokedCodes.join(', ')}.`,
      };
    }
    return {
      ok: false,
      unlockedTradeIds: currentlyUnlocked,
      appliedCodes: [],
      updatedCodes: existingCodes,
      error:
        invalidCodes.length === 1
          ? `Code d’accès introuvable ou incorrect (${invalidCodes[0]}). Vérifiez la saisie puis réessayez.`
          : `Codes introuvables ou incorrects (${invalidCodes.join(', ')}). Vérifiez votre saisie puis réessayez.`,
    };
  }

  const warningParts: string[] = [];
  if (invalidCodes.length > 0) {
    warningParts.push(`non reconnu(s) : ${invalidCodes.join(', ')}`);
  }
  if (revokedCodes.length > 0) {
    warningParts.push(`révoqué(s) : ${revokedCodes.join(', ')}`);
  }

  return {
    ok: true,
    unlockedTradeIds: Array.from(unlockedSet),
    appliedCodes,
    updatedCodes: nextCodes,
    error: warningParts.length > 0 ? `Note — ${warningParts.join(' · ')}.` : undefined,
  };
}
