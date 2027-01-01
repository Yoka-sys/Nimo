import {FeedComment, GroupNote} from '../lib/communitySync';
import {ChatMessage, PublicProfile, StudyGroup} from '../lib/socialSync';
import {FeedPost, GradeLevel} from '../types';

export interface SeededPeerNote {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorIsPlus: boolean;
  grade: GradeLevel;
  subject: string;
  folderTitle: string;
  fileTitle: string;
  summary: string;
  formula?: string;
  trick?: string;
  updatedLabel: string;
}

interface RawSeedPeer {
  id: string;
  name: string;
  username: string;
  school: string;
  grade: GradeLevel;
  avatarId: string;
  baseXp: number;
  dailyRate: number;
  streak: number;
  lessons: number;
  followers: number;
  following: number;
  isPlus: boolean;
  streakFrozen?: boolean;
}

const RAW_PEERS: RawSeedPeer[] = [
  {id: 'peer-s01', name: 'Bethlehem Desta', username: 'betty_desta', school: 'Menelik II Secondary · Addis Ababa', grade: 12, avatarId: 'crown', baseXp: 820, dailyRate: 18, streak: 21, lessons: 42, followers: 64, following: 28, isPlus: true},
  {id: 'peer-s02', name: 'Samuel Kebede', username: 'sammy_bdu', school: 'Bahir Dar Academy · Bahir Dar', grade: 11, avatarId: 'fox', baseXp: 760, dailyRate: 16, streak: 16, lessons: 38, followers: 49, following: 31, isPlus: true},
  {id: 'peer-s03', name: 'Meron Tadesse', username: 'meron_studies', school: 'St. Joseph School · Addis Ababa', grade: 12, avatarId: 'owl', baseXp: 710, dailyRate: 14, streak: 14, lessons: 35, followers: 53, following: 22, isPlus: true},
  {id: 'peer-s04', name: 'Dawit Bekele', username: 'dawit_phy', school: 'Bahir Dar Prep · Bahir Dar', grade: 9, avatarId: 'rocket', baseXp: 645, dailyRate: 15, streak: 12, lessons: 31, followers: 37, following: 29, isPlus: true},
  {id: 'peer-s05', name: 'Hana Girma', username: 'hana_notes', school: 'Hawassa Tabor · Hawassa', grade: 10, avatarId: 'spark', baseXp: 610, dailyRate: 13, streak: 11, lessons: 29, followers: 44, following: 25, isPlus: true},
  {id: 'peer-s06', name: 'Yonas Alemu', username: 'yonas_econ', school: 'Adama Science High · Adama', grade: 11, avatarId: 'lion', baseXp: 575, dailyRate: 12, streak: 10, lessons: 27, followers: 28, following: 19, isPlus: false},
  {id: 'peer-s07', name: 'Kalkidan Mulu', username: 'kalkidan_bio', school: 'Mekelle Model School · Mekelle', grade: 10, avatarId: 'leaf', baseXp: 550, dailyRate: 14, streak: 13, lessons: 26, followers: 39, following: 21, isPlus: true},
  {id: 'peer-s08', name: 'Natnael Fikru', username: 'natnael_chem', school: 'Hawassa SOS · Hawassa', grade: 9, avatarId: 'atom', baseXp: 520, dailyRate: 11, streak: 9, lessons: 24, followers: 22, following: 18, isPlus: false},
  {id: 'peer-s09', name: 'Rahel Solomon', username: 'rahel_dd', school: 'Dire Dawa Comp. · Dire Dawa', grade: 12, avatarId: 'star', baseXp: 495, dailyRate: 12, streak: 8, lessons: 23, followers: 31, following: 27, isPlus: true},
  {id: 'peer-s10', name: 'Eyob Tesfaye', username: 'eyob_math', school: 'Adama High · Adama', grade: 9, avatarId: 'bolt', baseXp: 470, dailyRate: 10, streak: 7, lessons: 21, followers: 19, following: 16, isPlus: false},
  {id: 'peer-s11', name: 'Tigist Haile', username: 'tigist_eng', school: 'Gibson Youth · Addis Ababa', grade: 11, avatarId: 'owl', baseXp: 455, dailyRate: 13, streak: 9, lessons: 22, followers: 34, following: 24, isPlus: true},
  {id: 'peer-s12', name: 'Biniyam Worku', username: 'biniyam_g9', school: 'Jimma Model · Jimma', grade: 9, avatarId: 'fox', baseXp: 430, dailyRate: 9, streak: 6, lessons: 19, followers: 15, following: 14, isPlus: false},
  {id: 'peer-s13', name: 'Selamawit Abebe', username: 'selam_prep', school: 'Gondar Fasiledes · Gondar', grade: 12, avatarId: 'crown', baseXp: 415, dailyRate: 15, streak: 11, lessons: 20, followers: 41, following: 30, isPlus: true},
  {id: 'peer-s14', name: 'Kaleb Tsegaye', username: 'kaleb_phy10', school: 'Bishoftu Secondary · Bishoftu', grade: 10, avatarId: 'rocket', baseXp: 398, dailyRate: 8, streak: 5, lessons: 18, followers: 17, following: 21, isPlus: false},
  {id: 'peer-s15', name: 'Mekdes Assefa', username: 'mekdes_chem', school: 'Dessie Hotie · Dessie', grade: 11, avatarId: 'atom', baseXp: 382, dailyRate: 11, streak: 8, lessons: 18, followers: 26, following: 19, isPlus: true},
  {id: 'peer-s16', name: 'Abenezer Bekele', username: 'abenezer_et', school: 'Arba Minch High · Arba Minch', grade: 9, avatarId: 'lion', baseXp: 365, dailyRate: 10, streak: 6, lessons: 17, followers: 14, following: 15, isPlus: false},
  {id: 'peer-s17', name: 'Fikirte Negash', username: 'fikirte_bio', school: 'Nazareth School · Addis Ababa', grade: 10, avatarId: 'leaf', baseXp: 350, dailyRate: 12, streak: 7, lessons: 16, followers: 29, following: 23, isPlus: true},
  {id: 'peer-s18', name: 'Bereket Tesfaye', username: 'bereket_g12', school: 'Lycée Guebre-Mariam · Addis', grade: 12, avatarId: 'bolt', baseXp: 340, dailyRate: 9, streak: 5, lessons: 16, followers: 21, following: 17, isPlus: false},
  {id: 'peer-s19', name: 'Tsion Yohannes', username: 'tsion_writes', school: 'Harar Aboker · Harar', grade: 9, avatarId: 'star', baseXp: 325, dailyRate: 11, streak: 6, lessons: 15, followers: 18, following: 12, isPlus: false, streakFrozen: true},
  {id: 'peer-s20', name: 'Henok Demissie', username: 'henok_calc', school: 'Sandford Int. · Addis Ababa', grade: 12, avatarId: 'spark', baseXp: 312, dailyRate: 14, streak: 8, lessons: 15, followers: 24, following: 16, isPlus: true},
  {id: 'peer-s21', name: 'Mahlet Kebede', username: 'mahlet_bio9', school: 'Shashamane High · Shashamane', grade: 9, avatarId: 'owl', baseXp: 298, dailyRate: 8, streak: 5, lessons: 14, followers: 13, following: 14, isPlus: false},
  {id: 'peer-s22', name: 'Robel Getachew', username: 'robel_forces', school: 'Debre Berhan · Amhara', grade: 10, avatarId: 'fox', baseXp: 286, dailyRate: 9, streak: 4, lessons: 13, followers: 11, following: 18, isPlus: false},
  {id: 'peer-s23', name: 'Eyerusalem Tesfaye', username: 'eyerus_plus', school: 'Bole Community · Addis Ababa', grade: 11, avatarId: 'crown', baseXp: 274, dailyRate: 13, streak: 7, lessons: 13, followers: 27, following: 20, isPlus: true},
  {id: 'peer-s24', name: 'Nahom Sisay', username: 'nahom_sets', school: 'Dilla Secondary · Dilla', grade: 9, avatarId: 'rocket', baseXp: 262, dailyRate: 7, streak: 4, lessons: 12, followers: 9, following: 13, isPlus: false},
  {id: 'peer-s25', name: 'Lidia Mengistu', username: 'lidia_chem10', school: 'Nekemte Comp. · Nekemte', grade: 10, avatarId: 'atom', baseXp: 251, dailyRate: 10, streak: 5, lessons: 12, followers: 16, following: 15, isPlus: false},
  {id: 'peer-s26', name: 'Tewodros Ayele', username: 'teddy_history', school: 'Wolaita Sodo · Sodo', grade: 11, avatarId: 'lion', baseXp: 240, dailyRate: 8, streak: 4, lessons: 11, followers: 12, following: 11, isPlus: false},
  {id: 'peer-s27', name: 'Ruth Hailu', username: 'ruth_english', school: 'Yekatit 12 · Addis Ababa', grade: 9, avatarId: 'star', baseXp: 230, dailyRate: 11, streak: 6, lessons: 11, followers: 20, following: 19, isPlus: true},
  {id: 'peer-s28', name: 'Mikiyas Lemma', username: 'miki_vectors', school: 'Hosaena Prep · Hosaena', grade: 10, avatarId: 'bolt', baseXp: 219, dailyRate: 7, streak: 3, lessons: 10, followers: 8, following: 12, isPlus: false},
  {id: 'peer-s29', name: 'Rediet Tadesse', username: 'rediet_study', school: 'Ambo Secondary · Ambo', grade: 12, avatarId: 'leaf', baseXp: 208, dailyRate: 12, streak: 5, lessons: 10, followers: 15, following: 13, isPlus: true},
  {id: 'peer-s30', name: 'Kirubel Hailu', username: 'kirubel_phy', school: 'Debre Markos · Gojjam', grade: 9, avatarId: 'fox', baseXp: 198, dailyRate: 8, streak: 4, lessons: 9, followers: 10, following: 9, isPlus: false},
  {id: 'peer-s31', name: 'Saron Belay', username: 'saron_geo', school: 'Axum Secondary · Axum', grade: 11, avatarId: 'owl', baseXp: 189, dailyRate: 9, streak: 3, lessons: 9, followers: 11, following: 14, isPlus: false},
  {id: 'peer-s32', name: 'Elias Mohammed', username: 'elias_math10', school: 'Jijiga Senior · Jijiga', grade: 10, avatarId: 'spark', baseXp: 180, dailyRate: 10, streak: 4, lessons: 9, followers: 13, following: 10, isPlus: false},
  {id: 'peer-s33', name: 'Betelhem Teshome', username: 'betel_notes', school: 'Kombolcha High · Kombolcha', grade: 9, avatarId: 'star', baseXp: 171, dailyRate: 7, streak: 3, lessons: 8, followers: 7, following: 11, isPlus: false},
  {id: 'peer-s34', name: 'Solomon Kassa', username: 'solomon_e12', school: 'Semera Secondary · Afar', grade: 12, avatarId: 'lion', baseXp: 162, dailyRate: 11, streak: 4, lessons: 8, followers: 14, following: 12, isPlus: true},
  {id: 'peer-s35', name: 'Bezawit Kassahun', username: 'beza_bio11', school: 'Woldia High · Woldia', grade: 11, avatarId: 'leaf', baseXp: 154, dailyRate: 8, streak: 3, lessons: 7, followers: 9, following: 8, isPlus: false},
  {id: 'peer-s36', name: 'Amanuel Eshetu', username: 'aman_waves', school: 'Assela Comp. · Assela', grade: 9, avatarId: 'rocket', baseXp: 146, dailyRate: 6, streak: 2, lessons: 7, followers: 6, following: 9, isPlus: false},
  {id: 'peer-s37', name: 'Hiwot Berhanu', username: 'hiwot_chem', school: 'Sebeta Secondary · Sebeta', grade: 10, avatarId: 'atom', baseXp: 139, dailyRate: 9, streak: 3, lessons: 7, followers: 10, following: 13, isPlus: false},
  {id: 'peer-s38', name: 'Dagmawi Negatu', username: 'dagi_civic', school: 'Ziway Batu · Batu', grade: 9, avatarId: 'bolt', baseXp: 132, dailyRate: 7, streak: 2, lessons: 6, followers: 5, following: 7, isPlus: false},
  {id: 'peer-s39', name: 'Meseret Ayele', username: 'mesi_reads', school: 'Gambella High · Gambella', grade: 11, avatarId: 'owl', baseXp: 125, dailyRate: 8, streak: 3, lessons: 6, followers: 8, following: 10, isPlus: false},
  {id: 'peer-s40', name: 'Fitsum Bekele', username: 'fitsum_lab', school: 'Sululta High · Oromia', grade: 10, avatarId: 'fox', baseXp: 118, dailyRate: 6, streak: 2, lessons: 6, followers: 7, following: 8, isPlus: false},
  {id: 'peer-s41', name: 'Emebet Girma', username: 'emebet_eng9', school: 'Butajira High · Butajira', grade: 9, avatarId: 'star', baseXp: 112, dailyRate: 9, streak: 3, lessons: 5, followers: 9, following: 11, isPlus: false},
  {id: 'peer-s42', name: 'Yared Tadesse', username: 'yared_phy12', school: 'Entoto Amba · Addis Ababa', grade: 12, avatarId: 'spark', baseXp: 106, dailyRate: 10, streak: 3, lessons: 5, followers: 11, following: 9, isPlus: true},
  {id: 'peer-s43', name: 'Feven Alemu', username: 'feven_algebra', school: 'Mizan Teferi · Bench Sheko', grade: 9, avatarId: 'leaf', baseXp: 100, dailyRate: 6, streak: 2, lessons: 5, followers: 6, following: 8, isPlus: false},
  {id: 'peer-s44', name: 'Girma Desta', username: 'girma_econ11', school: 'Bonga High · Kaffa', grade: 11, avatarId: 'lion', baseXp: 95, dailyRate: 7, streak: 2, lessons: 4, followers: 5, following: 7, isPlus: false},
  {id: 'peer-s45', name: 'Helina Solomon', username: 'helina_therm', school: 'Kotebe Medhanialem · Addis', grade: 9, avatarId: 'atom', baseXp: 89, dailyRate: 8, streak: 2, lessons: 4, followers: 8, following: 6, isPlus: false},
  {id: 'peer-s46', name: 'Kidus Tamiru', username: 'kidus_trig', school: 'Wolkite High · Gurage', grade: 10, avatarId: 'bolt', baseXp: 84, dailyRate: 6, streak: 2, lessons: 4, followers: 4, following: 6, isPlus: false},
  {id: 'peer-s47', name: 'Netsanet Mekonnen', username: 'netsanet_g12', school: 'Shire Endasilassie · Tigray', grade: 12, avatarId: 'crown', baseXp: 78, dailyRate: 9, streak: 2, lessons: 4, followers: 10, following: 9, isPlus: false},
  {id: 'peer-s48', name: 'Tadesse Hailu', username: 'tadesse_chem', school: 'Assosa Secondary · Assosa', grade: 10, avatarId: 'rocket', baseXp: 72, dailyRate: 6, streak: 1, lessons: 3, followers: 5, following: 5, isPlus: false},
  {id: 'peer-s49', name: 'Wubet Asfaw', username: 'wubet_notes', school: 'Lalibela High · Lasta', grade: 9, avatarId: 'owl', baseXp: 66, dailyRate: 7, streak: 2, lessons: 3, followers: 6, following: 7, isPlus: false},
  {id: 'peer-s50', name: 'Zelalem Mengesha', username: 'zelalem_prep', school: 'Robe Didea · Bale', grade: 11, avatarId: 'fox', baseXp: 60, dailyRate: 6, streak: 1, lessons: 3, followers: 4, following: 6, isPlus: false},
];

