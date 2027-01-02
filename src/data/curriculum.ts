import {Course} from '../types';
import {GRADE_9_BIOLOGY_TEXTBOOK} from './grade9BiologyTextbook';
import {GRADE_9_CHEMISTRY_TEXTBOOK} from './grade9ChemistryTextbook';
import {GRADE_9_ENGLISH_TEXTBOOK} from './grade9EnglishTextbook';
import {GRADE_9_GEOGRAPHY_TEXTBOOK} from './grade9GeographyTextbook';
import {GRADE_9_HISTORY_TEXTBOOK} from './grade9HistoryTextbook';
import {GRADE_9_MATH_TEXTBOOK} from './grade9MathTextbook';
import {GRADE_9_PHYSICS_TEXTBOOK} from './grade9PhysicsTextbook';
import {enrichCourse} from './lessonEnricher';

// Only include the 7 Grade 9 subjects whose official MoE textbooks were uploaded.
export const COURSES: Course[] = [
  GRADE_9_BIOLOGY_TEXTBOOK,
  GRADE_9_CHEMISTRY_TEXTBOOK,
  GRADE_9_ENGLISH_TEXTBOOK,
  GRADE_9_GEOGRAPHY_TEXTBOOK,
  GRADE_9_HISTORY_TEXTBOOK,
  GRADE_9_MATH_TEXTBOOK,
  GRADE_9_PHYSICS_TEXTBOOK,
]
  .map(enrichCourse)
  .sort((a, b) => a.grade - b.grade || a.subject.localeCompare(b.subject));

export function getCourseById(id: string): Course {
  return COURSES.find((c) => c.id === id) ?? COURSES[0];
}
