import {
  Course,
  CurriculumUnit,
  Lesson,
  LessonStep,
  McqStep,
  TrueFalseStep,
  FillBlankStep,
} from '../types';

const TARGET_LESSONS_PER_UNIT = 6;

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildRecallStepsFromUnit(
  unit: CurriculumUnit,
  course: Course,
  lessonKey: string,
  allCourseNotes: {term: string; detail: string; unitTitle: string}[],
  allCourseSteps: LessonStep[],
): LessonStep[] {
  const seed = hashString(lessonKey);
  const steps: LessonStep[] = [];

  // Pull real MCQs, TFs, and Fill-Blanks from this unit (and sibling course units for variety if unit is short)
  const unitSteps = unit.lessons.flatMap((l) => l.steps);
  const unitMcqs = unitSteps.filter((s): s is McqStep => s.type === 'mcq');
  const unitTfs = unitSteps.filter((s): s is TrueFalseStep => s.type === 'true-false');
  const unitBlanks = unitSteps.filter((s): s is FillBlankStep => s.type === 'fill-blank');

  const courseNotesPool = allCourseNotes.length >= 3 ? allCourseNotes : [];
  const unitNotes = unit.guideNotes;

  if (lessonKey.endsWith('-x-terms')) {
    // Lesson 3: Key Terms & Formulas Match
    steps.push({
      id: `${lessonKey}-s1`,
      type: 'concept',
      kicker: `${course.shortTitle} · Unit ${unit.unitNumber} Review`,
      title: `Core Concepts: ${unit.title}`,
      body: unit.guideSummary,
      ...(unitNotes[0]
        ? {formula: unitNotes[0].detail, formulaLabel: unitNotes[0].term}
        : {}),
      tipFromPip: 'Master these exact definitions — they show up repeatedly on term and national exams!',
    });

    const pairSources: {term: string; detail: string}[] = [...unitNotes];
    for (const candidate of courseNotesPool) {
      if (pairSources.length >= 4) break;
      if (!pairSources.some((p) => p.term === candidate.term)) {
        pairSources.push({term: candidate.term, detail: candidate.detail});
      }
    }
    if (pairSources.length >= 2) {
      steps.push({
        id: `${lessonKey}-s2`,
        type: 'match-pairs',
        prompt: `Match each ${course.subject} term to its definition or formula`,
        pairs: pairSources.slice(0, 4).map((p, i) => ({
          id: `${lessonKey}-mp-${i}`,
          left: p.term,
          right: p.detail.length > 52 ? `${p.detail.slice(0, 49)}…` : p.detail,
        })),
        explanation: `Reviewing ${unit.title} definitions side-by-side locks them into long-term memory.`,
      });
    }

    if (unitNotes.length >= 1) {
      const target = unitNotes[0];
      const distractors = courseNotesPool
        .map((n) => n.term)
        .filter((t) => t !== target.term)
        .slice(0, 3);
      if (distractors.length >= 2) {
        const rawOpts = [target.term, ...distractors];
        const shuffled = shuffleWithSeed(rawOpts, seed + 7);
        steps.push({
          id: `${lessonKey}-s3`,
          type: 'mcq',
          prompt: `Which term best matches: “${target.detail}”`,
          options: shuffled,
          correctIndex: shuffled.indexOf(target.term),
          explanation: `${target.term}: ${target.detail}`,
        });
      }
    }
    return steps;
  }

  if (lessonKey.endsWith('-x-recall')) {
    // Lesson 4: Active Recall Practice (flipped MCQ + TF)
    if (unitNotes.length >= 1) {
      const pick = unitNotes[unitNotes.length > 1 ? 1 : 0];
      const distractors = courseNotesPool
        .map((n) => n.detail)
        .filter((d) => d !== pick.detail)
        .slice(0, 3);
      if (distractors.length >= 2) {
        const opts = shuffleWithSeed([pick.detail, ...distractors], seed + 13);
        steps.push({
          id: `${lessonKey}-s1`,
          type: 'mcq',
          prompt: `In ${unit.title}, which statement accurately describes “${pick.term}”?`,
          options: opts.map((o) => (o.length > 78 ? `${o.slice(0, 75)}…` : o)),
          correctIndex: opts.indexOf(pick.detail),
          explanation: `${pick.term} — ${pick.detail}`,
        });
      }
    }

    if (unitTfs[0]) {
      steps.push({
        id: `${lessonKey}-s2`,
        type: 'true-false',
        statement: unitTfs[0].statement,
        correctAnswer: unitTfs[0].correctAnswer,
        explanation: unitTfs[0].explanation,
      });
    } else {
      steps.push({
        id: `${lessonKey}-s2`,
        type: 'true-false',
        statement: `${unit.title} is part of Grade ${course.grade} ${course.subject}: ${unit.guideSummary}`,
        correctAnswer: true,
        explanation: unit.guideSummary,
      });
    }

    if (unitBlanks[0]) {
      steps.push({
        id: `${lessonKey}-s3`,
        type: 'fill-blank',
        promptBefore: unitBlanks[0].promptBefore,
        promptAfter: unitBlanks[0].promptAfter,
        wordBank: shuffleWithSeed(unitBlanks[0].wordBank, seed + 19),
        correctAnswer: unitBlanks[0].correctAnswer,
        explanation: unitBlanks[0].explanation,
      });
    }
    return steps;
  }

  if (lessonKey.endsWith('-x-drill')) {
    // Lesson 5: Exam Speed Drill (shuffled unit & sibling MCQs + fill-blank)
    const siblingMcqs = allCourseSteps.filter(
      (s): s is McqStep => s.type === 'mcq' && !unitMcqs.some((m) => m.id === s.id),
    );
    const orderedMcqs = [...unitMcqs, ...shuffleWithSeed(siblingMcqs, seed + 23)].slice(0, 2);

    orderedMcqs.forEach((m, idx) => {
      const correctText = m.options[m.correctIndex];
      const shuffledOpts = shuffleWithSeed(m.options, seed + idx * 17 + 3);
      steps.push({
        id: `${lessonKey}-mcq-${idx}`,
        type: 'mcq',
        prompt: m.prompt,
        hint: idx === 0 ? `Quick drill · ${unit.title}` : `Cross-unit review · Grade ${course.grade} ${course.subject}`,
        options: shuffledOpts,
        correctIndex: shuffledOpts.indexOf(correctText),
        explanation: m.explanation,
      });
    });

    const fallbackBlank =
      unitBlanks[0] ??
      allCourseSteps.find((s): s is FillBlankStep => s.type === 'fill-blank');
    if (fallbackBlank) {
      steps.push({
        id: `${lessonKey}-fb`,
        type: 'fill-blank',
        promptBefore: fallbackBlank.promptBefore,
        promptAfter: fallbackBlank.promptAfter,
        wordBank: shuffleWithSeed(fallbackBlank.wordBank, seed + 31),
        correctAnswer: fallbackBlank.correctAnswer,
        explanation: fallbackBlank.explanation,
      });
    }
    return steps;
  }

  // Lesson 6: Unit Boss Checkpoint
  steps.push({
    id: `${lessonKey}-intro`,
    type: 'concept',
    kicker: `Unit ${unit.unitNumber} Boss Challenge`,
    title: `Prove Mastery: ${unit.title}`,
    body: `Complete this final checkpoint combining key ideas from ${unit.title} and Grade ${course.grade} ${course.subject} to earn bonus XP!`,
    tipFromPip: 'Slow down, read every word, and double-check units and signs!',
  });

  if (unitMcqs[0]) {
    const m = unitMcqs[0];
    const correctText = m.options[m.correctIndex];
    const shuffledOpts = shuffleWithSeed(m.options, seed + 41);
    steps.push({
      id: `${lessonKey}-m1`,
      type: 'mcq',
      prompt: m.prompt,
      options: shuffledOpts,
      correctIndex: shuffledOpts.indexOf(correctText),
      explanation: m.explanation,
    });
  }

  const pairItems = [...unitNotes];
  for (const cand of courseNotesPool) {
    if (pairItems.length >= 3) break;
    if (!pairItems.some((p) => p.term === cand.term)) {
      pairItems.push({term: cand.term, detail: cand.detail});
    }
  }
  if (pairItems.length >= 2) {
    steps.push({
      id: `${lessonKey}-mp`,
      type: 'match-pairs',
      prompt: `Boss Match: ${course.subject} Unit ${unit.unitNumber}`,
      pairs: pairItems.slice(0, 3).map((p, i) => ({
        id: `${lessonKey}-bmp-${i}`,
        left: p.term,
        right: p.detail.length > 52 ? `${p.detail.slice(0, 49)}…` : p.detail,
      })),
      explanation: `Strong recall across ${unit.title}!`,
    });
  }

  const bossTf =
    unitTfs[0] ??
    allCourseSteps.find((s): s is TrueFalseStep => s.type === 'true-false');
  if (bossTf) {
    steps.push({
      id: `${lessonKey}-tf`,
      type: 'true-false',
      statement: bossTf.statement,
      correctAnswer: bossTf.correctAnswer,
      explanation: bossTf.explanation,
    });
  }

  const siblingBlank =
    unitBlanks[0] ??
    allCourseSteps.find((s): s is FillBlankStep => s.type === 'fill-blank');
  if (siblingBlank) {
    steps.push({
      id: `${lessonKey}-fb`,
      type: 'fill-blank',
      promptBefore: siblingBlank.promptBefore,
      promptAfter: siblingBlank.promptAfter,
      wordBank: shuffleWithSeed(siblingBlank.wordBank, seed + 53),
      correctAnswer: siblingBlank.correctAnswer,
      explanation: siblingBlank.explanation,
    });
  }

  return steps;
}