/**
 * Deterministic daily progress increment so community classmates advance gently
 * (+6 to +18 XP/day across a bounded 14-day cycle) without inflating beyond real learners.
 */
function getDailyDayOffset(): number {
  const epochDays = Math.floor(Date.now() / 86400000);
  // Cycle smoothly 0..13 starting from 2026-12-30 baseline so daily XP rises slightly each day
  return ((epochDays % 14) + 14) % 14;
}

export function getSimulatedDailyXp(peer: RawSeedPeer): number {
  const dayOffset = getDailyDayOffset();
  return peer.baseXp + dayOffset * peer.dailyRate;
}

export const DEMO_CLASSMATES: PublicProfile[] = RAW_PEERS.map((p) => {
  const dayOffset = getDailyDayOffset();
  return {
    uid: p.id,
    name: p.name,
    username: p.username,
    school: p.school,
    avatarId: p.avatarId,
    grade: p.grade,
    xp: p.baseXp + dayOffset * p.dailyRate,
    streak: p.streak + (dayOffset > 0 ? Math.min(3, Math.floor(dayOffset / 4)) : 0),
    completedLessonsCount: p.lessons + Math.floor((dayOffset * p.dailyRate) / 25),
    followerCount: p.followers,
    followingCount: p.following,
    streakFrozen: Boolean(p.streakFrozen),
    isPlus: p.isPlus,
  };
});

