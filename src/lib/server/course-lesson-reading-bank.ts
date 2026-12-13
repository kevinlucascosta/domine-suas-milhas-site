import "server-only";

import { courseLessons, type LessonLanguage } from "@/lib/course-lessons";
import { courseLessonReadingContentA } from "./course-lesson-reading-content-a";
import { courseLessonReadingContentB } from "./course-lesson-reading-content-b";
import { courseLessonReadingContentC } from "./course-lesson-reading-content-c";
import type { CourseLessonLocalizedReading } from "./course-lesson-reading-types";

const readingContent = {
  ...courseLessonReadingContentA,
  ...courseLessonReadingContentB,
  ...courseLessonReadingContentC,
} as Record<string, CourseLessonLocalizedReading>;

const knownLessonIds = new Set(courseLessons.map((lesson) => lesson.id));

export function getCourseLessonReading(lessonId: string, language: LessonLanguage) {
  if (!knownLessonIds.has(lessonId)) return null;
  return readingContent[lessonId]?.[language] ?? null;
}

export function hasCourseLessonReading(lessonId: string) {
  return knownLessonIds.has(lessonId) && Boolean(readingContent[lessonId]);
}
