import {GradeLevel} from '../types';

export type GameKind = 'blitz' | 'match' | 'scramble';

export interface BlitzQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  subject: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface ScrambleWord {
  word: string;
  hint: string;
  subject: string;
}

export const GRADE_BLITZ_QUESTIONS: Record<GradeLevel, BlitzQuestion[]> = {
  9: [
    {prompt: 'SI unit of length?', options: ['Meter (m)', 'Foot', 'Gram', 'Liter'], correctIndex: 0, subject: 'Physics'},
    {prompt: 'Slope of y = 3x + 2?', options: ['2', '3', '5', '1'], correctIndex: 1, subject: 'Math'},
    {prompt: 'Basic unit of life?', options: ['Atom', 'Cell', 'Organ', 'Tissue'], correctIndex: 1, subject: 'Biology'},
    {prompt: 'Symbol for Sodium?', options: ['So', 'Sd', 'Na', 'S'], correctIndex: 2, subject: 'Chemistry'},
    {prompt: 'Speed formula?', options: ['d × t', 'd / t', 't / d', 'm × a'], correctIndex: 1, subject: 'Physics'},
    {prompt: 'Solve: 4x = 28', options: ['6', '7', '8', '9'], correctIndex: 1, subject: 'Math'},
    {prompt: 'Unit of electric current?', options: ['Volt', 'Ohm', 'Ampere', 'Watt'], correctIndex: 2, subject: 'Physics'},
    {prompt: 'Gas plants absorb?', options: ['O₂', 'N₂', 'CO₂', 'He'], correctIndex: 2, subject: 'Biology'},
  ],
  10: [
    {prompt: 'pH of a neutral solution?', options: ['3', '5', '7', '10'], correctIndex: 2, subject: 'Chemistry'},
    {prompt: 'Moles in 36g of H₂O?', options: ['1', '2', '3', '4'], correctIndex: 1, subject: 'Chemistry'},
    {prompt: 'Base pairing with A in DNA?', options: ['C', 'G', 'T', 'U'], correctIndex: 2, subject: 'Biology'},
    {prompt: 'sin(30°) = ?', options: ['0', '0.5', '1', '√3/2'], correctIndex: 1, subject: 'Math'},
    {prompt: 'Powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Vacuole'], correctIndex: 2, subject: 'Biology'},
    {prompt: 'Shared electrons form a ___ bond.', options: ['Ionic', 'Covalent', 'Metallic', 'Nuclear'], correctIndex: 1, subject: 'Chemistry'},
    {prompt: 'Phase where chromosomes align?', options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], correctIndex: 1, subject: 'Biology'},
    {prompt: 'log₁₀(100) = ?', options: ['1', '2', '10', '100'], correctIndex: 1, subject: 'Math'},
  ],
  11: [
    {prompt: 'When demand rises, price usually:', options: ['Rises', 'Falls', 'Halves', 'Vanishes'], correctIndex: 0, subject: 'Economics'},
    {prompt: 'Surplus happens when:', options: ['Qd > Qs', 'Qs > Qd', 'P = 0', 'Tax = 0'], correctIndex: 1, subject: 'Economics'},
    {prompt: 'Dot product of perpendicular vectors?', options: ['1', '-1', '0', '2'], correctIndex: 2, subject: 'Physics'},
    {prompt: 'cos(0°) = ?', options: ['0', '1', '-1', '0.5'], correctIndex: 1, subject: 'Math'},
    {prompt: 'GDP counts only ___ goods.', options: ['Used', 'Intermediate', 'Final', 'Free'], correctIndex: 2, subject: 'Economics'},
    {prompt: 'Unit of work?', options: ['Watt', 'Newton', 'Joule', 'Tesla'], correctIndex: 2, subject: 'Physics'},
    {prompt: 'Enzymes are mostly:', options: ['Lipids', 'Proteins', 'Minerals', 'Salts'], correctIndex: 1, subject: 'Biology'},
    {prompt: 'Ideal gas law?', options: ['PV = nRT', 'F = ma', 'E = mc²', 'V = IR'], correctIndex: 0, subject: 'Chemistry'},
  ],
  12: [
    {prompt: 'Derivative of x³?', options: ['3x', '3x²', 'x²', '6x'], correctIndex: 1, subject: 'Math'},
    {prompt: 'lim(x→2) (x²−4)/(x−2)?', options: ['0', '2', '4', '8'], correctIndex: 2, subject: 'Math'},
    {prompt: '6Ω || 3Ω resistors = ?', options: ['9 Ω', '4.5 Ω', '2 Ω', '1 Ω'], correctIndex: 2, subject: 'Physics'},
    {prompt: 'KE of 2kg at 5 m/s?', options: ['10 J', '20 J', '25 J', '50 J'], correctIndex: 2, subject: 'Physics'},
    {prompt: 'Work W = q × ?', options: ['I', 'R', 'V', 't'], correctIndex: 2, subject: 'Physics'},
    {prompt: '∫ 2x dx = ?', options: ['x² + C', '2x² + C', '2 + C', 'x + C'], correctIndex: 0, subject: 'Math'},
    {prompt: 'Unit of frequency?', options: ['Hertz', 'Meter', 'Volt', 'Coulomb'], correctIndex: 0, subject: 'Physics'},
    {prompt: 'log₂(32) = ?', options: ['4', '5', '6', '8'], correctIndex: 1, subject: 'Math'},
  ],
};