export function expandCourseUnitsToFullDepth(course: Course): Course {
  const allCourseNotes = course.units.flatMap((u) =>
    u.guideNotes.map((n) => ({...n, unitTitle: u.title})),
  );
  const allCourseSteps = course.units.flatMap((u) => u.lessons.flatMap((l) => l.steps));

  return {
    ...course,
    units: course.units.map((unit) => {
      if (unit.lessons.length >= TARGET_LESSONS_PER_UNIT) return unit;

      const added: Lesson[] = [];
      const templates: Array<{
        suffix: string;
        title: string;
        shortLabel: string;
        xp: number;
        durationMin: number;
        kind: Lesson['kind'];
      }> = [
        {
          suffix: 'x-terms',
          title: 'Key Terms & Formulas',
          shortLabel: 'Terms',
          xp: 25,
          durationMin: 4,
          kind: 'lesson',
        },
        {
          suffix: 'x-recall',
          title: 'Active Recall Practice',
          shortLabel: 'Recall',
          xp: 25,
          durationMin: 4,
          kind: 'practice',
        },
        {
          suffix: 'x-drill',
          title: 'Exam Speed Drill',
          shortLabel: 'Drill',
          xp: 30,
          durationMin: 4,
          kind: 'practice',
        },
        {
          suffix: 'x-boss',
          title: `Unit ${unit.unitNumber} Mastery Boss`,
          shortLabel: 'Boss',
          xp: 40,
          durationMin: 5,
          kind: 'boss',
        },
      ];

      // Add extra practice lessons until we reach TARGET_LESSONS_PER_UNIT
      const needed = TARGET_LESSONS_PER_UNIT - unit.lessons.length;
      const picked =
        needed >= templates.length
          ? templates
          : templates.slice(templates.length - needed);

      for (const tpl of picked) {
        const lessonId = `${unit.id}-${tpl.suffix}`;
        const steps = buildRecallStepsFromUnit(
          unit,
          course,
          lessonId,
          allCourseNotes,
          allCourseSteps,
        );
        if (steps.length > 0) {
          added.push({
            id: lessonId,
            title: tpl.title,
            shortLabel: tpl.shortLabel,
            xp: tpl.xp,
            durationMin: tpl.durationMin,
            kind: tpl.kind,
            steps,
          });
        }
      }

      // If unit started with only 1 lesson, add a quick bonus warm-up so every unit reaches 6 full lessons
      if (unit.lessons.length + added.length < TARGET_LESSONS_PER_UNIT) {
        const warmId = `${unit.id}-x-warm`;
        const extraSteps = buildRecallStepsFromUnit(
          unit,
          course,
          `${unit.id}-x-drill`,
          allCourseNotes,
          allCourseSteps,
        ).map((s, idx) => ({...s, id: `${warmId}-s${idx}`}));
        added.unshift({
          id: warmId,
          title: 'Quick Concept Warm-Up',
          shortLabel: 'Warm-Up',
          xp: 20,
          durationMin: 3,
          kind: 'lesson',
          steps: extraSteps,
        });
      }

      return {
        ...unit,
        lessons: [...unit.lessons, ...added],
      };
    }),
  };
}