export const DEMO_PEER_MAP = new Map<string, PublicProfile>(
  DEMO_CLASSMATES.map((p) => [p.uid, p]),
);

export type SeededFeedPost = FeedPost & {
  authorId: string;
  avatarId: string;
  authorIsPlus?: boolean;
  isLive?: false;
};

export const DEMO_FEED_POSTS: SeededFeedPost[] = [
  {
    id: 'demo-post-1',
    authorId: 'peer-s01',
    author: 'Bethlehem Desta',
    handle: '@betty_desta',
    school: 'Menelik II Secondary · Addis Ababa',
    grade: 12,
    avatarId: 'crown',
    avatarColor: '#7B5CFF',
    avatarInitials: 'BD',
    authorIsPlus: true,
    timeAgo: '35m ago',
    category: 'milestone',
    subjectTag: 'Nimo Experience',
    title: 'Nimo turned past papers into actual fun!',
    content:
      'I used to dread sitting down with giant PDFs. Now I open Exam Room on my phone for 15 minutes before dinner, check the Mistake Lab, and my Physics mock went from 62% to 88%. The blue fox cheering after a tough unit honestly keeps me going!',
    cheers: 89,
  },
  {
    id: 'demo-post-2',
    authorId: 'peer-s04',
    author: 'Dawit Bekele',
    handle: '@dawit_phy',
    school: 'Bahir Dar Prep · Bahir Dar',
    grade: 9,
    avatarId: 'rocket',
    avatarColor: '#58CC02',
    avatarInitials: 'DB',
    authorIsPlus: true,
    timeAgo: '1h ago',
    category: 'tip',
    subjectTag: 'Grade 9 Physics',
    title: 'Unit 3 Motion Graphs — Never mix up x-t and v-t again',
    content:
      'Quick note from the new Grade 9 Physics roadmap: a flat line on a distance-time graph means STOP (v = 0), but a flat line on a velocity-time graph means CONSTANT speed (a = 0). Always read the Y-axis first!',
    cheers: 67,
  },
  {
    id: 'demo-post-3',
    authorId: 'peer-s05',
    author: 'Hana Girma',
    handle: '@hana_notes',
    school: 'Hawassa Tabor · Hawassa',
    grade: 10,
    avatarId: 'spark',
    avatarColor: '#FF9600',
    avatarInitials: 'HG',
    authorIsPlus: true,
    timeAgo: '2h ago',
    category: 'flashcard',
    subjectTag: 'Simple Machines · G9',
    title: 'Lever Classes Trick ("F-L-E 1-2-3")',
    content:
      'In a 2nd-class lever like a wheelbarrow, which part sits right in the middle between the other two?',
    flashcardBack:
      'The LOAD sits in the middle! Remember F-L-E (1-2-3): Fulcrum middle = Class 1, Load middle = Class 2, Effort middle = Class 3.',
    cheers: 54,
  },
  {
    id: 'demo-post-4',
    authorId: 'peer-s11',
    author: 'Tigist Haile',
    handle: '@tigist_eng',
    school: 'Gibson Youth · Addis Ababa',
    grade: 11,
    avatarId: 'owl',
    avatarColor: '#1CB0F6',
    avatarInitials: 'TH',
    authorIsPlus: true,
    timeAgo: '3h ago',
    category: 'tip',
    subjectTag: 'English · G9–G12',
    title: 'Full English units + clean textbook Notes = lifesaver',
    content:
      'Loving how all 8 English units and the high-yield Notes folders sit neatly organized by unit. Being able to open just the key grammar rules and examples right before class quiz saves me so much time!',
    cheers: 73,
  },
  {
    id: 'demo-post-5',
    authorId: 'peer-s07',
    author: 'Kalkidan Mulu',
    handle: '@kalkidan_bio',
    school: 'Mekelle Model School · Mekelle',
    grade: 10,
    avatarId: 'leaf',
    avatarColor: '#0D9488',
    avatarInitials: 'KM',
    authorIsPlus: true,
    timeAgo: '5h ago',
    category: 'milestone',
    subjectTag: 'Study Streak',
    title: 'Ice Streak Freeze saved my 13-day streak during power outage!',
    content:
      'Yesterday our neighborhood lost power until midnight and I panicked about losing my streak—but my Ice Freeze kicked in automatically and Nimo turned frosty blue. Caught up this morning!',
    cheers: 81,
  },
  {
    id: 'demo-post-6',
    authorId: 'peer-s13',
    author: 'Selamawit Abebe',
    handle: '@selam_prep',
    school: 'Gondar Fasiledes · Gondar',
    grade: 12,
    avatarId: 'crown',
    avatarColor: '#7B5CFF',
    avatarInitials: 'SA',
    authorIsPlus: true,
    timeAgo: '7h ago',
    category: 'flashcard',
    subjectTag: 'Grade 9 Physics · Unit 6',
    title: 'Pendulum Period Trap Question',
    content:
      'You double the mass of a brass pendulum bob from 200 g to 400 g while keeping string length L unchanged. How does its period T change?',
    flashcardBack:
      'It stays EXACTLY the same! T = 2π√(L/g) depends only on string length L and gravity g—never on bob mass.',
    cheers: 48,
  },
  {
    id: 'demo-post-7',
    authorId: 'peer-s19',
    author: 'Tsion Yohannes',
    handle: '@tsion_writes',
    school: 'Harar Aboker · Harar',
    grade: 9,
    avatarId: 'star',
    avatarColor: '#FF9600',
    avatarInitials: 'TY',
    authorIsPlus: false,
    timeAgo: '9h ago',
    category: 'tip',
    subjectTag: 'Grade 9 Math',
    title: 'Why Nimo beats static PDF reading',
    content:
      'Reading a 200-page textbook alone always made me sleepy after 10 minutes. With Nimo, each topic breaks down into one clean concept, an example, and 2 instant questions—you actually remember what you read.',
    cheers: 62,
  },
  {
    id: 'demo-post-8',
    authorId: 'peer-s23',
    author: 'Eyerusalem Tesfaye',
    handle: '@eyerus_plus',
    school: 'Bole Community · Addis Ababa',
    grade: 11,
    avatarId: 'crown',
    avatarColor: '#7B5CFF',
    avatarInitials: 'ET',
    authorIsPlus: true,
    timeAgo: 'Yesterday',
    category: 'milestone',
    subjectTag: 'Nimo Plus',
    title: 'Upgraded to Nimo Plus with Telebirr for finals month',
    content:
      'Unlimited hearts + full unit Note files + timed Exam Room unlocked in minutes! Already finished 4 full Unit checklists this week.',
    cheers: 55,
  },
  {
    id: 'demo-post-9',
    authorId: 'peer-s27',
    author: 'Ruth Hailu',
    handle: '@ruth_english',
    school: 'Yekatit 12 · Addis Ababa',
    grade: 9,
    avatarId: 'star',
    avatarColor: '#1CB0F6',
    avatarInitials: 'RH',
    authorIsPlus: true,
    timeAgo: 'Yesterday',
    category: 'tip',
    subjectTag: 'Temperature · Unit 7',
    title: 'Celsius vs. Kelvin ΔT shortcut',
    content:
      'When a physics problem asks for CHANGE in temperature (ΔT), you do NOT add 273.15! Raising gold from 27 °C to 49 °C is ΔT = 22 °C = 22 K.',
    cheers: 44,
  },
  {
    id: 'demo-post-10',
    authorId: 'peer-s15',
    author: 'Mekdes Assefa',
    handle: '@mekdes_chem',
    school: 'Dessie Hotie · Dessie',
    grade: 11,
    avatarId: 'atom',
    avatarColor: '#0D9488',
    avatarInitials: 'MA',
    authorIsPlus: true,
    timeAgo: '2d ago',
    category: 'tip',
    subjectTag: 'Community Study',
    title: 'Shoutout to the Grade 9 Physics & Math study circle!',
    content:
      'Joined the public study group in Community → Groups yesterday and picked up 3 formula sheets right away. Best Ethiopian student app by far.',
    cheers: 59,
  },
];

