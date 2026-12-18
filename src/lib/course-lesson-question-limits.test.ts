import assert from "node:assert/strict";
import test from "node:test";
import { limitCourseLessonQuestions } from "./course-lesson-question-limits";

test("limits each question type while preserving the stable order and IDs", () => {
  const questions = [
    ...Array.from({ length: 5 }, (_, index) => ({ kind: "review" as const, id: `review-${index + 1}` })),
    ...Array.from({ length: 5 }, (_, index) => ({ kind: "challenge" as const, id: `challenge-${index + 1}` })),
  ];

  assert.deepEqual(
    limitCourseLessonQuestions(questions, { review: 3, challenge: 3 }).map(({ id }) => id),
    ["review-1", "review-2", "review-3", "challenge-1", "challenge-2", "challenge-3"],
  );
});

test("fails closed when a configured lesson count exceeds its question bank", () => {
  assert.throws(
    () => limitCourseLessonQuestions([{ kind: "review", id: "review-1" }], { review: 2, challenge: 0 }),
    /course_lesson_question_count_mismatch/,
  );
});
