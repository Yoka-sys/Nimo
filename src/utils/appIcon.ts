import type {AppIconMood} from '../types';

export interface MoodIconOption {
  id: AppIconMood;
  label: string;
  subtitle: string;
  src: string;
  themeColor: string;
  bgClass: string;
}

export const MOOD_ICONS: MoodIconOption[] = [
  {
    id: 'happy',
    label: 'Classic Nimo',
    subtitle: 'Ready to learn',
    src: '/icons/nimo-happy.png',
    themeColor: '#58CC02',
    bgClass: 'bg-[#58CC02]',
  },
  {
    id: 'fire',
    label: 'Streak Fire',
    subtitle: 'Unstoppable momentum',
    src: '/icons/nimo-fire.png',
    themeColor: '#FF9600',
    bgClass: 'bg-[#FF9600]',
  },
  {
    id: 'ice',
    label: 'Ice Freeze',
    subtitle: 'Streak protected',
    src: '/icons/nimo-ice.png',
    themeColor: '#1CB0F6',
    bgClass: 'bg-[#1CB0F6]',
  },
  {
    id: 'sad',
    label: 'Miss You',
    subtitle: 'Time to come back',
    src: '/icons/nimo-sad.png',
    themeColor: '#475569',
    bgClass: 'bg-[#475569]',
  },
  {
    id: 'crown',
    label: 'Champion',
    subtitle: 'Nimo Plus & top rank',
    src: '/icons/nimo-crown.png',
    themeColor: '#7B5CFF',
    bgClass: 'bg-[#7B5CFF]',
  },
];

export function resolveMoodIcon(
  preference: AppIconMood | 'auto',
  opts: {streak: number; streakFrozen?: boolean; isPlus?: boolean},
): MoodIconOption {
  let id: AppIconMood = 'happy';
  if (preference !== 'auto') {
    id = preference;
  } else if (opts.streakFrozen) {
    id = 'ice';
  } else if (opts.streak === 0) {
    id = 'sad';
  } else if (opts.isPlus) {
    id = 'crown';
  } else if (opts.streak >= 3) {
    id = 'fire';
  }
  return MOOD_ICONS.find((m) => m.id === id) ?? MOOD_ICONS[0];
}

export function applyAppIcon(mood: MoodIconOption): void {
  if (typeof document === 'undefined') return;

  let favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    document.head.appendChild(favicon);
  }
  favicon.type = 'image/png';
  favicon.href = mood.src;

  let apple = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]');
  if (!apple) {
    apple = document.createElement('link');
    apple.rel = 'apple-touch-icon';
    document.head.appendChild(apple);
  }
  apple.href = mood.src;

  const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (theme) {
    theme.content = mood.themeColor;
  }
}

export function loadIconPreference(uid: string | null): AppIconMood | 'auto' {
  try {
    const key = `nimo_icon_pref_${uid ?? 'guest'}`;
    const raw = window.localStorage.getItem(key);
    if (
      raw === 'auto' ||
      raw === 'happy' ||
      raw === 'fire' ||
      raw === 'ice' ||
      raw === 'sad' ||
      raw === 'crown'
    ) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'auto';
}

export function saveIconPreference(uid: string | null, pref: AppIconMood | 'auto'): void {
  try {
    window.localStorage.setItem(`nimo_icon_pref_${uid ?? 'guest'}`, pref);
  } catch {
    // ignore storage errors
  }
}
