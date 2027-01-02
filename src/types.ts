export type TabId = 'learn' | 'notes' | 'exam' | 'social' | 'quests' | 'plus' | 'profile';

export type GradeLevel = 9 | 10 | 11 | 12;

export type StudyPace = 'visual' | 'exam' | 'mastery';

export type ThemeMode = 'light' | 'dark';

export type AppIconMood = 'happy' | 'fire' | 'ice' | 'sad' | 'crown';

export type PipMood =
  | 'idle'
  | 'cheering'
  | 'thinking'
  | 'mini'
  | 'crown'
  | 'sad'
  | 'fire'
  | 'frozen';

export type StepType = 'concept' | 'mcq' | 'fill-blank' | 'match-pairs' | 'true-false';

export type AnimationTopicId =
  | 'projectile-motion'
  | 'circuit-ohms'
  | 'trig-wave'
  | 'calculus-graph'
  | 'atom-chemistry'
  | 'photosynthesis'
  | 'dna-helix'
  | 'cell-biology'
  | 'supply-demand'
  | 'water-cycle'
  | 'microscope-optics'
  | 'osmosis-tonicity'
  | 'density-displacement'
  | 'chemical-conservation'
  | 'periodic-trends'
  | 'ionic-transfer'
  | 'covalent-sharing'
  | 'metallic-electron-sea'
  | 'enzyme-lock-key'
  | 'xylem-phloem'
  | 'acid-base-ph'
  | 'plate-tectonics'
  | 'orographic-rainfall'
  | 'itcz-seasons'
  | 'population-pyramid'
  | 'compass-bearing'
  | 'map-scale'
  | 'wave-motion'
  | 'vector-addition'
  | 'states-of-matter';

export interface ConceptStep {
  id: string;
  type: 'concept';
  kicker: string;
  title: string;
  body: string;
  variant?: 'definition' | 'formula' | 'trick' | 'example';
  animationId?: AnimationTopicId;
  formula?: string;
  formulaLabel?: string;
  workedSteps?: string[];
  textbookPage?: string;
  callout?: string;
  tipFromPip: string;
}

export interface McqStep {
  id: string;
  type: 'mcq';
  prompt: string;
  hint?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FillBlankStep {
  id: string;
  type: 'fill-blank';
  promptBefore: string;
  promptAfter: string;
  wordBank: string[];
  correctAnswer: string;
  explanation: string;
}

export interface MatchPairItem {
  id: string;
  left: string;
  right: string;
}

export interface MatchPairsStep {
  id: string;
  type: 'match-pairs';
  prompt: string;
  pairs: MatchPairItem[];
  explanation: string;
}

export interface TrueFalseStep {
  id: string;
  type: 'true-false';
  statement: string;
  correctAnswer: boolean;
  explanation: string;
}

export type LessonStep =
  | ConceptStep
  | McqStep
  | FillBlankStep
  | MatchPairsStep
  | TrueFalseStep;

export interface Lesson {
  id: string;
  title: string;
  shortLabel: string;
  xp: number;
  durationMin: number;
  kind: 'lesson' | 'practice' | 'boss';
  steps: LessonStep[];
}

export interface UnitGuideNote {
  term: string;
  detail: string;
}

export interface CurriculumUnit {
  id: string;
  unitNumber: number;
  title: string;
  subtitle: string;
  color: 'green' | 'blue' | 'orange' | 'purple' | 'teal';
  guideSummary: string;
  guideNotes: UnitGuideNote[];
  lessons: Lesson[];
}

export interface Course {
  id: string;
  grade: GradeLevel;
  subject: string;
  shortTitle: string;
  code: string;
  accent: 'green' | 'blue' | 'orange' | 'purple' | 'teal';
  textbookRef: string;
  description: string;
  textbookVerified?: boolean;
  units: CurriculumUnit[];
}

export interface FeedPost {
  id: string;
  author: string;
  handle: string;
  school: string;
  grade: GradeLevel;
  avatarColor: string;
  avatarInitials: string;
  timeAgo: string;
  category: 'tip' | 'flashcard' | 'milestone' | 'news';
  subjectTag: string;
  title?: string;
  content: string;
  flashcardBack?: string;
  imageDataUrl?: string;
  cheers: number;
  isUserPost?: boolean;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  target: number;
  metric: 'xpToday' | 'lessonsToday' | 'cheersToday' | 'perfectLessons';
  rewardGems: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  school: string;
  avatarColor: string;
  initials: string;
  weeklyXp: number;
  streak: number;
  isCurrentUser?: boolean;
}

export interface PaymentRequest {
  requestId: string;
  userId: string;
  userName: string;
  username: string;
  userEmail: string;
  plan: 'monthly' | 'annual';
  amountEtb: 199 | 1499;
  method: 'telebirr' | 'cbe';
  senderName: string;
  senderAccount: string;
  referenceId: string;
  screenshotDataUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewNote: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserProfile {
  name: string;
  username: string;
  email: string;
  school: string;
  avatarId: string;
  avatarColor: string;
  dailyGoalMin: 5 | 10 | 15;
  pace: StudyPace;
  soundEnabled: boolean;
  theme: ThemeMode;
}

export type CardRarity = 'common' | 'rare' | 'mythic';

export interface MascotCard {
  id: string;
  name: string;
  title: string;
  rarity: CardRarity;
  avatarId: string;
  power: number;
  subjectTag: string;
  accent: string;
  description: string;
}

export interface ExamQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  textbookRef?: string;
}

export interface ExamSet {
  id: string;
  grade: GradeLevel;
  subject: string;
  year: string;
  title: string;
  durationMin: number;
  accent: 'green' | 'blue' | 'orange' | 'purple' | 'teal';
  sourceType?: 'entrance' | 'textbook' | 'mock' | 'past-exam';
  questions: ExamQuestion[];
}

export interface ExamAttempt {
  examId: string;
  title: string;
  score: number;
  total: number;
  percent: number;
  date: string;
}

export interface AppState {
  isAuthenticated: boolean;
  uid: string | null;
  activeCourseId: string;
  completedLessonIds: string[];
  xp: number;
  weeklyXp: number;
  xpToday: number;
  gems: number;
  hearts: number;
  maxHearts: number;
  streak: number;
  streakFreezes: number;
  streakFrozen?: boolean;
  lastStudyDate: string;
  lessonsToday: number;
  cheersToday: number;
  perfectLessons: number;
  isPlus: boolean;
  plusPlan: 'monthly' | 'annual' | null;
  plusExpiresAt: string;
  claimedQuestIds: string[];
  cheeredPostIds: string[];
  bookmarkedPostIds: string[];
  cheeredPeerIds: string[];
  openedChestIds: string[];
  collectedCardIds: string[];
  examHistory: ExamAttempt[];
  customFeedPosts: FeedPost[];
  weeklyActivity: {day: string; xp: number}[];
  mistakeLog: {lessonTitle: string; courseTitle: string; prompt: string; explanation: string}[];
  profile: UserProfile;
}
