import type { LessonLanguage } from "@/lib/course-lessons";
import { courseLessonObjectivesA } from "./course-lesson-objectives-a";
import { courseLessonObjectivesB } from "./course-lesson-objectives-b";
import { courseLessonObjectivesC } from "./course-lesson-objectives-c";

type LocalizedObjectives = Record<LessonLanguage, readonly string[]>;
type ObjectivesByLesson = Record<string, LocalizedObjectives>;

const languages: readonly LessonLanguage[] = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"];

function normalizeLanguageFirstObjectives(
  input: Record<LessonLanguage, Record<string, readonly string[]>>,
): ObjectivesByLesson {
  const result: ObjectivesByLesson = {};
  for (const lessonId of Object.keys(input["pt-BR"])) {
    result[lessonId] = Object.fromEntries(
      languages.map((language) => [language, input[language][lessonId] ?? []]),
    ) as LocalizedObjectives;
  }
  return result;
}

export const courseLessonObjectives: ObjectivesByLesson = {
  ...normalizeLanguageFirstObjectives(courseLessonObjectivesA),
  ...courseLessonObjectivesB,
  ...courseLessonObjectivesC,
};

export function getCourseLessonObjectives(lessonId: string, language: LessonLanguage) {
  return courseLessonObjectives[lessonId]?.[language] ?? [];
}
