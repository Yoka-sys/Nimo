import {
  ConceptStep,
  Course,
  CurriculumUnit,
  Lesson,
  LessonStep,
  McqStep,
} from '../types';

export interface UnitExamQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceLabel: string;
}

const SUBJECT_SIMPLE_HINTS: Record<string, {exampleCue: string; trickCue: string; studyCheck: string}> = {
  Biology: {
    exampleCue: 'Link each structure to its job in a living organism (cell, tissue, organ, or ecosystem).',
    trickCue: 'In Biology exams, compare similar pairs (e.g., osmosis vs diffusion, mitosis vs meiosis) by writing one clear difference.',
    studyCheck: 'Ask yourself: what happens if this part stops working?',
  },
  Chemistry: {
    exampleCue: 'Picture the atoms, ions, or molecules moving and combining in a balanced reaction.',
    trickCue: 'Check charges, symbols, and state labels carefully before picking your answer.',
    studyCheck: 'Count atoms on both sides or check the group/period pattern to double-check.',
  },
  Physics: {
    exampleCue: 'List what is given, convert units to SI (m, s, kg, N), pick the formula, then solve.',
    trickCue: 'Always watch units and direction signs (+/-) — a right number with the wrong unit loses marks.',
    studyCheck: 'Does your answer make physical sense in everyday life?',
  },
  Mathematics: {
    exampleCue: 'Work line by line with small test numbers first so the rule feels natural.',
    trickCue: 'Check signs, brackets, and domain limits (never divide by zero or take a negative even root in real numbers).',
    studyCheck: 'Substitute your answer back into the original equation to verify it works.',
  },
  Geography: {
    exampleCue: 'Connect location, climate, landform, and human activity across Ethiopia and the wider world.',
    trickCue: 'Remember cause-and-effect chains: altitude affects temperature, relief shapes drainage and settlement.',
    studyCheck: 'Picture where this sits on a map of Ethiopia or Africa.',
  },
  History: {
    exampleCue: 'Track the story in order: who acted, what happened, when, why it happened, and what changed next.',
    trickCue: 'Exams often swap dates, leaders, or treaties — anchor each event to its century and region.',
    studyCheck: 'State the main cause and one clear result in your own simple words.',
  },
  English: {
    exampleCue: 'Read the full sentence aloud and listen for time clues, subject-verb match, and tone.',
    trickCue: 'Look for signal words (already, yesterday, if, although, however) to spot the exact grammar rule fast.',
    studyCheck: 'Replace the blank with each choice and check which sounds natural and grammatically exact.',
  },
};

function cleanText(raw?: string | null): string {
  if (!raw) return '';
  return String(raw).replace(/\s+/g, ' ').trim();
}

function splitSentences(text: string): string[] {
  const cleaned = cleanText(text);
  if (!cleaned) return [];
  const parts = cleaned
    .split(/(?<=[.!?])\s+|;\s+|\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 18);
  return parts;
}

function simplifyOpening(sentence: string): string {
  const s = cleanText(sentence);
  if (!s) return s;
  return s
    .replace(/\bconsequently\b/gi, 'as a result')
    .replace(/\bfurthermore\b/gi, 'also')
    .replace(/\bnevertheless\b/gi, 'even so')
    .replace(/\bsubsequently\b/gi, 'after that')
    .replace(/\butilize\b/gi, 'use')
    .replace(/\bdemonstrates?\b/gi, 'shows')
    .replace(/\bapproximately\b/gi, 'about')
    .replace(/\bcharacteristics\b/gi, 'key features')
    .replace(/\bpredominantly\b/gi, 'mostly')
    .replace(/\bfundamental\b/gi, 'basic')
    .replace(/\bsignificant\b/gi, 'important')
    .replace(/\bcomprehend\b/gi, 'understand')
    .replace(/\bcommence\b/gi, 'begin')
    .replace(/\btherefore\b/gi, 'so');
}

function uniqueStrings(values: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const v of values) {
    const k = cleanText(v).toLowerCase();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(cleanText(v));
  }
  return out;
}