export const DEMO_COMMENTS_BY_POST: Record<string, FeedComment[]> = {
  'demo-post-1': [
    {
      commentId: 'dc-1a',
      postId: 'demo-post-1',
      authorId: 'peer-s02',
      authorName: 'Samuel Kebede',
      authorUsername: 'sammy_bdu',
      authorAvatarId: 'fox',
      text: '100% agree! The Mistake Review Lab shows the exact questions I kept missing so I stopped repeating silly errors.',
    },
    {
      commentId: 'dc-1b',
      postId: 'demo-post-1',
      authorId: 'peer-s09',
      authorName: 'Rahel Solomon',
      authorUsername: 'rahel_dd',
      authorAvatarId: 'star',
      text: 'Congrats on 88%! Nimo makes Ethiopian curriculum prep feel like a game instead of a chore.',
    },
    {
      commentId: 'dc-1c',
      postId: 'demo-post-1',
      authorId: 'peer-s20',
      authorName: 'Henok Demissie',
      authorUsername: 'henok_calc',
      authorAvatarId: 'spark',
      text: 'Love the new Nimo fox animations too—gives so much energy before morning classes!',
    },
  ],
  'demo-post-2': [
    {
      commentId: 'dc-2a',
      postId: 'demo-post-2',
      authorId: 'peer-s10',
      authorName: 'Eyob Tesfaye',
      authorUsername: 'eyob_math',
      authorAvatarId: 'bolt',
      text: 'Wish I knew this before last semester’s midterm! Bookmarked this note immediately.',
    },
    {
      commentId: 'dc-2b',
      postId: 'demo-post-2',
      authorId: 'peer-s19',
      authorName: 'Tsion Yohannes',
      authorUsername: 'tsion_writes',
      authorAvatarId: 'star',
      text: 'Also remember area under v–t graph = displacement! Unit 3 in Nimo explained that super clearly.',
    },
  ],
  'demo-post-3': [
    {
      commentId: 'dc-3a',
      postId: 'demo-post-3',
      authorId: 'peer-s08',
      authorName: 'Natnael Fikru',
      authorUsername: 'natnael_chem',
      authorAvatarId: 'atom',
      text: 'F-L-E 1-2-3 is etched into my brain forever now. Thank you Hana!',
    },
    {
      commentId: 'dc-3b',
      postId: 'demo-post-3',
      authorId: 'peer-s14',
      authorName: 'Kaleb Tsegaye',
      authorUsername: 'kaleb_phy10',
      authorAvatarId: 'rocket',
      text: 'This literally showed up in our Grade 9 quiz today—got it in 2 seconds.',
    },
  ],
  'demo-post-4': [
    {
      commentId: 'dc-4a',
      postId: 'demo-post-4',
      authorId: 'peer-s27',
      authorName: 'Ruth Hailu',
      authorUsername: 'ruth_english',
      authorAvatarId: 'star',
      text: 'Yes!! Having public notes organized in folders by unit makes revision so clean and fast.',
    },
    {
      commentId: 'dc-4b',
      postId: 'demo-post-4',
      authorId: 'peer-s34',
      authorName: 'Solomon Kassa',
      authorUsername: 'solomon_e12',
      authorAvatarId: 'lion',
      text: 'English modals and conditionals used to confuse me until I read Unit 4 notes here.',
    },
  ],
  'demo-post-5': [
    {
      commentId: 'dc-5a',
      postId: 'demo-post-5',
      authorId: 'peer-s03',
      authorName: 'Meron Tadesse',
      authorUsername: 'meron_studies',
      authorAvatarId: 'owl',
      text: 'Ice Freeze icon on the home screen looks so cool too! Worth every gem in the shop.',
    },
    {
      commentId: 'dc-5b',
      postId: 'demo-post-5',
      authorId: 'peer-s17',
      authorName: 'Fikirte Negash',
      authorUsername: 'fikirte_bio',
      authorAvatarId: 'leaf',
      text: 'Always keep 1 Streak Freeze equipped—saved my 2-week run twice!',
    },
  ],
  'demo-post-6': [
    {
      commentId: 'dc-6a',
      postId: 'demo-post-6',
      authorId: 'peer-s30',
      authorName: 'Kirubel Hailu',
      authorUsername: 'kirubel_phy',
      authorAvatarId: 'fox',
      text: 'I fell for "doubles" the first time—glad Unit 6 drilled T = 2π√(L/g)!',
    },
  ],
  'demo-post-7': [
    {
      commentId: 'dc-7a',
      postId: 'demo-post-7',
      authorId: 'peer-s25',
      authorName: 'Lidia Mengistu',
      authorUsername: 'lidia_chem10',
      authorAvatarId: 'atom',
      text: 'Totally! Small XP daily adds up fast without burning out.',
    },
    {
      commentId: 'dc-7b',
      postId: 'demo-post-7',
      authorId: 'peer-s42',
      authorName: 'Yared Tadesse',
      authorUsername: 'yared_phy12',
      authorAvatarId: 'spark',
      text: 'Best Ethiopian study companion I have ever tried on mobile.',
    },
  ],
  'demo-post-8': [
    {
      commentId: 'dc-8a',
      postId: 'demo-post-8',
      authorId: 'peer-s01',
      authorName: 'Bethlehem Desta',
      authorUsername: 'betty_desta',
      authorAvatarId: 'crown',
      text: 'Welcome to the Plus club! Unlimited hearts makes Boss quizzes way less stressful.',
    },
  ],
  'demo-post-9': [
    {
      commentId: 'dc-9a',
      postId: 'demo-post-9',
      authorId: 'peer-s45',
      authorName: 'Helina Solomon',
      authorUsername: 'helina_therm',
      authorAvatarId: 'atom',
      text: 'Wait that saved me from adding 273.15 twice on thermal expansion problems!',
    },
  ],
  'demo-post-10': [
    {
      commentId: 'dc-10a',
      postId: 'demo-post-10',
      authorId: 'peer-s04',
      authorName: 'Dawit Bekele',
      authorUsername: 'dawit_phy',
      authorAvatarId: 'rocket',
      text: 'See you in the Physics pinned notes folder!',
    },
  ],
  'feed-1': [
    {
      commentId: 'dc-f1a',
      postId: 'feed-1',
      authorId: 'peer-s01',
      authorName: 'Bethlehem Desta',
      authorUsername: 'betty_desta',
      authorAvatarId: 'crown',
      text: 'Morning 10-minute sessions before school are undefeated! Keep shining Meron.',
    },
    {
      commentId: 'dc-f1b',
      postId: 'feed-1',
      authorId: 'peer-s11',
      authorName: 'Tigist Haile',
      authorUsername: 'tigist_eng',
      authorAvatarId: 'owl',
      text: 'Just hit Day 9 myself thanks to Nimo daily quests!',
    },
  ],
  'feed-2': [
    {
      commentId: 'dc-f2a',
      postId: 'feed-2',
      authorId: 'peer-s16',
      authorName: 'Abenezer Bekele',
      authorUsername: 'abenezer_et',
      authorAvatarId: 'lion',
      text: '10⁶ difference between mg and kg always trips people up—love this flashcard.',
    },
  ],
  'feed-3': [
    {
      commentId: 'dc-f3a',
      postId: 'feed-3',
      authorId: 'peer-s15',
      authorName: 'Mekdes Assefa',
      authorUsername: 'mekdes_chem',
      authorAvatarId: 'atom',
      text: 'Metals → Nonmetals → H → O is the golden rule of Grade 9 & 10 Chemistry!',
    },
  ],
};

