import "server-only";

import type { LessonLanguage } from "@/lib/course-lessons";

export type CourseLessonReadingBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; title?: string; items: readonly string[] }
  | {
      type: "table";
      caption?: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    };

export type CourseLessonReadingPage = {
  sourcePage: number;
  title: string;
  blocks: readonly CourseLessonReadingBlock[];
};

export type CourseLessonLocalizedReading = Record<
  LessonLanguage,
  readonly CourseLessonReadingPage[]
>;
