import {Course, ExamSet} from '../types';

/**
 * Merges built-in courses with Firestore custom courses.
 * Custom courses with the same `id` override the built-in course cleanly (zero duplicates).
 */
export function mergeCoursesById(base: Course[], custom: Course[]): Course[] {
  const byId = new Map<string, Course>();
  for (const c of base) {
    byId.set(c.id, c);
  }
  for (const c of custom) {
    if (c && c.id) {
      byId.set(c.id, c);
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => a.grade - b.grade || a.subject.localeCompare(b.subject),
  );
}

/**
 * Merges built-in exam sets with Firestore custom exam sets.
 * Custom exams with the same `id` override the built-in exam cleanly (zero duplicates).
 */
export function mergeExamsById(base: ExamSet[], custom: ExamSet[]): ExamSet[] {
  const byId = new Map<string, ExamSet>();
  for (const e of base) {
    byId.set(e.id, e);
  }
  for (const e of custom) {
    if (e && e.id) {
      byId.set(e.id, e);
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => a.grade - b.grade || a.subject.localeCompare(b.subject) || a.title.localeCompare(b.title),
  );
}
