import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Crown, Send, X} from 'lucide-react';
import {CurriculumUnit, Lesson, LessonStep} from '../types';
import {
  AiCreditsState,
  consumeAiCredit,
  formatCreditsLabel,
  getAiCreditsState,
} from '../utils/aiCredits';
import {AiOrbIcon} from './AiOrbIcon';

interface DrawerMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface LessonAiDrawerProps {
  open: boolean;
  uid: string | null;
  isPlus: boolean;
  courseTitle: string;
  courseSubject: string;
  unit: CurriculumUnit;
  lesson: Lesson;
  step: LessonStep | undefined;
  onGoPlus: () => void;
  onClose: () => void;
}

function buildStepContextSummary(step: LessonStep | undefined): string {
  if (!step) return 'No active card.';
  if (step.type === 'concept') {
    const parts = [
      `Card type: Concept (${step.variant || 'idea'})`,
      `Title: ${step.title}`,
      `Explanation: ${step.body}`,
    ];
    if (step.formula) parts.push(`Formula: ${step.formula}`);
    if (step.callout) parts.push(`Key point: ${step.callout}`);
    if (step.workedSteps?.length) parts.push(`Worked steps:\n- ${step.workedSteps.join('\n- ')}`);
    return parts.join('\n');
  }
  if (step.type === 'mcq') {
    return [
      `Card type: Multiple choice quiz`,
      `Question: ${step.prompt}`,
      `Options: ${step.options.map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`).join(' | ')}`,
      `Hint / explanation: ${step.explanation}`,
    ].join('\n');
  }
  if (step.type === 'fill-blank') {
    return [
      `Card type: Fill in the blank`,
      `Prompt: ${step.promptBefore} ____ ${step.promptAfter}`,
      `Choices: ${step.wordBank.join(', ')}`,
      `Explanation: ${step.explanation}`,
    ].join('\n');
  }
  if (step.type === 'true-false') {
    return [
      `Card type: True or False`,
      `Statement: ${step.statement}`,
      `Explanation: ${step.explanation}`,
    ].join('\n');
  }
  if (step.type === 'match-pairs') {
    return [
      `Card type: Match pairs`,
      `Prompt: ${step.prompt}`,
      `Pairs: ${step.pairs.map((p) => `${p.left} = ${p.right}`).join('; ')}`,
    ].join('\n');
  }
  return 'Active lesson card.';
}

function renderSimpleLine(line: string, idx: number) {
  const trimmed = line.trim();
  if (!trimmed) return <div key={idx} className="h-2" />;
  const isBullet = /^[-*•]\s+/.test(trimmed);
  const content = isBullet ? trimmed.replace(/^[-*•]\s+/, '') : trimmed;

  const segments = content.split(/(\*\*[^*]+\*\*)/g).map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return (
        <strong key={i} className="font-extrabold text-[#111827] dark:text-white">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{seg}</span>;
  });

  if (isBullet) {
    return (
      <div key={idx} className="flex items-start gap-2 pl-1">
        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0" />
        <p className="leading-relaxed">{segments}</p>
      </div>
    );
  }
  return (
    <p key={idx} className="leading-relaxed">
      {segments}
    </p>
  );
}

export function LessonAiDrawer({
  open,
  uid,
  isPlus,
  courseTitle,
  courseSubject,
  unit,
  lesson,
  step,
  onGoPlus,
  onClose,
}: LessonAiDrawerProps) {
  const [messages, setMessages] = useState<DrawerMessage[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credits, setCredits] = useState<AiCreditsState>(() => getAiCreditsState(uid, isPlus));
  const lastStepIdRef = useRef<string | undefined>(undefined);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setCredits(getAiCreditsState(uid, isPlus));
    }
  }, [open, uid, isPlus]);

  // Reset conversation neatly when switching to a different lesson card
  useEffect(() => {
    if (step?.id !== lastStepIdRef.current) {
      lastStepIdRef.current = step?.id;
      setMessages([]);
      setError(null);
      setInput('');
    }
  }, [step?.id]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  }, [messages, busy, open]);

  const askAi = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || busy) return;
    setError(null);

    const creditCheck = consumeAiCredit(uid, isPlus);
    setCredits(creditCheck.credits);
    if (!creditCheck.allowed) {
      setError('You used all 10 free AI questions for today. Upgrade to Nimo Plus for unlimited help!');
      return;
    }

    const userMsg: DrawerMessage = {id: `u_${Date.now()}`, role: 'user', text: clean};
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setBusy(true);

    const stepSummary = buildStepContextSummary(step);
    const systemInstruction = [
      'You are Nimo AI, a smart, warm, crystal-clear tutor for Ethiopian Grade 9–12 students.',
      `Context: ${courseTitle} (${courseSubject}) · Unit ${unit.unitNumber}: ${unit.title} · Lesson: ${lesson.title}.`,
      stepSummary,
      'Rules:',
      '- Give simple, easy-to-understand explanations without skipping key facts.',
      '- Use short paragraphs or 2–4 bullet points so students can scan quickly.',
      '- Do not give away a quiz answer directly before the student thinks; instead give a clear hint and explain the concept.',
      '- If the student asks for an Amharic hint, include a concise Amharic explanation alongside simple English.',
    ].join('\n');

    try {
      const apiMessages = nextHistory.slice(-6).map((m) => ({
        role: m.role,
        text: m.text,
      }));
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          model: 'gemini-helium',
          messages: apiMessages,
          systemInstruction,
        }),
      });
      const data = (await res.json()) as {text?: string; error?: string};
      if (!res.ok || !data.text) {
        throw new Error(data.error || 'Could not reach the tutor right now.');
      }
      setMessages((prev) => [
        ...prev,
        {id: `a_${Date.now()}`, role: 'assistant', text: data.text!.trim()},
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const quickPrompts =
    step?.type === 'concept'
      ? [
          'Explain this simply',
          'Give me a real-life example',
          'Break it down step by step',
          'Amharic hint',
        ]
      : [
          'Give me a hint',
          'Explain the concept here',
          'Show a similar example',
          'Amharic hint',
        ];

  const cardTitle =
    step?.type === 'concept'
      ? step.title
      : lesson.title;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-end sm:p-4"
          onClick={onClose}
        >
          <motion.aside
            initial={{y: 44, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: 44, opacity: 0}}
            transition={{type: 'spring', stiffness: 320, damping: 28}}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md h-[78vh] sm:h-[600px] bg-white dark:bg-[#131F24] rounded-t-3xl sm:rounded-3xl border border-[#E5E7EB] dark:border-[#2B4049] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-[#E5E7EB] dark:border-[#24363F] flex items-center justify-between gap-3 bg-gradient-to-r from-[#F0F9FF] via-white to-[#F5F3FF] dark:from-[#162730] dark:via-[#1B2B32] dark:to-[#201B38]">
              <div className="flex items-center gap-2.5 min-w-0">
                <AiOrbIcon size={38} thinking={busy} />
                <div className="min-w-0">
                  <div className="font-display font-bold text-base text-[#1F2937] dark:text-white leading-tight">
                    Nimo AI Tutor
                  </div>
                  <div className="text-[11px] font-semibold text-[#6B7280] dark:text-slate-400 truncate">
                    {formatCreditsLabel(credits)} · {cardTitle}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI tutor"
                className="w-9 h-9 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-[#6B7280] dark:text-slate-300 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.length === 0 && (
                <div className="py-4 text-center space-y-4">
                  <div className="flex justify-center">
                    <AiOrbIcon size={58} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#1F2937] dark:text-white">
                      Confused about this card?
                    </h3>
                    <p className="text-xs font-medium text-[#6B7280] dark:text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
                      Ask anything about <span className="font-bold text-[#1F2937] dark:text-slate-200">{cardTitle}</span> and I will explain it clearly.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    {quickPrompts.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => void askAi(p)}
                        className="px-3.5 h-9 rounded-full bg-[#F3F4F6] dark:bg-[#1B2B32] hover:bg-[#E0F2FE] dark:hover:bg-[#153140] border border-[#E5E7EB] dark:border-[#2F4651] text-xs font-bold text-[#1F2937] dark:text-slate-100 cursor-pointer transition-colors"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm font-medium space-y-1.5 ${
                      m.role === 'user'
                        ? 'bg-[#1CB0F6] text-white rounded-br-sm'
                        : 'bg-[#F8FAFC] dark:bg-[#1B2B32] text-[#334155] dark:text-slate-200 border border-[#E5E7EB] dark:border-[#2B4049] rounded-bl-sm'
                    }`}
                  >
                    {m.role === 'user'
                      ? m.text
                      : m.text.split('\n').map((line, i) => renderSimpleLine(line, i))}
                  </div>
                </div>
              ))}

              {busy && (
                <div className="flex items-center gap-2.5 text-xs font-bold text-[#6B7280] dark:text-slate-400">
                  <AiOrbIcon size={24} thinking />
                  <span>Thinking clearly...</span>
                </div>
              )}

              {error && (
                <div className="rounded-2xl bg-[#FEF2F2] dark:bg-[#3A191B] border border-[#FECACA] dark:border-[#7F1D1D] p-3 text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5] space-y-2">
                  <p>{error}</p>
                  {!isPlus && credits.remaining <= 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onGoPlus();
                      }}
                      className="btn-3d btn-3d-purple px-3.5 h-8 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Crown className="w-3.5 h-3.5" />
                      <span>Upgrade to Plus for Unlimited</span>
                    </button>
                  )}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick follow-up strip when conversation has started */}
            {messages.length > 0 && !busy && (
              <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
                {quickPrompts.slice(0, 3).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => void askAi(p)}
                    className="shrink-0 px-3 h-7 rounded-full bg-[#F3F4F6] dark:bg-[#1B2B32] text-[11px] font-bold text-[#4B5563] dark:text-slate-300 hover:text-[#1899D6] cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void askAi(input);
              }}
              className="p-3 border-t border-[#E5E7EB] dark:border-[#24363F] flex items-center gap-2 bg-white dark:bg-[#1B2B32]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={!credits.unlimited && credits.remaining <= 0}
                placeholder={
                  !credits.unlimited && credits.remaining <= 0
                    ? 'Daily limit reached — upgrade for unlimited'
                    : 'Ask what confuses you...'
                }
                className="flex-1 h-10 px-3.5 rounded-xl bg-[#F3F4F6] dark:bg-[#131F24] border border-[#E5E7EB] dark:border-[#2F4651] text-sm font-medium text-[#1F2937] dark:text-white focus:outline-none focus:border-[#1CB0F6] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={busy || !input.trim() || (!credits.unlimited && credits.remaining <= 0)}
                aria-label="Send question"
                className="btn-3d btn-3d-blue w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer disabled:opacity-45 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