export const GRADE_MATCH_PAIRS: Record<GradeLevel, MatchPair[]> = {
  9: [
    {id: 'm1', left: 'Force', right: 'Newton (N)'},
    {id: 'm2', left: 'Time', right: 'Second (s)'},
    {id: 'm3', left: 'Water', right: 'H₂O'},
    {id: 'm4', left: 'Sodium', right: 'Na'},
    {id: 'm5', left: 'Velocity', right: 'm/s'},
    {id: 'm6', left: 'Plant Food', right: 'Glucose'},
  ],
  10: [
    {id: 'm1', left: 'Acid + Base', right: 'Salt + Water'},
    {id: 'm2', left: 'Adenine (A)', right: 'Thymine (T)'},
    {id: 'm3', left: 'Meiosis', right: 'Gametes (n)'},
    {id: 'm4', left: 'Neutral pH', right: '7'},
    {id: 'm5', left: 'Ionic Bond', right: 'Electron Transfer'},
    {id: 'm6', left: 'sin(90°)', right: '1'},
  ],
  11: [
    {id: 'm1', left: 'GDP', right: 'Final Output'},
    {id: 'm2', left: 'Shortage', right: 'Qd > Qs'},
    {id: 'm3', left: 'Work', right: 'Joule (J)'},
    {id: 'm4', left: 'Power', right: 'Watt (W)'},
    {id: 'm5', left: 'Enzymes', right: 'Catalysts'},
    {id: 'm6', left: 'Ideal Gas', right: 'PV = nRT'},
  ],
  12: [
    {id: 'm1', left: 'd/dx(x²)', right: '2x'},
    {id: 'm2', left: 'Ohm’s Law', right: 'V = IR'},
    {id: 'm3', left: 'Kinetic Energy', right: '½mv²'},
    {id: 'm4', left: 'Momentum', right: 'p = mv'},
    {id: 'm5', left: 'Frequency', right: 'Hertz (Hz)'},
    {id: 'm6', left: 'd/dx(sin x)', right: 'cos x'},
  ],
};

export const GRADE_SCRAMBLE_WORDS: Record<GradeLevel, ScrambleWord[]> = {
  9: [
    {word: 'VECTOR', hint: 'Quantity with magnitude and direction', subject: 'Physics'},
    {word: 'CELL', hint: 'Smallest living unit of organisms', subject: 'Biology'},
    {word: 'ATOM', hint: 'Basic building block of matter', subject: 'Chemistry'},
    {word: 'ANGLE', hint: 'Formed by two rays sharing a vertex', subject: 'Math'},
    {word: 'FORCE', hint: 'Push or pull measured in newtons', subject: 'Physics'},
  ],
  10: [
    {word: 'MITOSIS', hint: 'Cell division making 2 identical cells', subject: 'Biology'},
    {word: 'MOLE', hint: '6.02 × 10²³ particles of a substance', subject: 'Chemistry'},
    {word: 'ENZYME', hint: 'Protein that speeds up reactions', subject: 'Biology'},
    {word: 'ALKALI', hint: 'A base that dissolves in water', subject: 'Chemistry'},
    {word: 'COSINE', hint: 'Adjacent over hypotenuse ratio', subject: 'Math'},
  ],
  11: [
    {word: 'DEMAND', hint: 'Willingness & ability to buy at a price', subject: 'Economics'},
    {word: 'SURPLUS', hint: 'Quantity supplied exceeds demanded', subject: 'Economics'},
    {word: 'TORQUE', hint: 'Turning effect of a force', subject: 'Physics'},
    {word: 'ENTROPY', hint: 'Measure of disorder in a system', subject: 'Chemistry'},
    {word: 'MATRIX', hint: 'Rectangular grid of numbers', subject: 'Math'},
  ],
  12: [
    {word: 'LIMIT', hint: 'Value a function approaches near a point', subject: 'Math'},
    {word: 'INERTIA', hint: 'Resistance to change in motion', subject: 'Physics'},
    {word: 'PROTON', hint: 'Positively charged atomic particle', subject: 'Chemistry'},
    {word: 'GENOME', hint: 'Complete set of DNA in an organism', subject: 'Biology'},
    {word: 'CURRENT', hint: 'Flow of electric charge per second', subject: 'Physics'},
  ],
};

export const GAME_META: Record<
  GameKind,
  {title: string; short: string; emoji: string; accent: string; desc: string}
> = {
  blitz: {
    title: 'Speed Quiz Blitz',
    short: 'Blitz',
    emoji: '⚡',
    accent: '#FFC800',
    desc: '30-second rapid-fire quiz for your grade!',
  },
  match: {
    title: 'Formula & Term Match',
    short: 'Match',
    emoji: '🧩',
    accent: '#1CB0F6',
    desc: 'Pair key formulas, units, and concepts fast!',
  },
  scramble: {
    title: 'Science Scramble',
    short: 'Scramble',
    emoji: '🔤',
    accent: '#58CC02',
    desc: 'Unscramble study terms using quick clues!',
  },
};
