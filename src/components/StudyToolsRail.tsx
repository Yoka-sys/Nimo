import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {CalendarClock, Check, GraduationCap, Pencil} from 'lucide-react';
import {
  ExamCountdownConfig,
  loadExamCountdown,
  saveExamCountdown,
} from '../utils/storage';

interface StudyToolsRailProps {
  uid: string | null;
  courseTitle: string;
  doneLessons: number;
  totalLessons: number;
  minutesLeft: number;
  soundEnabled?: boolean;
  compact?: boolean;
}

export function StudyToolsRail({
  uid,
  courseTitle,
  doneLessons,
  totalLessons,
  minutesLeft,
  compact = false,
}: StudyToolsRailProps) {
  const [countdown, setCountdown] = useState<ExamCountdownConfig>(() =>
    loadExamCountdown(uid),
  );
  const [editingDate, setEditingDate] = useState(false);
  const [draftLabel, setDraftLabel] = useState(countdown.label);
  const [draftDate, setDraftDate] = useState(countdown.targetDate);

  useEffect(() => {
    const loaded = loadExamCountdown(uid);
    setCountdown(loaded);
    setDraftLabel(loaded.label);
    setDraftDate(loaded.targetDate);
  }, [uid]);

  const masteryPct =
    totalLessons === 0 ? 0 : Math.round((doneLessons / totalLessons) * 100);

  const targetMs = Date.parse(`${countdown.targetDate}T00:00:00`);
  const daysLeft = Number.isNaN(targetMs)
    ? 0
    : Math.max(0, Math.ceil((targetMs - Date.now()) / (1000 * 60 * 60 * 24)));

  const handleSaveCountdown = () => {
    const next: ExamCountdownConfig = {
      label: draftLabel.trim() || 'National / Term Exam',
      targetDate: draftDate || countdown.targetDate,
    };
    setCountdown(next);
    saveExamCountdown(uid, next);
    setEditingDate(false);
  };

  return (
    <div className={compact ? 'w-full max-w-xl mb-5' : 'flex flex-col gap-5'}>
      <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1899D6] dark:text-[#38BDF8]">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span className="truncate">{courseTitle} Mastery</span>
            </div>
            <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums mt-0.5">
              {masteryPct}%
              <span className="text-xs font-bold text-[#777777] dark:text-slate-400 ml-2">
                {doneLessons}/{totalLessons} lessons
              </span>
            </div>
          </div>
          <span className="text-[11px] font-bold text-[#777777] dark:text-slate-400 tabular-nums whitespace-nowrap">
            {minutesLeft > 0 ? `~${minutesLeft}m left` : 'Complete!'}
          </span>
        </div>

        <div className="mt-2.5 h-3 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#1CB0F6] rounded-full"
            initial={false}
            animate={{width: `${masteryPct}%`}}
            transition={{type: 'spring', stiffness: 240, damping: 24}}
          />
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#E5E5E5] dark:border-[#2F4651]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CalendarClock className="w-4 h-4 text-[#FF9600] shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#3C3C3C] dark:text-white truncate">
                  {countdown.label}
                </div>
                <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400 tabular-nums">
                  {daysLeft === 0 ? 'Exam day is here!' : `${daysLeft} days remaining`}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setEditingDate((v) => !v)}
              className="w-8 h-8 rounded-lg hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer shrink-0"
              aria-label="Edit exam countdown"
              title="Set your exam date"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>

          <AnimatePresence>
            {editingDate && (
              <motion.div
                initial={{opacity: 0, height: 0}}
                animate={{opacity: 1, height: 'auto'}}
                exit={{opacity: 0, height: 0}}
                className="overflow-hidden"
              >
                <div className="mt-3 flex flex-col gap-2">
                  <input
                    type="text"
                    value={draftLabel}
                    onChange={(e) => setDraftLabel(e.target.value)}
                    placeholder="e.g. Grade 12 ESSLCE"
                    className="w-full h-9 px-3 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-xs font-bold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      value={draftDate}
                      onChange={(e) => setDraftDate(e.target.value)}
                      className="flex-1 h-9 px-3 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-xs font-bold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                    />
                    <button
                      type="button"
                      onClick={handleSaveCountdown}
                      className="btn-3d btn-3d-green h-9 px-3 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