function getLessonSummary(lesson: Lesson): string {
  const firstConcept = lesson.steps.find(
    (s): s is ConceptStep => s.type === 'concept' && !s.id.includes('-ec-') && Boolean(cleanText(s.body)),
  );
  if (firstConcept) {
    const firstSent = splitSentences(firstConcept.body)[0] || cleanText(firstConcept.body);
    return simplifyOpening(firstSent).slice(0, 220);
  }
  return cleanText(lesson.shortLabel) && cleanText(lesson.shortLabel).toLowerCase() !== cleanText(lesson.title).toLowerCase()
    ? `${lesson.title} — ${lesson.shortLabel}`
    : lesson.title;
}

type DraftConcept = Omit<ConceptStep, 'id' | 'tipFromPip'> & {tipFromPip?: string};

function buildPlainLanguageCards(
  lesson: Lesson,
  unit: CurriculumUnit,
  subject: string,
  targetMinConcepts = 6,
): ConceptStep[] {
  const existingConcepts = lesson.steps.filter(
    (s): s is ConceptStep => s.type === 'concept',
  );
  const needed = Math.max(0, targetMinConcepts - existingConcepts.length);
  if (needed === 0) return [];

  const hints = SUBJECT_SIMPLE_HINTS[subject] ?? SUBJECT_SIMPLE_HINTS.Biology;
  const pageTag = existingConcepts.find((c) => c.textbookPage)?.textbookPage;
  const lessonSummary = getLessonSummary(lesson);
  const seenBodies = new Set(existingConcepts.map((c) => cleanText(c.body).toLowerCase()));
  const candidates: Omit<ConceptStep, 'id'>[] = [];

  const pushCard = (card: DraftConcept) => {
    const key = cleanText(card.body).toLowerCase();
    if (!key || key.length < 18 || seenBodies.has(key)) return;
    seenBodies.add(key);
    candidates.push({
      ...card,
      tipFromPip: card.tipFromPip || hints.studyCheck,
    });
  };

  // 1. Plain-language overview anchored to this lesson's summary and key concept
  const firstConcept = existingConcepts[0];
  if (firstConcept) {
    const sents = splitSentences(firstConcept.body);
    if (sents.length > 0) {
      pushCard({
        type: 'concept',
        kicker: 'In Simple Words',
        title: `Easy Guide: ${lesson.title}`,
        body: `Think of this simply: ${simplifyOpening(sents[0])}`,
        callout: firstConcept.callout
          ? `Key point to remember: ${simplifyOpening(firstConcept.callout)}`
          : hints.studyCheck,
        tipFromPip: firstConcept.tipFromPip || hints.studyCheck,
        variant: 'definition',
        textbookPage: pageTag,
      });
    }
    if (sents.length > 1) {
      pushCard({
        type: 'concept',
        kicker: 'Key Detail',
        title: `Breaking Down ${lesson.title}`,
        body: sents.slice(1).map(simplifyOpening).join(' '),
        callout: hints.exampleCue,
        variant: 'example',
        textbookPage: pageTag,
      });
    }
    if (firstConcept.formula) {
      pushCard({
        type: 'concept',
        kicker: 'Rule & Formula',
        title: firstConcept.formulaLabel || `Key Rule: ${lesson.title}`,
        body: `Keep this exact rule in mind whenever you solve questions on ${lesson.title}. Read each symbol slowly and know what it stands for.`,
        formulaLabel: firstConcept.formulaLabel || lesson.title,
        formula: firstConcept.formula,
        callout: hints.trickCue,
        variant: 'formula',
        textbookPage: pageTag,
      });
    }
    if (firstConcept.workedSteps && firstConcept.workedSteps.length > 0) {
      pushCard({
        type: 'concept',
        kicker: 'Worked Example',
        title: `Step-by-Step: ${lesson.title}`,
        body: `Follow these simple steps in order to answer exam questions on ${lesson.title} with confidence:`,
        workedSteps: firstConcept.workedSteps.map(simplifyOpening),
        callout: 'Practice each step once without looking back at the answer.',
        variant: 'example',
        textbookPage: pageTag,
      });
    }
  }

  // 2. Pull extra rich explanations from this lesson's quiz explanations
  const quizSteps = lesson.steps.filter((s) => s.type !== 'concept');
  quizSteps.forEach((step, idx) => {
    const exp = cleanText(step.explanation || '');
    if (exp.length < 22) return;
    if (step.type === 'mcq') {
      const answer = step.options[step.correctIndex] ?? '';
      pushCard({
        type: 'concept',
        kicker: 'Must-Know Fact',
        title: idx % 2 === 0 ? `Quick Fact #${idx + 1}` : `Worked Check: ${lesson.title}`,
        body: `Question idea: ${simplifyOpening(step.prompt)} Right answer: ${answer}. Why? ${simplifyOpening(exp)}`,
        callout: hints.trickCue,
        variant: idx % 2 === 0 ? 'example' : 'trick',
        textbookPage: pageTag,
      });
    } else if (step.type === 'true-false') {
      pushCard({
        type: 'concept',
        kicker: 'True or False Rule',
        title: step.correctAnswer ? 'Remember This True Fact' : 'Watch Out for This Mistake',
        body: `"${simplifyOpening(step.statement)}" is ${step.correctAnswer ? 'TRUE' : 'FALSE'}. ${simplifyOpening(exp)}`,
        callout: step.correctAnswer ? hints.studyCheck : 'Students often get tripped up here on tests.',
        variant: 'trick',
        textbookPage: pageTag,
      });
    } else if (step.type === 'fill-blank') {
      pushCard({
        type: 'concept',
        kicker: 'Key Term Check',
        title: `Key Term: ${step.correctAnswer}`,
        body: `${simplifyOpening(step.promptBefore)}${step.correctAnswer}${simplifyOpening(step.promptAfter)} — ${simplifyOpening(exp)}`,
        callout: `Key word to spell and remember: ${step.correctAnswer}`,
        variant: 'definition',
        textbookPage: pageTag,
      });
    } else if (step.type === 'match-pairs') {
      pushCard({
        type: 'concept',
        kicker: 'Comparison Guide',
        title: `Quick Match Recap`,
        body: `Pair these textbook terms accurately: ${step.pairs.map((p) => `${p.left} = ${p.right}`).join(' · ')}.`,
        workedSteps: step.pairs.map((p) => `${p.left} → ${p.right}`),
        callout: simplifyOpening(exp),
        variant: 'example',
        textbookPage: pageTag,
      });
    }
  });

  // 3. Pull exact textbook facts from this unit's guideNotes (never unrelated filler)
  unit.guideNotes.forEach((note, idx) => {
    pushCard({
      type: 'concept',
      kicker: `Unit ${unit.unitNumber} Key Note`,
      title: note.term,
      body: `In simple words: ${simplifyOpening(note.detail)}. This connects directly to ${lesson.title} inside ${unit.title}.`,
      callout: hints.exampleCue,
      variant: idx % 2 === 0 ? 'definition' : 'formula',
      textbookPage: pageTag,
    });
  });

  // 4. Unit big-picture summary & common mistake card
  if (unit.guideSummary) {
    pushCard({
      type: 'concept',
      kicker: 'Big Picture Connection',
      title: `How This Fits Unit ${unit.unitNumber}`,
      body: `Look at how "${lesson.title}" connects to the whole unit: ${simplifyOpening(unit.guideSummary)}`,
      callout: `Lesson focus: ${simplifyOpening(lessonSummary)}`,
      variant: 'definition',
      textbookPage: pageTag,
    });
  }

  pushCard({
    type: 'concept',
    kicker: 'Exam Tip',
    title: `Avoid Common Mistakes`,
    body: hints.trickCue,
    callout: `Before moving to the next topic, explain "${lesson.title}" in two short sentences without looking.`,
    tipFromPip: hints.studyCheck,
    variant: 'trick',
    textbookPage: pageTag,
  });

  pushCard({
    type: 'concept',
    kicker: 'Quick Recap',
    title: `Recap: ${lesson.title}`,
    body: `${simplifyOpening(lessonSummary)} Check every example and key term you just read so you are ready for the practice quiz right ahead.`,
    callout: hints.exampleCue,
    variant: 'example',
    textbookPage: pageTag,
  });

  // 5. Pull sibling concept facts from the same unit if a tiny lesson still needs cards
  for (const sibling of unit.lessons) {
    if (candidates.length >= needed) break;
    if (sibling.id === lesson.id) continue;
    const sibConcept = sibling.steps.find((s): s is ConceptStep => s.type === 'concept');
    if (sibConcept) {
      const snippet = splitSentences(sibConcept.body)[0] || sibConcept.body;
      pushCard({
        type: 'concept',
        kicker: `Unit ${unit.unitNumber} Link`,
        title: `Related Idea: ${sibling.title}`,
        body: `This also connects to ${lesson.title}: ${simplifyOpening(snippet)}`,
        callout: `Same unit (${unit.title}) — textbook ideas build on each other.`,
        variant: 'definition',
        textbookPage: sibConcept.textbookPage || pageTag,
      });
    }
  }

  // Final safety: add clear study self-check cards tied to this exact lesson
  const fallbackTemplates: DraftConcept[] = [
    {
      type: 'concept',
      kicker: 'Check Yourself',
      title: `Practice Mindset: ${lesson.title}`,
      body: `Say the main rule of "${lesson.title}" out loud, then picture one clear example from ${unit.title}. Teaching it back in plain words makes it stick.`,
      callout: hints.studyCheck,
      variant: 'trick',
      textbookPage: pageTag,
    },
    {
      type: 'concept',
      kicker: 'Study Example',
      title: `Apply It: ${lesson.title}`,
      body: `${hints.exampleCue} Use the textbook notes from Unit ${unit.unitNumber} (${unit.title}) when working through questions.`,
      callout: lessonSummary,
      variant: 'example',
      textbookPage: pageTag,
    },
    {
      type: 'concept',
      kicker: 'Exam Prep',
      title: `Fast Review for Tests`,
      body: `When "${lesson.title}" appears in a test, slow down, read all options, rule out wrong ones first, and double-check your chosen answer against the rule.`,
      callout: hints.trickCue,
      variant: 'trick',
      textbookPage: pageTag,
    },
    {
      type: 'concept',
      kicker: 'Key Takeaway',
      title: `What Matters Most`,
      body: `Main goal of "${lesson.title}": ${simplifyOpening(lessonSummary)}. Master the basic words first, then practice the harder questions.`,
      callout: `You are ready for the quick quiz on ${lesson.title}.`,
      variant: 'definition',
      textbookPage: pageTag,
    },
    {
      type: 'concept',
      kicker: 'Memory Hook',
      title: `Easy Way to Remember`,
      body: `Write one keyword from "${lesson.title}" and one short example beside it in your notebook. Short notes are much easier to revise before exams.`,
      callout: `Unit ${unit.unitNumber}: ${unit.title}`,
      variant: 'trick',
      textbookPage: pageTag,
    },
    {
      type: 'concept',
      kicker: 'Real-Life Link',
      title: `Where You See ${lesson.title}`,
      body: `Look for "${lesson.title}" outside the textbook — noticing real examples around Ethiopia and daily life turns memorization into real understanding.`,
      callout: hints.exampleCue,
      variant: 'example',
      textbookPage: pageTag,
    },
  ];
  for (const tpl of fallbackTemplates) {
    if (candidates.length >= needed) break;
    pushCard(tpl);
  }

  return candidates.slice(0, needed).map((c, idx) => ({
    ...c,
    id: `${lesson.id}-ec-${idx + 1}`,
  }));
}

