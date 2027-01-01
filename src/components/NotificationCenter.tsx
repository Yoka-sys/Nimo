import {motion} from 'framer-motion';
import {
  Bell,
  BellOff,
  BellRing,
  CheckCheck,
  Clock,
  Flame,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  getStreakAlertInfo,
  REMINDER_TIMES,
  ReminderPrefs,
  SimulatedNotification,
  StreakAlertStatus,
} from '../data/notifications';
import {AppState} from '../types';
import {PipMascot} from './PipMascot';

const STATUS_BADGE: Record<
  StreakAlertStatus,
  {bg: string; text: string; label: string}
> = {
  'at-risk': {
    bg: 'bg-[#FFF0E5] dark:bg-[#3B260B]',
    text: 'text-[#D97706] dark:text-[#FFA26B]',
    label: 'Streak Alert',
  },
  safe: {
    bg: 'bg-[#DDF4FF] dark:bg-[#142B38]',
    text: 'text-[#1899D6] dark:text-[#5FD0FF]',
    label: 'Streak Safe',
  },
  'goal-hit': {
    bg: 'bg-[#D7FFB8] dark:bg-[#1E3512]',
    text: 'text-[#46A302] dark:text-[#89E219]',
    label: 'Goal Complete',
  },
  start: {
    bg: 'bg-[#EFEAFF] dark:bg-[#2E2352]',
    text: 'text-[#5E3FE0] dark:text-[#C5B7FF]',
    label: 'Daily Nudge',
  },
};

interface SimulatedPushToastProps {
  notification: SimulatedNotification;
  onStudyNow: () => void;
  onDismiss: () => void;
}

