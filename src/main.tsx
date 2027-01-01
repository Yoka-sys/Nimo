import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        void updateSW(true);
      },
    });
  } else {
    // Clear any stale dev service worker / Workbox cache from earlier builds
    // so the live preview always renders the latest Nimo changes immediately.
    void (async () => {
      try {
        const hadController = Boolean(navigator.serviceWorker.controller);
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        const flagKey = 'nimo_sw_cleared_v1';
        if ((hadController || regs.length > 0) && !sessionStorage.getItem(flagKey)) {
          sessionStorage.setItem(flagKey, '1');
          window.location.reload();
        }
      } catch {
        // Ignore storage / SW cleanup issues inside restricted iframes
      }
    })();
  }
}

createRoot(document.getElementById('root')!).render(<App />);