function buildQuickPracticeMcq(
  lesson: Lesson,
  unit: CurriculumUnit,
): McqStep | null {
  if (unit.guideNotes.length < 2) return null;
  const note = unit.guideNotes[0];
  const distractors = unit.guideNotes
    .slice(1)
    .map((n) => cleanText(n.detail))
    .filter((d) => d && d.toLowerCase() !== cleanText(note.detail).toLowerCase());
  if (distractors.length < 2) return null;
  const options = uniqueStrings([cleanText(note.detail), ...distractors]).slice(0, 4);
  if (options.length < 3) return null;
  return {
    id: `${lesson.id}-eq-1`,
    type: 'mcq',
    prompt: `From Unit ${unit.unitNumber} (${unit.title}), which statement best describes "${note.term}"?`,
    options,
    correctIndex: 0,
    explanation: `${note.term}: ${simplifyOpening(note.detail)}`,
  };
}

export function enrichCourse(course: Course): Course {
  if (!course.id.startsWith('g9-')) return course;

  const enrichedUnits: CurriculumUnit[] = course.units.map((unit) => {
    const enrichedLessons: Lesson[] = unit.lessons.map((lesson) => {
      const originalSteps = lesson.steps;
      const addedConcepts = buildPlainLanguageCards(lesson, unit, course.subject, 6);
      const hasQuiz = originalSteps.some((s) => s.type !== 'concept');
      const extraQuiz = !hasQuiz ? buildQuickPracticeMcq(lesson, unit) : null;

      // Interleave newly added concept cards right after existing concepts so the flow feels natural:
      // Original concepts first -> new plain-language/example/tip cards -> quiz questions!
      const originalConcepts = originalSteps.filter((s) => s.type === 'concept');
      const originalQuizzes = originalSteps.filter((s) => s.type !== 'concept');
      const combinedSteps: LessonStep[] = [
        ...originalConcepts,
        ...addedConcepts,
        ...originalQuizzes,
        ...(extraQuiz ? [extraQuiz] : []),
      ];

      return {
        ...lesson,
        durationMin: Math.max(lesson.durationMin, Math.ceil(combinedSteps.length * 0.7)),
        steps: combinedSteps,
      };
    });

    return {
      ...unit,
      lessons: enrichedLessons,
    };
  });

  return {
    ...course,
    units: enrichedUnits,
  };
}

