import {CardRarity, MascotCard} from '../types';

export const MASCOT_CARDS: MascotCard[] = [
  // ---- COMMON (10) ----
  {
    id: 'card-pip-scout',
    name: 'Scout Nimo',
    title: 'First Steps Wolf',
    rarity: 'common',
    avatarId: 'pip-fox',
    power: 120,
    subjectTag: 'All Subjects',
    accent: '#58CC02',
    description: 'Always keeps his glasses polished before opening a fresh unit.',
  },
  {
    id: 'card-simien-sprinter',
    name: 'Simien Sprinter',
    title: 'Highland Runner',
    rarity: 'common',
    avatarId: 'simien-wolf',
    power: 140,
    subjectTag: 'Physics',
    accent: '#FF9600',
    description: 'Calculates speed and distance while racing across the mountains.',
  },
  {
    id: 'card-ginger-spark',
    name: 'Ginger Spark',
    title: 'Quick Flashcard Cat',
    rarity: 'common',
    avatarId: 'ginger-cat',
    power: 135,
    subjectTag: 'Chemistry',
    accent: '#F97316',
    description: 'Never misses an element symbol during rapid-fire review.',
  },
  {
    id: 'card-bamboo-notes',
    name: 'Bamboo Panda',
    title: 'Tidy Notes Keeper',
    rarity: 'common',
    avatarId: 'bamboo-panda',
    power: 130,
    subjectTag: 'Biology',
    accent: '#1CB0F6',
    description: 'Turns thick textbook chapters into three neat bullet points.',
  },
  {
    id: 'card-honey-helper',
    name: 'Honey Bear',
    title: 'Calm Exam Buddy',
    rarity: 'common',
    avatarId: 'honey-bear',
    power: 125,
    subjectTag: 'Economics',
    accent: '#92400E',
    description: 'Brings steady patience to every graph and table problem.',
  },
  {
    id: 'card-swift-bunny',
    name: 'Swift Bunny',
    title: 'Bonus Timer Ace',
    rarity: 'common',
    avatarId: 'swift-bunny',
    power: 150,
    subjectTag: 'Mathematics',
    accent: '#EC4899',
    description: 'Finishes practice quizzes with minutes to double-check work.',
  },
  {
    id: 'card-leap-frog',
    name: 'Leap Frog',
    title: 'Lab Formula Jumper',
    rarity: 'common',
    avatarId: 'leap-frog',
    power: 145,
    subjectTag: 'Chemistry',
    accent: '#22C55E',
    description: 'Balances equations in a single confident leap.',
  },
  {
    id: 'card-calm-koala',
    name: 'Calm Koala',
    title: 'Focus Playlist Pal',
    rarity: 'common',
    avatarId: 'calm-koala',
    power: 130,
    subjectTag: 'Study Habits',
    accent: '#7B5CFF',
    description: 'Protects deep focus sessions with chill study beats.',
  },
  {
    id: 'card-sunny-chick',
    name: 'Sunny Chick',
    title: 'Morning Streak Bird',
    rarity: 'common',
    avatarId: 'sunny-duck',
    power: 115,
    subjectTag: 'Daily Goal',
    accent: '#EAB308',
    description: 'Completes the first bite-sized lesson right after sunrise.',
  },
  {
    id: 'card-loyal-pup',
    name: 'Loyal Pup',
    title: 'Homework Partner',
    rarity: 'common',
    avatarId: 'loyal-dog',
    power: 140,
    subjectTag: 'Teamwork',
    accent: '#FF4B4B',
    description: 'Cheers on every classmate who hits a new streak milestone.',
  },

  // ---- RARE (5) ----
  {
    id: 'card-lab-wolf',
    name: 'Dr. Nimo Wolf',
    title: 'Chemistry Specialist',
    rarity: 'rare',
    avatarId: 'lab-scientist',
    power: 280,
    subjectTag: 'Chemistry',
    accent: '#0D9488',
    description: 'Spots acid-base reactions and molar ratios at a glance.',
  },
  {
    id: 'card-coder-wolf',
    name: 'Byte Wolf',
    title: 'Logic Architect',
    rarity: 'rare',
    avatarId: 'code-wiz',
    power: 295,
    subjectTag: 'Mathematics',
    accent: '#1CB0F6',
    description: 'Solves systems of equations cleanly with zero wasted steps.',
  },
  {
    id: 'card-scholar-owl',
    name: 'Arch Owl',
    title: 'Midnight Sage',
    rarity: 'rare',
    avatarId: 'wise-owl',
    power: 275,
    subjectTag: 'Biology',
    accent: '#7B5CFF',
    description: 'Memorizes every cell organelle and enzyme role effortlessly.',
  },
  {
    id: 'card-grad-wolf',
    name: 'Matric Wolf',
    title: 'Exam Room Captain',
    rarity: 'rare',
    avatarId: 'grad-scholar',
    power: 310,
    subjectTag: 'Past Exams',
    accent: '#4F46E5',
    description: 'Trained on past papers and built for calm exam confidence.',
  },
  {
    id: 'card-arctic-wolf',
    name: 'Frost Wolf',
    title: 'Streak Guardian',
    rarity: 'rare',
    avatarId: 'polar-penguin',
    power: 290,
    subjectTag: 'Consistency',
    accent: '#0EA5E9',
    description: 'Shields your daily streak even during busy midterm weeks.',
  },

  // ---- MYTHIC (3) ----
  {
    id: 'card-royal-pip',
    name: 'King Nimo',
    title: 'Golden Scholar Alpha',
    rarity: 'mythic',
    avatarId: 'gold-crown',
    power: 520,
    subjectTag: 'Legend',
    accent: '#FFC800',
    description: 'A mythic legend awarded to students who conquer bonus chests.',
  },
  {
    id: 'card-astro-wolf',
    name: 'Nova Wolf',
    title: 'Orbital Physics Myth',
    rarity: 'mythic',
    avatarId: 'star-astro',
    power: 540,
    subjectTag: 'Physics',
    accent: '#38BDF8',
    description: 'Charts planetary orbits and quantum waves above the stars.',
  },
  {
    id: 'card-thunder-pup',
    name: 'Bolt Alpha',
    title: 'Unstoppable Streak',
    rarity: 'mythic',
    avatarId: 'spark-bolt',
    power: 500,
    subjectTag: 'Mastery',
    accent: '#58CC02',
    description: 'Crackles with pure XP energy whenever you ace a unit chest.',
  },
];

