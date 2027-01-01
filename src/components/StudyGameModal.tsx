import {useEffect, useMemo, useState} from 'react';
import confetti from 'canvas-confetti';
import {motion} from 'framer-motion';
import {Clock, Share2, Sparkles, Trophy, X, Zap} from 'lucide-react';
import {
  GAME_META,
  GameKind,
  GRADE_BLITZ_QUESTIONS,
  GRADE_MATCH_PAIRS,
  GRADE_SCRAMBLE_WORDS,
} from '../data/games';
import {GradeLevel} from '../types';
import {PipMascot} from './PipMascot';

interface StudyGameModalProps {
  kind: GameKind;
  grade: GradeLevel;
  canPostToChat?: boolean;
  onFinish: (score: number, xpEarned: number, postToChat: boolean) => void;
  onClose: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function StudyGameModal({
  kind,
  grade,
  canPostToChat = false,
  onFinish,
  onClose,
}: StudyGameModalProps) {
  const meta = GAME_META[kind];
  const [phase, setPhase] = useState<'playing' | 'done'>('playing');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(kind === 'blitz' ? 30 : 45);

  // Blitz state
  const blitzDeck = useMemo(() => shuffle(GRADE_BLITZ_QUESTIONS[grade]), [grade]);
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzFlash, setBlitzFlash] = useState<'correct' | 'wrong' | null>(null);

  // Match state
  const matchPairs = useMemo(() => GRADE_MATCH_PAIRS[grade].slice(0, 5), [grade]);
  const shuffledRight = useMemo(
    () => shuffle(matchPairs.map((p) => ({id: p.id, label: p.right}))),
    [matchPairs],
  );
  const [pickedLeft, setPickedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState(false);

  // Scramble state
  const scrambleDeck = useMemo(() => shuffle(GRADE_SCRAMBLE_WORDS[grade]), [grade]);
  const [scrIdx, setScrIdx] = useState(0);
  const [scrInput, setScrInput] = useState('');
  const [scrFeedback, setScrFeedback] = useState<'correct' | 'wrong' | null>(null);

  const scrambledWord = useMemo(() => {
    const word = scrambleDeck[scrIdx]?.word ?? '';
    if (word.length <= 2) return word;
    let out = shuffle(word.split('')).join('');
    if (out === word) out = word.split('').reverse().join('');
    return out;
  }, [scrambleDeck, scrIdx]);

  // Timer
  useEffect(() => {
    if (phase !== 'playing') return;
    if (timeLeft <= 0) {
      finishGame(score);
      return;
    }
    const id = window.setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => window.clearInterval(id);
  }, [phase, timeLeft, score]);

  const finishGame = (finalScore: number) => {
    if (phase === 'done') return;
    setScore(finalScore);
    setPhase('done');
    if (finalScore >= 40) {
      confetti({
        particleCount: 85,
        spread: 70,
        origin: {y: 0.6},
        colors: ['#58CC02', '#FFC800', '#1CB0F6', '#7B5CFF'],
      });
    }
  };

  const handleBlitzAnswer = (optIdx: number) => {
    if (blitzFlash) return;
    const q = blitzDeck[blitzIdx % blitzDeck.length];
    const ok = optIdx === q.correctIndex;
    setBlitzFlash(ok ? 'correct' : 'wrong');
    if (ok) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((s) => s + 15 + Math.min(15, nextStreak * 3));
    } else {
      setStreak(0);
    }
    window.setTimeout(() => {
      setBlitzFlash(null);
      if (blitzIdx + 1 >= blitzDeck.length) {
        finishGame(score + (ok ? 15 + Math.min(15, (streak + 1) * 3) : 0));
      } else {
        setBlitzIdx((i) => i + 1);
      }
    }, 280);
  };

  const handleMatchRight = (rightId: string) => {
    if (!pickedLeft || matchedIds.includes(rightId)) return;
    if (pickedLeft === rightId) {
      const nextMatched = [...matchedIds, rightId];
      setMatchedIds(nextMatched);
      setPickedLeft(null);
      const nextScore = score + 20;
      setScore(nextScore);
      if (nextMatched.length === matchPairs.length) {
        finishGame(nextScore + timeLeft);
      }
    } else {
      setWrongFlash(true);
      setPickedLeft(null);
      window.setTimeout(() => setWrongFlash(false), 320);
    }
  };

