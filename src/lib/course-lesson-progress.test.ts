import assert from "node:assert/strict";
import test from "node:test";
import { allCourseLessons, courseLessonQuestionCounts, courseModules, foundationLesson01 } from "./course-lessons";
import { getCourseLessonProgressState, getCourseModuleProgressState, isCourseMapProgressReady } from "./course-lesson-progress";
import { lesson01ChallengeQuestions, lesson01ReviewQuestions } from "./lesson-01-content";

const lesson02 = allCourseLessons.find((lesson) => lesson.number === 2)!;
const lesson04 = allCourseLessons.find((lesson) => lesson.number === 4)!;

test("aulas com PDF e questões ficam disponíveis mesmo sem vídeo", () => {
  assert.ok(allCourseLessons.every((lesson) => lesson.status === "published"));
});

test("a aula só fica concluída depois de todas as questões respondidas", () => {
  assert.equal(getCourseLessonProgressState(lesson02, new Set(), new Set()), "not-started");
  const partial = new Set(["review-lesson-02-01"]);
  assert.equal(getCourseLessonProgressState(lesson02, partial, new Set()), "in-progress");
  const fourAnswers = new Set(Array.from({ length: 4 }, (_, index) => `review-lesson-02-${String(index + 1).padStart(2, "0")}`));
  assert.equal(getCourseLessonProgressState(lesson02, fourAnswers, new Set()), "in-progress");
  const completed = new Set(Array.from({ length: 20 }, (_, index) =>
    `${index < 10 ? "review" : "challenge"}-lesson-02-${String((index % 10) + 1).padStart(2, "0")}`,
  ));
  assert.equal(getCourseLessonProgressState(lesson02, completed, new Set()), "completed");
});

test("as contagens de questões cobrem as 16 aulas e a Aula 04 mantém seis questões", () => {
  assert.equal(allCourseLessons.length, 16);
  assert.equal(Object.keys(courseLessonQuestionCounts).length, allCourseLessons.length);
  assert.ok(allCourseLessons.every((lesson) => courseLessonQuestionCounts[lesson.number]));
  assert.equal(courseLessonQuestionCounts[4].review, 3);
  assert.equal(courseLessonQuestionCounts[4].challenge, 3);
  assert.equal(courseLessonQuestionCounts[4].review + courseLessonQuestionCounts[4].challenge, 6);
  assert.equal(courseLessonQuestionCounts[2].review + courseLessonQuestionCounts[2].challenge, 20);
  assert.equal(lesson01ReviewQuestions.length, courseLessonQuestionCounts[1].review);
  assert.equal(lesson01ChallengeQuestions.length, courseLessonQuestionCounts[1].challenge);
});

test("a Aula 01 também só conclui após as 20 questões", () => {
  const allQuestions = [...lesson01ReviewQuestions, ...lesson01ChallengeQuestions];
  const nineteenAnswers = new Set(allQuestions.slice(0, 19).map((question) => question.id));
  const allAnswers = new Set(allQuestions.map((question) => question.id));
  assert.equal(getCourseLessonProgressState(foundationLesson01, nineteenAnswers, new Set()), "in-progress");
  assert.equal(getCourseLessonProgressState(foundationLesson01, allAnswers, new Set()), "completed");
});

test("a Aula 04 não é concluída com quatro respostas, mas é com as seis disponíveis", () => {
  const fourAnswers = new Set([
    "review-lesson-04-01", "review-lesson-04-02",
    "challenge-lesson-04-01", "challenge-lesson-04-02",
  ]);
  assert.equal(getCourseLessonProgressState(lesson04, fourAnswers, new Set()), "in-progress");
  const allAnswers = new Set(Array.from({ length: 6 }, (_, index) =>
    `${index < 3 ? "review" : "challenge"}-lesson-04-${String((index % 3) + 1).padStart(2, "0")}`,
  ));
  assert.equal(getCourseLessonProgressState(lesson04, allAnswers, new Set()), "completed");
});

test("um módulo só conclui quando todas as aulas estão concluídas", () => {
  const moduleLessons = allCourseLessons.filter((lesson) => lesson.moduleId === "cotidiano");
  assert.equal(moduleLessons.length, 2);
  assert.equal(getCourseModuleProgressState(moduleLessons, new Set(["review-lesson-04-01"]), new Set()), "in-progress");
  const allAttempts = new Set(moduleLessons.flatMap((lesson) => {
    const number = String(lesson.number).padStart(2, "0");
    const counts = courseLessonQuestionCounts[lesson.number];
    return (["review", "challenge"] as const).flatMap((kind) => {
      const count = counts[kind];
      return Array.from({ length: count }, (_, index) => `${kind}-lesson-${number}-${String(index + 1).padStart(2, "0")}`);
    });
  }));
  assert.equal(getCourseModuleProgressState(moduleLessons, allAttempts, new Set()), "completed");
});

test("o módulo sem aulas não é apresentado como concluído nem em andamento", () => {
  assert.equal(getCourseModuleProgressState([], new Set(), new Set()), "unavailable");
  assert.equal(courseModules.length, 9);
});

test("os filtros só usam dados carregados para a conta atual", () => {
  assert.equal(isCourseMapProgressReady("user-a", "user-a", "user-a", "ready", "ready", true), true);
  assert.equal(isCourseMapProgressReady("user-b", "user-a", "user-a", "ready", "ready", true), false);
  assert.equal(isCourseMapProgressReady(null, null, null, "ready", "ready", true), false);
  assert.equal(isCourseMapProgressReady("user-a", "user-a", null, "ready", "loading", false), false);
});
