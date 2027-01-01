import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Check, Copy, Download, Smartphone, WifiOff, X} from 'lucide-react';
import {useOnlineStatus, usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card';
}

export function PWAInstallButton({variant = 'header'}: PWAInstallButtonProps) {
  const {isInstallable, isInstalled, isIOS, isInIframe, install} = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isInstalled) {
    return null;
  }

  const appUrl =
    typeof window !== 'undefined' ? window.location.origin : '';

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setGuideOpen(true);
  };

  const handleCopyLink = async () => {
    if (!appUrl) return;
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <>
      {variant === 'card' ? (
        <div className="rounded-3xl border-2 border-[#58CC02]/40 bg-[#F2FBE9] dark:bg-[#17281B] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-[#2A5C00] dark:text-[#A4F066]">
                Install Nimo on Android
              </h3>
              <p className="text-xs font-semibold text-[#4B7526] dark:text-[#8CC460] mt-0.5">
                {isInstallable
                  ? 'Tap Install App to add Nimo directly to your home screen with offline lesson support.'
                  : 'Add Nimo to your Android home screen for full-screen study and offline lesson caching.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleClick()}
            className="btn-3d btn-3d-green px-5 h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>{isInstallable ? 'Install App' : 'Get Android App'}</span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => void handleClick()}
          className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-[#EFFFE2] dark:bg-[#1E3512] border-2 border-[#58CC02] text-[#3D9C00] dark:text-[#89E219] font-display font-bold text-xs cursor-pointer shrink-0 whitespace-nowrap hover:brightness-95 transition"
          title="Install Nimo Android App"
          aria-label="Install Nimo Android App"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">{isInstallable ? 'Install App' : 'Get App'}</span>
          <span className="sm:hidden">Install</span>
        </button>
      )}

      <AnimatePresence>
        {guideOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setGuideOpen(false)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              transition={{type: 'spring', stiffness: 320, damping: 28}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/pwa-192x192.png"
                    alt="Nimo app icon"
                    className="w-12 h-12 rounded-2xl border-2 border-[#58CC02] shrink-0"
                  />
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                      {isIOS ? 'Install Nimo on iPhone / iPad' : 'Install Nimo Android App'}
                    </h3>
                    <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                      Runs full-screen like a native app & works offline
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setGuideOpen(false)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer shrink-0"
                  aria-label="Close install guide"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isIOS ? (
                <ol className="mt-5 space-y-2.5 text-sm font-semibold text-[#3C3C3C] dark:text-slate-200">
                  <li className="p-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24]">
                    1. Open Nimo in <strong>Safari</strong> (tap Share button at bottom).
                  </li>
                  <li className="p-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24]">
                    2. Scroll down and tap <strong>Add to Home Screen</strong>.
                  </li>
                  <li className="p-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24]">
                    3. Tap <strong>Add</strong> — Nimo appears right on your home screen.
                  </li>
                </ol>
              ) : (
                <div className="mt-5 space-y-3">
                  {isInIframe && (
                    <div className="p-3 rounded-2xl bg-[#FFF4D6] dark:bg-[#3A2E10] border border-[#FFC800]/60 text-xs font-bold text-[#7C4A03] dark:text-[#FFE082]">
                      You are viewing inside an embedded preview. Copy the app link below and open it directly in Android Chrome to trigger 1-tap installation.
                    </div>
                  )}

                  <ol className="space-y-2 text-sm font-semibold text-[#3C3C3C] dark:text-slate-200">
                    <li className="p-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24]">
                      1. Open this link in <strong>Google Chrome</strong> on your Android phone.
                    </li>
                    <li className="p-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24]">
                      2. Tap the <strong>Install App</strong> banner (or tap Chrome&apos;s <strong>⋮</strong> menu → <strong>Add to Home screen / Install app</strong>).
                    </li>
                    <li className="p-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24]">
                      3. Confirm <strong>Install</strong> — Nimo installs to your app drawer with offline caching.
                    </li>
                  </ol>
                  <p className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 leading-snug">
                    Tip: Private AI Studio preview links require Google sign-in, which can block Android&apos;s WebAPK installer. For full 1-tap APK-style installation on any phone, publish the app first and open the public link in Chrome.
                  </p>

                  {appUrl && (
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        readOnly
                        value={appUrl}
                        aria-label="Nimo install URL"
                        className="flex-1 h-10 px-3 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24] text-xs font-mono text-[#3C3C3C] dark:text-slate-200"
                      />
                      <button
                        type="button"
                        onClick={() => void handleCopyLink()}
                        className="btn-3d btn-3d-blue h-10 px-3.5 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy Link'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="btn-3d btn-3d-green w-full h-11 rounded-2xl font-display font-bold text-sm mt-5 cursor-pointer"
              >
                Got It
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 lg:bottom-5 lg:left-5 z-50 flex items-center gap-2 rounded-2xl bg-[#FF9600] text-white px-3.5 py-2 text-xs font-extrabold shadow-lg border-2 border-[#D97706]"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline Mode · Cached lessons active</span>
    </div>
  );
}