  const handleScrambleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = scrambleDeck[scrIdx]?.word ?? '';
    if (scrInput.trim().toUpperCase() === target) {
      const nextScore = score + 25;
      setScore(nextScore);
      setScrFeedback('correct');
      window.setTimeout(() => {
        setScrFeedback(null);
        setScrInput('');
        if (scrIdx + 1 >= scrambleDeck.length) {
          finishGame(nextScore + timeLeft);
        } else {
          setScrIdx((i) => i + 1);
        }
      }, 350);
    } else {
      setScrFeedback('wrong');
      window.setTimeout(() => setScrFeedback(null), 450);
    }
  };

  const xpEarned = Math.max(10, Math.min(60, Math.round(score / 3)));

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{scale: 0.9, y: 20, opacity: 0}}
        animate={{scale: 1, y: 0, opacity: 1}}
        exit={{scale: 0.92, y: 20, opacity: 0}}
        transition={{type: 'spring', stiffness: 310, damping: 24}}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-3xl p-5 sm:p-6 max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <div className="text-xs font-extrabold text-[#1899D6] dark:text-[#5FD0FF]">
              Grade {grade} Mini-Game
            </div>
            <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white flex items-center gap-1.5">
              <span>{meta.emoji}</span>
              <span>{meta.title}</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {phase === 'playing' && (
          <>
            {/* Live HUD */}
            <div className="flex items-center justify-between gap-3 mb-5 p-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651]">
              <div className="inline-flex items-center gap-1.5 font-mono font-bold text-sm text-[#3C3C3C] dark:text-white tabular-nums">
                <Trophy className="w-4 h-4 text-[#FFC800]" />
                <span>{score} pts</span>
              </div>
              {streak > 1 && kind === 'blitz' && (
                <div className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FF9600]">
                  <Zap className="w-3.5 h-3.5 fill-[#FF9600]" />
                  <span>{streak}x streak!</span>
                </div>
              )}
              <div
                className={`inline-flex items-center gap-1.5 font-mono font-bold text-sm tabular-nums ${
                  timeLeft <= 8 ? 'text-[#FF4B4B]' : 'text-[#1899D6] dark:text-[#5FD0FF]'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{timeLeft}s</span>
              </div>
            </div>

            {/* BLITZ GAME */}
            {kind === 'blitz' && (
              <div className="space-y-3">
                <div className="text-xs font-extrabold text-[#777777] dark:text-slate-400">
                  {blitzDeck[blitzIdx % blitzDeck.length].subject} · Question {blitzIdx + 1}/{blitzDeck.length}
                </div>
                <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white leading-snug">
                  {blitzDeck[blitzIdx % blitzDeck.length].prompt}
                </div>
                <div className="grid grid-cols-1 gap-2.5 pt-2">
                  {blitzDeck[blitzIdx % blitzDeck.length].options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleBlitzAnswer(idx)}
                      className={`btn-3d p-3.5 rounded-2xl border-2 text-left font-bold text-sm cursor-pointer transition-colors ${
                        blitzFlash === 'correct' &&
                        idx === blitzDeck[blitzIdx % blitzDeck.length].correctIndex
                          ? 'bg-[#D7FFB8] border-[#58CC02] text-[#3D9C00]'
                          : blitzFlash === 'wrong' &&
                              idx === blitzDeck[blitzIdx % blitzDeck.length].correctIndex
                            ? 'bg-[#D7FFB8] border-[#58CC02] text-[#3D9C00]'
                            : 'bg-white dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] text-[#3C3C3C] dark:text-white shadow-[0_3px_0_#E5E5E5] dark:shadow-[0_3px_0_#0F1A1E]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* MATCH PAIRS GAME */}
            {kind === 'match' && (
              <div>
                <p className="text-xs font-bold text-[#777777] dark:text-slate-400 mb-3">
                  Tap a term on the left, then its matching answer on the right!
                </p>
                <div
                  className={`grid grid-cols-2 gap-2.5 ${wrongFlash ? 'animate-shake' : ''}`}
                >
                  <div className="flex flex-col gap-2">
                    {matchPairs.map((pair) => {
                      const done = matchedIds.includes(pair.id);
                      const picked = pickedLeft === pair.id;
                      return (
                        <button
                          key={pair.id}
                          type="button"
                          disabled={done}
                          onClick={() => setPickedLeft(pair.id)}
                          className={`p-3 rounded-xl border-2 text-xs sm:text-sm font-bold text-left cursor-pointer transition-all ${
                            done
                              ? 'bg-[#D7FFB8]/60 dark:bg-[#58CC02]/20 border-[#58CC02] text-[#3D9C00] dark:text-[#89E219] opacity-60'
                              : picked
                                ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/25 border-[#1CB0F6] text-[#1899D6] dark:text-white scale-[1.02]'
                                : 'bg-white dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] text-[#3C3C3C] dark:text-white'
                          }`}
                        >
                          {pair.left}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-col gap-2">
                    {shuffledRight.map((item) => {
                      const done = matchedIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={done || !pickedLeft}
                          onClick={() => handleMatchRight(item.id)}
                          className={`p-3 rounded-xl border-2 text-xs sm:text-sm font-bold text-left cursor-pointer transition-all ${
                            done
                              ? 'bg-[#D7FFB8]/60 dark:bg-[#58CC02]/20 border-[#58CC02] text-[#3D9C00] dark:text-[#89E219] opacity-60'
                              : 'bg-white dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] text-[#3C3C3C] dark:text-white hover:border-[#1CB0F6]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* SCRAMBLE GAME */}
            {kind === 'scramble' && (
              <form onSubmit={handleScrambleSubmit} className="space-y-4">
                <div className="text-center p-5 rounded-2xl bg-[#F4FFE9] dark:bg-[#182B22] border-2 border-[#89E219]/60">
                  <div className="text-xs font-extrabold text-[#46A302] dark:text-[#89E219] mb-1">
                    {scrambleDeck[scrIdx]?.subject} · {scrIdx + 1}/{scrambleDeck.length}
                  </div>
                  <div className="font-mono font-bold text-3xl tracking-[0.22em] text-[#3C3C3C] dark:text-white">
                    {scrambledWord}
                  </div>
                  <p className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-2">
                    Clue: {scrambleDeck[scrIdx]?.hint}
                  </p>
                </div>

                <input
                  type="text"
                  value={scrInput}
                  onChange={(e) => setScrInput(e.target.value)}
                  placeholder="Type the unscrambled word..."
                  autoFocus
                  className={`w-full h-12 px-4 rounded-2xl border-2 bg-[#F7F7F7] dark:bg-[#131F24] font-mono font-bold text-center text-base uppercase text-[#3C3C3C] dark:text-white focus:outline-none ${
                    scrFeedback === 'wrong'
                      ? 'border-[#FF4B4B] animate-shake'
                      : scrFeedback === 'correct'
                        ? 'border-[#58CC02]'
                        : 'border-[#E5E5E5] dark:border-[#2F4651] focus:border-[#58CC02]'
                  }`}
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setScrInput('');
                      if (scrIdx + 1 >= scrambleDeck.length) finishGame(score);
                      else setScrIdx((i) => i + 1);
                    }}
                    className="btn-3d btn-3d-white px-4 h-12 rounded-2xl font-bold text-xs cursor-pointer"
                  >
                    Skip
                  </button>
                  <button
                    type="submit"
                    className="btn-3d btn-3d-green flex-1 h-12 rounded-2xl font-display font-bold text-sm cursor-pointer"
                  >
                    Check Word
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        {phase === 'done' && (
          <div className="text-center py-2">
            <PipMascot mood={score >= 40 ? 'cheering' : 'idle'} size={116} />
            <h3 className="font-display font-bold text-3xl text-[#3C3C3C] dark:text-white mt-2">
              {score} Points!
            </h3>
            <p className="text-sm font-bold text-[#46A302] dark:text-[#89E219] mt-1 inline-flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              <span>+{xpEarned} XP earned</span>
            </p>

            <div className="flex flex-col gap-2.5 mt-6">
              {canPostToChat && (
                <button
                  type="button"
                  onClick={() => onFinish(score, xpEarned, true)}
                  className="btn-3d btn-3d-blue w-full h-12 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Post Score to Chat & Claim XP</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onFinish(score, xpEarned, false)}
                className="btn-3d btn-3d-green w-full h-12 rounded-2xl font-display font-bold text-sm cursor-pointer"
              >
                {canPostToChat ? 'Claim XP Only' : 'Claim XP & Close'}
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
