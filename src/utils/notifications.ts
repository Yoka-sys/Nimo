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

export async function showFriendMessageNotification(params: {
  senderName: string;
  body: string;
  tag: string;
}): Promise<void> {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const title = `${params.senderName} sent you a message`;
  const options: NotificationOptions & {renotify?: boolean} = {
    body: params.body.slice(0, 140),
    icon: '/icons/nimo-happy.png',
    badge: '/pwa-192x192.png',
    tag: `nimo-dm-${params.tag}`,
    renotify: true,
    data: {url: '/?tab=social&sub=chat'},
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && 'showNotification' in reg) {
        await reg.showNotification(title, options);
        return;
      }
    }
  } catch {
    // fall back to window Notification
  }

  try {
    const n = new Notification(title, options);
    n.onclick = () => {
      window.focus();
      n.close();
    };
  } catch {
    // ignored in restricted contexts
  }
}