export const DEMO_STUDY_GROUPS: StudyGroup[] = [
  {
    groupId: 'demo-grp-g9-phys',
    name: 'Grade 9 Physics & Math Champions',
    description:
      'Public circle sharing Unit 1–7 formulas, motion graph tricks, and worked textbook problems.',
    grade: 9,
    subject: 'Physics & Math',
    isPrivate: false,
    inviteCode: '',
    ownerId: 'peer-s04',
    memberIds: ['peer-s04', 'peer-s08', 'peer-s10', 'peer-s12', 'peer-s16', 'peer-s19', 'peer-s24', 'peer-s30', 'peer-s36', 'peer-s43', 'peer-s45', 'peer-s49'],
    memberCount: 28,
  },
  {
    groupId: 'demo-grp-g10-stem',
    name: 'Grade 10 Biology & Chemistry Hub',
    description:
      'Balanced equations, Mendelian genetics, and quick-revision public notes from all over Ethiopia.',
    grade: 10,
    subject: 'Biology & Chemistry',
    isPrivate: false,
    inviteCode: '',
    ownerId: 'peer-s05',
    memberIds: ['peer-s05', 'peer-s07', 'peer-s14', 'peer-s17', 'peer-s25', 'peer-s28', 'peer-s32', 'peer-s37', 'peer-s40', 'peer-s46', 'peer-s48'],
    memberCount: 24,
  },
  {
    groupId: 'demo-grp-g12-prep',
    name: 'Grade 12 Entrance Exam Prep Squad',
    description:
      'Daily timed Exam Room challenges, Mistake Lab breakdowns, and national exam countdown.',
    grade: 12,
    subject: 'All Subjects',
    isPrivate: false,
    inviteCode: '',
    ownerId: 'peer-s01',
    memberIds: ['peer-s01', 'peer-s03', 'peer-s09', 'peer-s13', 'peer-s18', 'peer-s20', 'peer-s29', 'peer-s34', 'peer-s42', 'peer-s47'],
    memberCount: 34,
  },
  {
    groupId: 'demo-grp-english-all',
    name: 'English Grammar & Essay Circle',
    description:
      'Grades 9–12 English tenses, conditionals, reported speech, and reading comprehension notes.',
    grade: 11,
    subject: 'English',
    isPrivate: false,
    inviteCode: '',
    ownerId: 'peer-s11',
    memberIds: ['peer-s11', 'peer-s27', 'peer-s39', 'peer-s41', 'peer-s02', 'peer-s06', 'peer-s23'],
    memberCount: 19,
  },
  {
    groupId: 'demo-grp-nimo-club',
    name: 'Nimo Daily Streak Club (Public)',
    description:
      'Open study accountability group! Share wins, keep daily XP steady, and help new scholars.',
    grade: 9,
    subject: 'All Subjects',
    isPrivate: false,
    inviteCode: '',
    ownerId: 'peer-s02',
    memberIds: ['peer-s02', 'peer-s01', 'peer-s04', 'peer-s05', 'peer-s07', 'peer-s11', 'peer-s15', 'peer-s23', 'peer-s27'],
    memberCount: 41,
  },
];