/**
 * Deterministic shuffle helper so question options are varied without flickering during re-renders.
 */
function rotateOptions(options: string[], correctIndex: number, seed: number) {
  if (options.length <= 1) return {options, correctIndex};
  const shift = seed % options.length;
  const rotated = options.map((_, i) => options[(i + shift) % options.length]);
  const newCorrect = (correctIndex - shift + options.length) % options.length;
  return {options: rotated, correctIndex: newCorrect};
}

/**
 * Builds a guaranteed 15-question end-of-unit final exam drawn strictly from this unit's own
 * textbook questions, guide notes, concepts, and match/fill-blank items.
 */
export function buildUnitFinalExam(
  unit: CurriculumUnit,
  subject: string,
  targetCount = 15,
): UnitExamQuestion[] {
  const pool: UnitExamQuestion[] = [];
  const seenPrompts = new Set<string>();

  const pushQuestion = (q: UnitExamQuestion) => {
    const key = cleanText(q.prompt).toLowerCase();
    if (!key || seenPrompts.has(key)) return;
    if (q.options.length < 2) return;
    seenPrompts.add(key);
    pool.push(q);
  };

  // Pass 1: Boss & lesson MCQs first (closest to official textbook review questions)
  const orderedLessons = [
    ...unit.lessons.filter((l) => l.kind === 'boss'),
    ...unit.lessons.filter((l) => l.kind !== 'boss'),
  ];

  for (const lesson of orderedLessons) {
    for (const step of lesson.steps) {
      if (step.type === 'mcq') {
        const cleanOpts = uniqueStrings(step.options);
        const correctOpt = step.options[step.correctIndex];
        const correctIdx = cleanOpts.findIndex(
          (o) => o.toLowerCase() === cleanText(correctOpt).toLowerCase(),
        );
        if (cleanOpts.length >= 2 && correctIdx >= 0) {
          pushQuestion({
            id: `final-${unit.id}-${step.id}`,
            prompt: step.prompt,
            options: cleanOpts,
            correctIndex: correctIdx,
            explanation: simplifyOpening(step.explanation),
            sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
          });
        }
      }
    }
  }

  // Pass 2: True / False questions from the unit
  for (const lesson of orderedLessons) {
    for (const step of lesson.steps) {
      if (step.type === 'true-false') {
        pushQuestion({
          id: `final-${unit.id}-${step.id}`,
          prompt: `True or False: ${step.statement}`,
          options: ['True', 'False'],
          correctIndex: step.correctAnswer ? 0 : 1,
          explanation: simplifyOpening(step.explanation),
          sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
        });
      }
    }
  }

  // Pass 3: Convert Fill-in-the-blank items into clean 4-option MCQs
  for (const lesson of orderedLessons) {
    for (const step of lesson.steps) {
      if (step.type === 'fill-blank') {
        const opts = uniqueStrings([step.correctAnswer, ...step.wordBank]).slice(0, 4);
        if (opts.length >= 2) {
          const rot = rotateOptions(opts, 0, pool.length + unit.unitNumber);
          pushQuestion({
            id: `final-${unit.id}-${step.id}`,
            prompt: `Fill in the blank: ${step.promptBefore}______${step.promptAfter}`,
            options: rot.options,
            correctIndex: rot.correctIndex,
            explanation: simplifyOpening(step.explanation),
            sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
          });
        }
      }
    }
  }

  // Pass 4: Convert Match-pairs into textbook term-definition MCQs
  for (const lesson of orderedLessons) {
    for (const step of lesson.steps) {
      if (step.type === 'match-pairs' && step.pairs.length >= 2) {
        step.pairs.forEach((pair, pIdx) => {
          const wrong = step.pairs
            .filter((p) => p.id !== pair.id)
            .map((p) => p.right);
          const opts = uniqueStrings([pair.right, ...wrong]).slice(0, 4);
          if (opts.length >= 2) {
            const rot = rotateOptions(opts, 0, pIdx + pool.length);
            pushQuestion({
              id: `final-${unit.id}-${step.id}-${pIdx}`,
              prompt: `In ${lesson.title}, what matches "${pair.left}"?`,
              options: rot.options,
              correctIndex: rot.correctIndex,
              explanation: `${pair.left} matches ${pair.right}. ${simplifyOpening(step.explanation)}`,
              sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
            });
          }
        });
      }
    }
  }

  // Pass 5: Generate exact textbook review MCQs from this unit's guideNotes
  const guideNotes = unit.guideNotes.filter((n) => n.term && n.detail);
  const allDetailPool = uniqueStrings([
    ...guideNotes.map((n) => n.detail),
    ...unit.lessons.map((l) => getLessonSummary(l)),
  ]);

  guideNotes.forEach((note, idx) => {
    if (pool.length >= targetCount) return;
    const wrongDetails = allDetailPool
      .filter((d) => d.toLowerCase() !== cleanText(note.detail).toLowerCase())
      .slice(0, 3);
    const opts = uniqueStrings([note.detail, ...wrongDetails]);
    if (opts.length >= 2) {
      const rot = rotateOptions(opts, 0, idx + 1);
      pushQuestion({
        id: `final-${unit.id}-gn-${idx}`,
        prompt: `According to Grade 9 ${subject} Unit ${unit.unitNumber}, what best explains "${note.term}"?`,
        options: rot.options,
        correctIndex: rot.correctIndex,
        explanation: `${note.term}: ${simplifyOpening(note.detail)}`,
        sourceLabel: `Unit ${unit.unitNumber} Key Note`,
      });
    }
  });

  // Pass 6: Generate reverse term-recognition MCQs from guideNotes + lesson titles
  const allTermPool = uniqueStrings([
    ...guideNotes.map((n) => n.term),
    ...unit.lessons.map((l) => l.title),
  ]);
  guideNotes.forEach((note, idx) => {
    if (pool.length >= targetCount) return;
    const wrongTerms = allTermPool
      .filter((t) => t.toLowerCase() !== cleanText(note.term).toLowerCase())
      .slice(0, 3);
    const opts = uniqueStrings([note.term, ...wrongTerms]);
    if (opts.length >= 2) {
      const rot = rotateOptions(opts, 0, idx + 2);
      pushQuestion({
        id: `final-${unit.id}-gnt-${idx}`,
        prompt: `Which textbook term matches this description: "${simplifyOpening(note.detail)}"?`,
        options: rot.options,
        correctIndex: rot.correctIndex,
        explanation: `That describes "${note.term}".`,
        sourceLabel: `Unit ${unit.unitNumber} Key Note`,
      });
    }
  });

  // Pass 7: Lesson summary checks from this unit
  unit.lessons.forEach((lesson, idx) => {
    if (pool.length >= targetCount) return;
    const summary = getLessonSummary(lesson);
    const wrongSums = unit.lessons
      .filter((l) => l.id !== lesson.id)
      .map((l) => getLessonSummary(l))
      .filter((s) => s.toLowerCase() !== summary.toLowerCase())
      .slice(0, 3);
    const opts = uniqueStrings([summary, ...wrongSums]);
    if (opts.length >= 2) {
      const rot = rotateOptions(opts, 0, idx + 3);
      pushQuestion({
        id: `final-${unit.id}-ls-${idx}`,
        prompt: `What is the main focus of "${lesson.title}" in Unit ${unit.unitNumber}?`,
        options: rot.options,
        correctIndex: rot.correctIndex,
        explanation: `${lesson.title} focuses on: ${simplifyOpening(summary)}`,
        sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
      });
    }
  });

  // Pass 8: Formula / Concept fact True-False derived from this unit's real concept cards
  const conceptCards = unit.lessons.flatMap((l) =>
    l.steps
      .filter((s): s is ConceptStep => s.type === 'concept' && s.body.length > 24 && !s.id.includes('-ec-'))
      .map((c) => ({lesson: l, concept: c})),
  );
  conceptCards.forEach(({lesson, concept}, idx) => {
    if (pool.length >= targetCount) return;
    const firstSent = splitSentences(concept.body)[0];
    if (!firstSent || firstSent.length < 22) return;
    pushQuestion({
      id: `final-${unit.id}-cf-${idx}`,
      prompt: `True or False: In "${lesson.title}", ${simplifyOpening(firstSent.charAt(0).toLowerCase() + firstSent.slice(1))}`,
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: `True — this comes directly from Unit ${unit.unitNumber}: ${lesson.title}.`,
      sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
    });
  });

  // Pass 9: Formula & key-point MCQs derived from remaining textbook concept cards in this unit
  const allConceptPool = unit.lessons.flatMap((l) =>
    l.steps
      .filter((s): s is ConceptStep => s.type === 'concept' && Boolean(s.callout || s.formula))
      .map((c) => ({lesson: l, concept: c})),
  );
  const allCallouts = uniqueStrings(
    allConceptPool.map(({concept}) => concept.formula || concept.callout || ''),
  );
  allConceptPool.forEach(({lesson, concept}, idx) => {
    if (pool.length >= targetCount) return;
    const targetText = cleanText(concept.formula || concept.callout);
    if (!targetText) return;
    const wrong = allCallouts.filter((t) => t.toLowerCase() !== targetText.toLowerCase()).slice(0, 3);
    const opts = uniqueStrings([targetText, ...wrong]);
    if (opts.length >= 2) {
      const rot = rotateOptions(opts, 0, idx + 4);
      pushQuestion({
        id: `final-${unit.id}-fc-${idx}`,
        prompt: `Which rule or key point belongs to "${lesson.title}" (Unit ${unit.unitNumber})?`,
        options: rot.options,
        correctIndex: rot.correctIndex,
        explanation: `${lesson.title}: ${simplifyOpening(targetText)}`,
        sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
      });
    }
  });

  // Pass 10: Cross-lesson focus check inside this unit if any very short unit still needs 1-3 items
  unit.lessons.forEach((lesson, idx) => {
    if (pool.length >= targetCount) return;
    const siblingTitles = unit.lessons
      .filter((l) => l.id !== lesson.id)
      .map((l) => l.title);
    const opts = uniqueStrings([lesson.title, ...siblingTitles]).slice(0, 4);
    if (opts.length >= 2) {
      const rot = rotateOptions(opts, 0, idx + 5);
      pushQuestion({
        id: `final-${unit.id}-lt-${idx}`,
        prompt: `Which lesson in Unit ${unit.unitNumber} teaches: "${simplifyOpening(getLessonSummary(lesson))}"?`,
        options: rot.options,
        correctIndex: rot.correctIndex,
        explanation: `That is the focus of "${lesson.title}" in Unit ${unit.unitNumber}.`,
        sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
      });
    }
  });

  return pool.slice(0, targetCount);
}
