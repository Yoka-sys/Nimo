export type NotificationChannel = 'dm' | 'groups' | 'feed' | 'updates';

export interface NotificationPreferences {
  dm: boolean;
  groups: boolean;
  feed: boolean;
  updates: boolean;
}

const DEFAULT_PREFS: NotificationPreferences = {
  dm: true,
  groups: true,
  feed: true,
  updates: true,
};

export async function requestMessageNotificationPermission(): Promise<NotificationPermission> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'denied';
  }
  try {
    return await Notification.requestPermission();
  } catch {
    return 'denied';
  }
}

export function getMessageNotificationPermission(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export function loadNotificationPrefs(uid: string | null): NotificationPreferences {
  try {
    const raw = window.localStorage.getItem(`nimo_notify_prefs_${uid ?? 'guest'}`);
    if (!raw) {
      const legacyDm = loadDmNotifyEnabled(uid);
      return {...DEFAULT_PREFS, dm: legacyDm};
    }
    const parsed = JSON.parse(raw) as Partial<NotificationPreferences>;
    return {
      dm: parsed.dm !== false,
      groups: parsed.groups !== false,
      feed: parsed.feed !== false,
      updates: parsed.updates !== false,
    };
  } catch {
    return {...DEFAULT_PREFS};
  }
}

export function saveNotificationPrefs(
  uid: string | null,
  patch: Partial<NotificationPreferences>,
): NotificationPreferences {
  const next = {...loadNotificationPrefs(uid), ...patch};
  try {
    window.localStorage.setItem(`nimo_notify_prefs_${uid ?? 'guest'}`, JSON.stringify(next));
    if (typeof patch.dm === 'boolean') {
      saveDmNotifyEnabled(uid, patch.dm);
    }
  } catch {
    // ignore storage errors
  }
  return next;
}

export function isNotifyPromptDismissed(uid: string | null): boolean {
  try {
    return window.localStorage.getItem(`nimo_notify_prompt_dismissed_${uid ?? 'guest'}`) === '1';
  } catch {
    return false;
  }
}

export function setNotifyPromptDismissed(uid: string | null, dismissed: boolean): void {
  try {
    if (dismissed) {
      window.localStorage.setItem(`nimo_notify_prompt_dismissed_${uid ?? 'guest'}`, '1');
    } else {
      window.localStorage.removeItem(`nimo_notify_prompt_dismissed_${uid ?? 'guest'}`);
    }
  } catch {
    // ignore storage errors
  }
}

export function loadDmNotifyEnabled(uid: string | null): boolean {
  try {
    const raw = window.localStorage.getItem(`nimo_dm_notify_${uid ?? 'guest'}`);
    if (raw === null) return true;
    return raw === '1';
  } catch {
    return true;
  }
}

export function saveDmNotifyEnabled(uid: string | null, enabled: boolean): void {
  try {
    window.localStorage.setItem(`nimo_dm_notify_${uid ?? 'guest'}`, enabled ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}

export async function showNimoNotification(params: {
  title: string;
  body: string;
  tag: string;
  url?: string;
}): Promise<void> {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const options: NotificationOptions & {renotify?: boolean} = {
    body: params.body.slice(0, 140),
    icon: '/icons/nimo-happy.png',
    badge: '/pwa-192x192.png',
    tag: `nimo-${params.tag}`,
    renotify: true,
    data: {url: params.url || '/'},
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && 'showNotification' in reg) {
        await reg.showNotification(params.title, options);
        return;
      }
    }
  } catch {
    // fall back to window Notification
  }

  try {
    const n = new Notification(params.title, options);
    n.onclick = () => {
      window.focus();
      n.close();
    };
  } catch {
    // ignored in restricted contexts
  }
}

export async function showFriendMessageNotification(params: {
  senderName: string;
  body: string;
  tag: string;
}): Promise<void> {
  return showNimoNotification({
    title: `${params.senderName} sent you a message`,
    body: params.body,
    tag: `dm-${params.tag}`,
    url: '/?tab=social&sub=chat',
  });
}