export const DEMO_GROUP_NOTES_BY_GROUP: Record<string, GroupNote[]> = {
  'demo-grp-g9-phys': [
    {
      noteId: 'dgn-p1',
      groupId: 'demo-grp-g9-phys',
      authorId: 'peer-s04',
      authorName: 'Dawit Bekele',
      authorUsername: 'dawit_phy',
      title: 'Unit 3 & 4 Formula Cheat Sheet',
      body: 'v = u + at  |  a = (v - u)/t  |  F = m·a  |  W = F∥·s  |  Ek = ½mv²  |  Ep = mgh  |  P = W/t. Always convert grams to kg and km/h ÷ 3.6 = m/s!',
    },
    {
      noteId: 'dgn-p2',
      groupId: 'demo-grp-g9-phys',
      authorId: 'peer-s10',
      authorName: 'Eyob Tesfaye',
      authorUsername: 'eyob_math',
      title: 'Pendulum & Thermometry Quick Facts',
      body: 'Pendulum period T = 2π√(L/g) ignores bob mass. Kelvin = °C + 273.15, and Δ°C = ΔK. Celsius and Fahrenheit meet at −40°!',
    },
  ],
  'demo-grp-g10-stem': [
    {
      noteId: 'dgn-s1',
      groupId: 'demo-grp-g10-stem',
      authorId: 'peer-s05',
      authorName: 'Hana Girma',
      authorUsername: 'hana_notes',
      title: 'Mole & Stoichiometry Trio',
      body: 'n = mass / molar mass = particles / (6.022×10²³). Balance metals first, non-metals next, H and O last!',
    },
    {
      noteId: 'dgn-s2',
      groupId: 'demo-grp-g10-stem',
      authorId: 'peer-s07',
      authorName: 'Kalkidan Mulu',
      authorUsername: 'kalkidan_bio',
      title: 'Ethiopian Endemic Species List',
      body: 'Walia ibex (Simien), Ethiopian wolf (Bale/Simien), Mountain nyala, Gelada baboon — frequent Unit 1 Bio exam favorites.',
    },
  ],
  'demo-grp-g12-prep': [
    {
      noteId: 'dgn-e1',
      groupId: 'demo-grp-g12-prep',
      authorId: 'peer-s01',
      authorName: 'Bethlehem Desta',
      authorUsername: 'betty_desta',
      title: '30-Day Entrance Exam Routine on Nimo',
      body: '1) Two roadmap lessons each morning (40 XP), 2) Review Mistakes Lab at lunch, 3) One timed Exam Room paper every evening.',
    },
  ],
  'demo-grp-english-all': [
    {
      noteId: 'dgn-en1',
      groupId: 'demo-grp-english-all',
      authorId: 'peer-s11',
      authorName: 'Tigist Haile',
      authorUsername: 'tigist_eng',
      title: 'Conditional Sentences 0–3 Formula',
      body: 'Type 0: If + V1, V1 (facts) | Type 1: If + V1, will + V1 | Type 2: If + V2, would + V1 | Type 3: If + had + V3, would have + V3.',
    },
  ],
  'demo-grp-nimo-club': [
    {
      noteId: 'dgn-nc1',
      groupId: 'demo-grp-nimo-club',
      authorId: 'peer-s02',
      authorName: 'Samuel Kebede',
      authorUsername: 'sammy_bdu',
      title: 'Why this app works so well for us',
      body: 'Short 4-minute lessons, textbook-verified summaries, and streak freezes mean you can keep learning even during busy school weeks!',
    },
  ],
};

