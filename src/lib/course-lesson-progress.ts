import type { CourseLesson, CourseLessonProgressState } from "./course-lessons";

const LESSON_QUESTION_COUNT = 4;

export function isCourseMapProgressReady(
  authenticatedUserId: string | null,
  attemptsUserId: string | null,
  missionCompletionsUserId: string | null,
  attemptsState: "loading" | "ready" | "unavailable",
  missionsState: "loading" | "ready" | "unavailable",
  missionsLoaded: boolean,
): boolean {
  return Boolean(
    authenticatedUserId &&
    attemptsUserId === authenticatedUserId &&
    missionCompletionsUserId === authenticatedUserId &&
    attemptsState === "ready" &&
    missionsState === "ready" &&
    missionsLoaded,
  );
}

export function getCourseLessonProgressState(
  lesson: Pick<CourseLesson, "id" | "number" | "status">,
  answeredQuestionIds: ReadonlySet<string>,
  completedLessonIds: ReadonlySet<string>,
): CourseLessonProgressState {
  if (lesson.status !== "published") return "unavailable";
  if (completedLessonIds.has(lesson.id)) return "completed";

  const lessonQuestionIds = lesson.number === 1
    ? [...answeredQuestionIds].filter((id) => /^(review|challenge)-(milhas|programas)-\d{2}$/.test(id))
    : [...answeredQuestionIds].filter((id) => id.includes(`-lesson-${String(lesson.number).padStart(2, "0")}-`));

  if (lesson.number > 1 && lessonQuestionIds.length >= LESSON_QUESTION_COUNT) {
    return "completed";
  }
  if (lessonQuestionIds.length > 0) return "in-progress";
  return "not-started";
}

export function getCourseModuleProgressState(
  lessons: readonly Pick<CourseLesson, "id" | "number" | "status">[],
  answeredQuestionIds: ReadonlySet<string>,
  completedLessonIds: ReadonlySet<string>,
): CourseLessonProgressState {
  const states = lessons.map((lesson) =>
    getCourseLessonProgressState(lesson, answeredQuestionIds, completedLessonIds),
  );
  const availableStates = states.filter((state) => state !== "unavailable");
  if (availableStates.length === 0) return "unavailable";
  if (availableStates.every((state) => state === "completed")) return "completed";
  if (availableStates.some((state) => state === "in-progress" || state === "completed")) {
    return "in-progress";
  }
  return "not-started";
}
