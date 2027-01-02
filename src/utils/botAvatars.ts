export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

export interface BotPortraitSpec {
  bgFrom: string;
  bgTo: string;
  bgAccent: string;
  skin: string;
  skinShade: string;
  hairColor: string;
  hairStyle: 'afro' | 'fade' | 'braids' | 'bun' | 'curly' | 'headscarf' | 'twists' | 'short';
  shirtColor: string;
  shirtAccent: string;
  shirtStyle: 'collar' | 'hoodie' | 'stripe' | 'neck';
  glasses: 'none' | 'round' | 'square';
  expression: 'smile' | 'grin' | 'calm';
  earrings: boolean;
}

const BG_PALETTES: Array<[string, string, string]> = [
  ['#1CB0F6', '#0284C7', '#BAE6FD'],
  ['#58CC02', '#16A34A', '#DCFCE7'],
  ['#7B5CFF', '#5E3FE0', '#E9D5FF'],
  ['#FF9600', '#EA580C', '#FED7AA'],
  ['#0D9488', '#0F766E', '#99F6E4'],
  ['#EC4899', '#BE185D', '#FBCFE8'],
  ['#3B82F6', '#1D4ED8', '#BFDBFE'],
  ['#F59E0B', '#B45309', '#FDE68A'],
  ['#6366F1', '#4338CA', '#C7D2FE'],
  ['#14B8A6', '#0F766E', '#CCFBF1'],
  ['#EF4444', '#B91C1C', '#FECACA'],
  ['#8B5CF6', '#6D28D9', '#DDD6FE'],
];

const SKIN_TONES: Array<[string, string]> = [
  ['#8D5524', '#6E4019'],
  ['#A46B3C', '#84522A'],
  ['#704122', '#522E17'],
  ['#B87E4E', '#976238'],
  ['#61361B', '#462511'],
  ['#C68D5B', '#A36D40'],
  ['#9A6032', '#7A4822'],
  ['#7E4B28', '#5E361B'],
];

const HAIR_COLORS = ['#111827', '#1F1B18', '#2C1E16', '#3B2820', '#18181B'];

const SHIRT_PALETTES: Array<[string, string]> = [
  ['#1E293B', '#38BDF8'],
  ['#0F766E', '#FDE047'],
  ['#1D4ED8', '#93C5FD'],
  ['#4C1D95', '#C4B5FD'],
  ['#991B1B', '#FCA5A5'],
  ['#14532D', '#86EFAC'],
  ['#B45309', '#FEF08A'],
  ['#334155', '#FFFFFF'],
  ['#831843', '#F9A8D4'],
  ['#312E81', '#A5B4FC'],
  ['#065F46', '#6EE7B7'],
  ['#7C2D12', '#FDBA74'],
];

const HAIR_STYLES: BotPortraitSpec['hairStyle'][] = [
  'afro',
  'fade',
  'braids',
  'bun',
  'curly',
  'headscarf',
  'twists',
  'short',
];

const SHIRT_STYLES: BotPortraitSpec['shirtStyle'][] = ['collar', 'hoodie', 'stripe', 'neck'];

export function getBotPortraitSpec(seed: string): BotPortraitSpec {
  const h = hashSeed(seed);
  const bg = BG_PALETTES[h % BG_PALETTES.length];
  const skin = SKIN_TONES[(h >>> 4) % SKIN_TONES.length];
  const hairColor = HAIR_COLORS[(h >>> 7) % HAIR_COLORS.length];
  const hairStyle = HAIR_STYLES[(h >>> 9) % HAIR_STYLES.length];
  const shirt = SHIRT_PALETTES[(h >>> 12) % SHIRT_PALETTES.length];
  const shirtStyle = SHIRT_STYLES[(h >>> 16) % SHIRT_STYLES.length];
  const glassesRoll = (h >>> 18) % 6;
  const glasses: BotPortraitSpec['glasses'] =
    glassesRoll === 0 ? 'round' : glassesRoll === 1 ? 'square' : 'none';
  const expressionRoll = (h >>> 21) % 3;
  const expression: BotPortraitSpec['expression'] =
    expressionRoll === 0 ? 'smile' : expressionRoll === 1 ? 'grin' : 'calm';
  const earrings = (hairStyle === 'braids' || hairStyle === 'bun' || hairStyle === 'headscarf') && (h & 1) === 0;

  return {
    bgFrom: bg[0],
    bgTo: bg[1],
    bgAccent: bg[2],
    skin: skin[0],
    skinShade: skin[1],
    hairColor,
    hairStyle,
    shirtColor: shirt[0],
    shirtAccent: shirt[1],
    shirtStyle,
    glasses,
    expression,
    earrings,
  };
}

/** Distinct gradient banner style for every seeded classmate/bot profile */
export function getBotBannerStyle(seed: string): {
  background: string;
  accentDotColor: string;
} {
  const h = hashSeed(`banner_${seed}`);
  const p = BG_PALETTES[h % BG_PALETTES.length];
  const p2 = BG_PALETTES[(h + 3) % BG_PALETTES.length];
  const angle = 110 + (h % 55);
  return {
    background: `linear-gradient(${angle}deg, ${p[0]} 0%, ${p[1]} 52%, ${p2[1]} 100%)`,
    accentDotColor: p[2],
  };
}

/** Deterministic-per-hour realistic online presence for seeded bots (~40% online) */
export function isBotId(uid: string | null | undefined): boolean {
  return Boolean(uid && uid.startsWith('peer-s'));
}

export function isBotOnline(uid: string): boolean {
  const hourBucket = Math.floor(Date.now() / (1000 * 60 * 60));
  const h = hashSeed(`${uid}_online_${hourBucket}`);
  return h % 100 < 42;
}

export function getBotLastSeenLabel(uid: string): string {
  if (isBotOnline(uid)) return 'Online';
  const hourBucket = Math.floor(Date.now() / (1000 * 60 * 60));
  const mins = 8 + (hashSeed(`${uid}_seen_${hourBucket}`) % 180);
  if (mins < 60) return `Active ${mins}m ago`;
  return `Active ${Math.floor(mins / 60)}h ago`;
}
