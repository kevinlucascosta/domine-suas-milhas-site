import "server-only";

import { courseLessons, type LessonLanguage } from "@/lib/course-lessons";
import { reorderStableCourseLessonQuestion } from "@/lib/course-lesson-option-order";
import { courseLessonQuestionSetsA } from "./course-lesson-questions-a";
import { courseLessonQuestionSetsB } from "./course-lesson-questions-b";
import { courseLessonQuestionSetsC } from "./course-lesson-questions-c";

export type CourseLessonQuestion = {
  id: string;
  kind: "review" | "challenge";
  points: 5 | 10;
  correctIndex: 0 | 1 | 2 | 3;
  source: { pdf: string; page: number; additionalPages?: readonly number[] };
  translations: Record<LessonLanguage, {
    prompt: string;
    options: readonly [string, string, string, string];
    explanation: string;
  }>;
};

const sourceQuestionSets = {
  ...courseLessonQuestionSetsA,
  ...courseLessonQuestionSetsB,
  ...courseLessonQuestionSetsC,
} as unknown as Record<string, readonly CourseLessonQuestion[]>;

// Keep answer positions balanced and stable across requests/deploys. The same
// reordered option tuple and correct index are used by GET, POST, and history.
const questionSets = Object.fromEntries(
  Object.entries(sourceQuestionSets).map(([lessonId, questions]) => [
    lessonId,
    questions.map(reorderStableCourseLessonQuestion),
  ]),
) as Record<string, readonly CourseLessonQuestion[]>;

const knownLessonIds = new Set(courseLessons.map((lesson) => lesson.id));

export function getCourseLessonQuestions(lessonId: string, language: LessonLanguage) {
  if (!knownLessonIds.has(lessonId)) return null;
  const questions = questionSets[lessonId];
  if (!questions) return null;

  return {
    review: questions.filter((question) => question.kind === "review").map((question) => ({
      id: question.id,
      kind: question.kind,
      points: question.points,
      ...question.translations[language],
    })),
    challenge: questions.filter((question) => question.kind === "challenge").map((question) => ({
      id: question.id,
      kind: question.kind,
      points: question.points,
      ...question.translations[language],
    })),
  };
}

export function getCourseLessonQuestion(lessonId: string, questionId: string) {
  return questionSets[lessonId]?.find((question) => question.id === questionId) ?? null;
}

export function hasCourseLessonQuestionSet(lessonId: string) {
  return knownLessonIds.has(lessonId) && Boolean(questionSets[lessonId]?.length);
}