export const DEMO_GROUP_MESSAGES_BY_GROUP: Record<string, ChatMessage[]> = {
  'demo-grp-g9-phys': [
    {
      messageId: 'dgm-p1',
      senderId: 'peer-s04',
      senderName: 'Dawit Bekele',
      senderUsername: 'dawit_phy',
      senderAvatarId: 'rocket',
      type: 'text',
      text: 'Just finished all 7 units of the new Grade 9 Physics textbook on Nimo! Unit 5 Simple Machines examples are super clear.',
      gameKind: '',
      gameGrade: 9,
      gameSubject: 'Physics',
      gameScore: 0,
    },
    {
      messageId: 'dgm-p2',
      senderId: 'peer-s19',
      senderName: 'Tsion Yohannes',
      senderUsername: 'tsion_writes',
      senderAvatarId: 'star',
      type: 'text',
      text: 'Same here! I pinned the acceleration vs. graphs note in our Notes tab so everyone can review it before Friday quiz.',
      gameKind: '',
      gameGrade: 9,
      gameSubject: 'Physics',
      gameScore: 0,
    },
  ],
  'demo-grp-g10-stem': [
    {
      messageId: 'dgm-s1',
      senderId: 'peer-s05',
      senderName: 'Hana Girma',
      senderUsername: 'hana_notes',
      senderAvatarId: 'spark',
      type: 'text',
      text: 'Anyone else loving the Chemistry animations in Nimo? Seeing the ionic electron jump made NaCl click right away.',
      gameKind: '',
      gameGrade: 10,
      gameSubject: 'Chemistry',
      gameScore: 0,
    },
  ],
  'demo-grp-g12-prep': [
    {
      messageId: 'dgm-e1',
      senderId: 'peer-s01',
      senderName: 'Bethlehem Desta',
      senderUsername: 'betty_desta',
      senderAvatarId: 'crown',
      type: 'text',
      text: 'Drop your Exam Room scores below! Let us push each other past 85% before national exams.',
      gameKind: '',
      gameGrade: 12,
      gameSubject: 'All Subjects',
      gameScore: 0,
    },
    {
      messageId: 'dgm-e2',
      senderId: 'peer-s20',
      senderName: 'Henok Demissie',
      senderUsername: 'henok_calc',
      senderAvatarId: 'spark',
      type: 'text',
      text: 'Scored 90% on Calculus & Vectors mock today! Nimo Plus unlimited hearts helped me drill weak spots.',
      gameKind: '',
      gameGrade: 12,
      gameSubject: 'Mathematics',
      gameScore: 0,
    },
  ],
  'demo-grp-english-all': [
    {
      messageId: 'dgm-en1',
      senderId: 'peer-s11',
      senderName: 'Tigist Haile',
      senderUsername: 'tigist_eng',
      senderAvatarId: 'owl',
      type: 'text',
      text: 'Check out the pinned Conditionals cheat note—we added examples straight from the curriculum!',
      gameKind: '',
      gameGrade: 11,
      gameSubject: 'English',
      gameScore: 0,
    },
  ],
  'demo-grp-nimo-club': [
    {
      messageId: 'dgm-nc1',
      senderId: 'peer-s02',
      senderName: 'Samuel Kebede',
      senderUsername: 'sammy_bdu',
      senderAvatarId: 'fox',
      type: 'text',
      text: 'Welcome new Ethiopian scholars! Earn even 20 XP today to keep your Nimo streak burning.',
      gameKind: '',
      gameGrade: 11,
      gameSubject: 'All Subjects',
      gameScore: 0,
    },
    {
      messageId: 'dgm-nc2',
      senderId: 'peer-s27',
      senderName: 'Ruth Hailu',
      senderUsername: 'ruth_english',
      senderAvatarId: 'star',
      type: 'text',
      text: 'Honest review: Nimo is hands-down the cleanest study app we have used at school. Everything from Physics to English is in one place!',
      gameKind: '',
      gameGrade: 9,
      gameSubject: 'All Subjects',
      gameScore: 0,
    },
  ],
};