export function getCardById(id: string): MascotCard | undefined {
  return MASCOT_CARDS.find((c) => c.id === id);
}

export interface ChestQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const CHEST_QUESTIONS: ChestQuestion[] = [
  {
    prompt: 'What is the SI unit of force?',
    options: ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'],
    correctIndex: 1,
    explanation: 'Force is measured in newtons (N), where 1 N = 1 kg·m/s².',
  },
  {
    prompt: 'Which organelle is the powerhouse of a eukaryotic cell?',
    options: ['Ribosome', 'Golgi body', 'Mitochondrion', 'Lysosome'],
    correctIndex: 2,
    explanation: 'Mitochondria carry out cellular respiration to produce ATP energy.',
  },
  {
    prompt: 'If 2x + 5 = 17, what is x?',
    options: ['4', '5', '6', '7'],
    correctIndex: 2,
    explanation: 'Subtract 5 to get 2x = 12, then divide by 2 to get x = 6.',
  },
  {
    prompt: 'What is the pH of a neutral aqueous solution at 25°C?',
    options: ['0', '5', '7', '14'],
    correctIndex: 2,
    explanation: 'Pure water at 25°C is neutral with a pH of 7.',
  },
  {
    prompt: 'In economics, when demand increases and supply stays constant, price usually:',
    options: ['Falls to zero', 'Rises', 'Stays unchanged', 'Becomes negative'],
    correctIndex: 1,
    explanation: 'Higher demand chasing the same supply pushes the equilibrium price up.',
  },
  {
    prompt: 'What is the derivative of f(x) = x³?',
    options: ['3x', '3x²', 'x²', '6x'],
    correctIndex: 1,
    explanation: 'By the power rule, d/dx(xⁿ) = n·xⁿ⁻¹, so d/dx(x³) = 3x².',
  },
  {
    prompt: 'Which gas makes up roughly 78% of Earth’s atmosphere?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
    correctIndex: 2,
    explanation: 'Nitrogen (N₂) is the most abundant gas in our atmosphere at ~78%.',
  },
  {
    prompt: 'What is the speed of light in vacuum (approx.)?',
    options: ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '1.5 × 10⁸ m/s'],
    correctIndex: 1,
    explanation: 'Light travels at about 3.0 × 10⁸ m/s in a vacuum.',
  },
];

export function pickRandomChestCard(
  ownedIds: string[],
): {card: MascotCard; isNew: boolean} {
  // Weighted rarity roll: 55% Common, 32% Rare, 13% Mythic
  const roll = Math.random();
  let targetRarity: CardRarity = 'common';
  if (roll > 0.87) targetRarity = 'mythic';
  else if (roll > 0.55) targetRarity = 'rare';

  const pool = MASCOT_CARDS.filter((c) => c.rarity === targetRarity);
  const unownedPool = pool.filter((c) => !ownedIds.includes(c.id));
  const finalPool =
    unownedPool.length > 0
      ? unownedPool
      : MASCOT_CARDS.filter((c) => !ownedIds.includes(c.id)).length > 0
        ? MASCOT_CARDS.filter((c) => !ownedIds.includes(c.id))
        : pool;

  const chosen = finalPool[Math.floor(Math.random() * finalPool.length)] ?? MASCOT_CARDS[0];
  return {card: chosen, isNew: !ownedIds.includes(chosen.id)};
}

export function pickChestQuestion(seedIndex: number): ChestQuestion {
  return CHEST_QUESTIONS[seedIndex % CHEST_QUESTIONS.length];
}
