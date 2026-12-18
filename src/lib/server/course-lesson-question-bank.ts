import "server-only";

import { courseLessonQuestionCounts, courseLessons, type LessonLanguage } from "@/lib/course-lessons";
import { limitCourseLessonQuestions } from "@/lib/course-lesson-question-limits";
import { reorderStableCourseLessonQuestion } from "@/lib/course-lesson-option-order";
import { courseLessonQuestionSetsA } from "./course-lesson-questions-a";
import { courseLessonQuestionSetsB } from "./course-lesson-questions-b";
import { courseLessonQuestionSetsC } from "./course-lesson-questions-c";
import { courseLessonQuestionSetsExtraA } from "./course-lesson-questions-extra-a";
import { courseLessonQuestionSetsExtraB } from "./course-lesson-questions-extra-b";
import { courseLessonQuestionSetsExtraC } from "./course-lesson-questions-extra-c";
import { courseLessonQuestionSetsExtraD } from "./course-lesson-questions-extra-d";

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

const baseQuestionSets = {
  ...courseLessonQuestionSetsA,
  ...courseLessonQuestionSetsB,
  ...courseLessonQuestionSetsC,
} as unknown as Record<string, readonly CourseLessonQuestion[]>;
const supplementalQuestionSets = {
  ...courseLessonQuestionSetsExtraA,
  ...courseLessonQuestionSetsExtraB,
  ...courseLessonQuestionSetsExtraC,
  ...courseLessonQuestionSetsExtraD,
} as unknown as Record<string, readonly CourseLessonQuestion[]>;

for (const lessonId of Object.keys(supplementalQuestionSets)) {
  if (!baseQuestionSets[lessonId]) {
    throw new Error(`Supplemental questions reference unknown lesson: ${lessonId}`);
  }
}

const sourceQuestionSets = Object.fromEntries(
  Object.entries(baseQuestionSets).map(([lessonId, questions]) => [
    lessonId,
    [...questions, ...(supplementalQuestionSets[lessonId] ?? [])],
  ]),
) as Record<string, readonly CourseLessonQuestion[]>;

// Keep answer positions balanced and stable across requests/deploys. The same
// reordered option tuple and correct index are used by GET, POST, and history.
const questionSets = Object.fromEntries(
  Object.entries(sourceQuestionSets).map(([lessonId, questions]) => [
    lessonId,
    questionsWithinLessonLimits(lessonId, questions).map(reorderStableCourseLessonQuestion),
  ]),
) as Record<string, readonly CourseLessonQuestion[]>;

const knownLessonIds = new Set(courseLessons.map((lesson) => lesson.id));

function questionsWithinLessonLimits(lessonId: string, questions: readonly CourseLessonQuestion[]) {
  const lesson = courseLessons.find((candidate) => candidate.id === lessonId);
  if (!lesson) throw new Error(`Question set references unknown lesson: ${lessonId}`);
  const limit = courseLessonQuestionCounts[lesson.number];
  if (!limit) throw new Error(`Question count is missing for lesson: ${lessonId}`);

  try {
    return limitCourseLessonQuestions(questions, limit);
  } catch {
    throw new Error(`Question bank does not meet configured counts for lesson: ${lessonId}`);
  }
}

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