export const DEMO_PUBLIC_NOTES: SeededPeerNote[] = [
  {
    id: 'peer-note-1',
    authorId: 'peer-s04',
    authorName: 'Dawit Bekele',
    authorHandle: '@dawit_phy',
    authorIsPlus: true,
    grade: 9,
    subject: 'Physics',
    folderTitle: 'Classmate Public Notes · Physics',
    fileTitle: 'Motion Graphs & Kinematics Summary.note',
    summary:
      'Position-time slope equals velocity; Velocity-time slope equals acceleration; Shaded area under v-t graph equals total displacement Δx.',
    formula: 'v_av = Δx / Δt  |  a = (v_f − v_i) / t  |  3.6 km/h = 1 m/s',
    trick: 'Flat x-t line = stopped (v=0). Flat v-t line = steady speed (a=0)!',
    updatedLabel: 'Today · Shared Publicly',
  },
  {
    id: 'peer-note-2',
    authorId: 'peer-s05',
    authorName: 'Hana Girma',
    authorHandle: '@hana_notes',
    authorIsPlus: true,
    grade: 10,
    subject: 'Chemistry',
    folderTitle: 'Classmate Public Notes · Chemistry',
    fileTitle: 'Balancing Equations Fast Order.note',
    summary:
      'Always adjust coefficients in front of formulas (never touch subscripts). Follow the 4-pass order to avoid endless loops.',
    formula: '1. Metals → 2. Non-metals (except H/O) → 3. Hydrogen → 4. Oxygen',
    trick: 'Write an even multiplier if Oxygen ends up odd on one side (e.g., O₂ vs H₂O).',
    updatedLabel: '2h ago · Shared Publicly',
  },
  {
    id: 'peer-note-3',
    authorId: 'peer-s11',
    authorName: 'Tigist Haile',
    authorHandle: '@tigist_eng',
    authorIsPlus: true,
    grade: 11,
    subject: 'English',
    folderTitle: 'Classmate Public Notes · English',
    fileTitle: 'All 4 Conditional Clauses Cheat Sheet.note',
    summary:
      'Zero = always true facts; First = real future possibility; Second = imaginary present; Third = unreal past regret.',
    formula: 'Type 2: If + Past Simple, would + V1  |  Type 3: If + had V3, would have V3',
    trick: 'Never put "will" or "would" inside the "If" clause in standard Ethiopian exams!',
    updatedLabel: 'Yesterday · Shared Publicly',
  },
  {
    id: 'peer-note-4',
    authorId: 'peer-s01',
    authorName: 'Bethlehem Desta',
    authorHandle: '@betty_desta',
    authorIsPlus: true,
    grade: 12,
    subject: 'Mathematics',
    folderTitle: 'Classmate Public Notes · Mathematics',
    fileTitle: 'Calculus Derivative & Integral Rules.note',
    summary:
      'Instantaneous slope f′(x) drops power by 1; definite integration raises power by 1 and finds signed area under the curve.',
    formula: 'd/dx (xⁿ) = n·xⁿ⁻¹   |   ∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C  (n ≠ −1)',
    trick: 'At local peaks or valleys, set f′(x) = 0 to find critical points quickly.',
    updatedLabel: 'Yesterday · Shared Publicly',
  },
  {
    id: 'peer-note-5',
    authorId: 'peer-s07',
    authorName: 'Kalkidan Mulu',
    authorHandle: '@kalkidan_bio',
    authorIsPlus: true,
    grade: 9,
    subject: 'Biology',
    folderTitle: 'Classmate Public Notes · Biology',
    fileTitle: 'Cell Organelles & Osmosis Quick Card.note',
    summary:
      'Plant cells have cell wall + chloroplasts + large central vacuole. Water always flows by osmosis from high water potential (hypotonic) to high solute (hypertonic).',
    formula: 'Total Magnification = Eyepiece (10×) × Objective Lens (4× / 10× / 40×)',
    trick: 'Salty solution shrinks (crenates/plasmolyzes) cells; pure water swells them.',
    updatedLabel: '2d ago · Shared Publicly',
  },
];
