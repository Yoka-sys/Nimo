import {AnimatePresence, motion} from 'framer-motion';
import {BellRing, X} from 'lucide-react';

interface NotificationPromptBannerProps {
  open: boolean;
  onAllow: () => void;
  onDismiss: () => void;
}

export function NotificationPromptBanner({
  open,
  onAllow,
  onDismiss,
}: NotificationPromptBannerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{opacity: 0, y: -24, scale: 0.96}}
          animate={{opacity: 1, y: 0, scale: 1}}
          exit={{opacity: 0, y: -20, scale: 0.96}}
          transition={{type: 'spring', stiffness: 300, damping: 26}}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[70] w-[calc(100%-24px)] max-w-md rounded-3xl border-2 border-[#1CB0F6] bg-white dark:bg-[#1B2B32] shadow-[0_10px_30px_rgba(28,176,246,0.22)] p-4"
        >
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 text-[#1899D6] dark:text-[#5FD0FF] flex items-center justify-center shrink-0">
              <BellRing className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-bold text-base text-[#1F2937] dark:text-white leading-tight">
                  Turn on phone alerts?
                </h3>
                <button
                  type="button"
                  onClick={onDismiss}
                  aria-label="Close notification prompt"
                  className="w-7 h-7 rounded-lg hover:bg-[#F3F4F6] dark:hover:bg-[#24363F] flex items-center justify-center text-[#9CA3AF] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-1 leading-relaxed">
                Get alerts for new chats, group messages, community feed posts, and official study updates.
              </p>
              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={onAllow}
                  className="btn-3d btn-3d-blue px-4 h-9 rounded-xl font-display font-bold text-xs cursor-pointer"
                >
                  Allow Alerts
                </button>
                <button
                  type="button"
                  onClick={onDismiss}
                  className="px-3 h-9 rounded-xl text-xs font-bold text-[#777777] dark:text-slate-400 hover:bg-[#F3F4F6] dark:hover:bg-[#24363F] cursor-pointer"
                >
                  Not now
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