export function SimulatedPushToast({
  notification,
  onStudyNow,
  onDismiss,
}: SimulatedPushToastProps) {
  const badge = STATUS_BADGE[notification.streakStatus];
  return (
    <motion.div
      initial={{opacity: 0, y: -64, scale: 0.94}}
      animate={{opacity: 1, y: 0, scale: 1}}
      exit={{opacity: 0, y: -54, scale: 0.95}}
      transition={{type: 'spring', stiffness: 320, damping: 24}}
      role="status"
      aria-live="polite"
      className="fixed top-3 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-1.5rem)] max-w-md rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white/98 dark:bg-[#1B2B32]/98 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.18)] p-3.5"
    >
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#FFF4D6] dark:bg-[#2D2512] flex items-center justify-center shrink-0 overflow-hidden">
          <PipMascot
            mood={
              notification.streakStatus === 'at-risk'
                ? 'thinking'
                : notification.streakStatus === 'goal-hit'
                  ? 'cheering'
                  : 'idle'
            }
            size={48}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#777777] dark:text-slate-400">
              <span className="inline-block w-2 h-2 rounded-full bg-[#58CC02]" />
              Kippy Reminder · {notification.timeLabel}
            </span>
            <button
              type="button"
              onClick={onDismiss}
              className="w-6 h-6 rounded-lg hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white mt-0.5 leading-snug">
            {notification.title}
          </div>
          <p className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-0.5">
            {notification.body}
          </p>
          <p className="mt-1.5 text-[11px] font-bold italic text-[#1899D6] dark:text-[#5FD0FF]">
            “{notification.quote}”
          </p>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span
              className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold ${badge.bg} ${badge.text}`}
            >
              {badge.label}
            </span>
            <button
              type="button"
              onClick={onStudyNow}
              className="btn-3d btn-3d-green px-3.5 h-8 rounded-xl font-display font-bold text-xs cursor-pointer"
            >
              Study Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface NotificationPanelProps {
  state: AppState;
  prefs: ReminderPrefs;
  notifications: SimulatedNotification[];
  onUpdatePrefs: (patch: Partial<ReminderPrefs>) => void;
  onSendTestAlert: () => void;
  onMarkAllRead: () => void;
  onClearHistory: () => void;
  onStudyNow: () => void;
  onClose: () => void;
}

export function NotificationPanel({
  state,
  prefs,
  notifications,
  onUpdatePrefs,
  onSendTestAlert,
  onMarkAllRead,
  onClearHistory,
  onStudyNow,
  onClose,
}: NotificationPanelProps) {
  const info = getStreakAlertInfo(state);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start sm:items-center justify-center p-3 sm:p-4"
    >
      <motion.div
        initial={{y: 24, scale: 0.96, opacity: 0}}
        animate={{y: 0, scale: 1, opacity: 1}}
        exit={{y: 20, scale: 0.96, opacity: 0}}
        transition={{type: 'spring', stiffness: 320, damping: 26}}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-3xl p-5 sm:p-6 max-h-[88vh] overflow-y-auto space-y-4 mt-8 sm:mt-0"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-[#FFF4D6] dark:bg-[#3A2E10] text-[#FF9600] flex items-center justify-center">
              <BellRing className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                Daily Reminders
              </h2>
              <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                Motivational alerts & streak protection
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] cursor-pointer"
            aria-label="Close notifications"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Daily Streak + Quote Card */}
        <div className="rounded-2xl border-2 border-[#FFC800] bg-[#FFFBEB] dark:bg-[#2F2813] p-4 flex items-center gap-3">
          <PipMascot
            mood={info.status === 'at-risk' ? 'thinking' : 'cheering'}
            size={64}
            className="shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white flex items-center gap-1">
              <Flame className="w-4 h-4 text-[#FF9600] fill-[#FF9600] shrink-0" />
              <span className="truncate">{info.headline}</span>
            </div>
            <p className="text-xs font-semibold text-[#555555] dark:text-slate-200 mt-1">
              “{info.quote}”
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStudyNow();
              }}
              className="mt-2.5 text-xs font-extrabold text-[#46A302] dark:text-[#89E219] hover:underline cursor-pointer"
            >
              {info.ctaLabel} →
            </button>
          </div>
        </div>

        {/* Reminder Settings */}
        <div className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {prefs.enabled ? (
                <Bell className="w-4 h-4 text-[#58CC02]" />
              ) : (
                <BellOff className="w-4 h-4 text-[#777777]" />
              )}
              <span className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white">
                Daily Web Alerts
              </span>
            </div>
            <button
              type="button"
              onClick={() => onUpdatePrefs({enabled: !prefs.enabled})}
              className={`w-12 h-7 rounded-full p-0.5 transition-colors cursor-pointer ${
                prefs.enabled ? 'bg-[#58CC02]' : 'bg-[#CBD5E1] dark:bg-[#334155]'
              }`}
              aria-label="Toggle daily reminders"
            >
              <span
                className={`block w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
                  prefs.enabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#777777] shrink-0" />
            <select
              value={prefs.reminderTime}
              onChange={(e) => onUpdatePrefs({reminderTime: e.target.value})}
              disabled={!prefs.enabled}
              className="flex-1 h-10 px-3 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] text-xs font-bold text-[#3C3C3C] dark:text-white disabled:opacity-50"
            >
              {REMINDER_TIMES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onSendTestAlert}
            className="btn-3d btn-3d-blue w-full h-10 rounded-xl font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Test Reminder Notification</span>
          </button>
        </div>

        {/* Recent Alerts History */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#FFC800]" />
              <span>Recent Alerts ({notifications.length})</span>
            </h3>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#1899D6] dark:text-[#5FD0FF] cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  Mark read
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="text-[11px] font-bold text-[#777777] hover:text-[#FF4B4B] inline-flex items-center gap-0.5 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {notifications.length === 0 ? (
            <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 text-center py-4">
              No reminders yet. Tap “Send Test Reminder Notification” above to preview one!
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {notifications.map((item) => {
                const badge = STATUS_BADGE[item.streakStatus];
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-3 ${
                      item.read
                        ? 'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#131F24]'
                        : 'border-[#84D8FF] dark:border-[#1CB0F6]/60 bg-[#F0F9FF] dark:bg-[#142B38]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${badge.bg} ${badge.text}`}
                      >
                        {badge.label}
                      </span>
                      <span className="text-[10px] font-bold text-[#777777] dark:text-slate-400">
                        {item.timeLabel}
                      </span>
                    </div>
                    <div className="font-bold text-xs text-[#3C3C3C] dark:text-white">
                      {item.title}
                    </div>
                    <p className="text-[11px] font-semibold italic text-[#555555] dark:text-slate-300 mt-0.5">
                      “{item.quote}”
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
