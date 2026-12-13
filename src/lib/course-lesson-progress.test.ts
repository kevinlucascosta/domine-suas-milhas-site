import assert from "node:assert/strict";
import test from "node:test";
import { allCourseLessons, courseModules } from "./course-lessons";
import { getCourseLessonProgressState, getCourseModuleProgressState, isCourseMapProgressReady } from "./course-lesson-progress";

const lesson02 = allCourseLessons.find((lesson) => lesson.number === 2)!;
const lesson04 = allCourseLessons.find((lesson) => lesson.number === 4)!;

test("aulas com PDF e questões ficam disponíveis mesmo sem vídeo", () => {
  assert.ok(allCourseLessons.every((lesson) => lesson.status === "published"));
});

test("o progresso da aula é calculado pelas tentativas persistidas das quatro questões", () => {
  assert.equal(getCourseLessonProgressState(lesson02, new Set(), new Set()), "not-started");
  const partial = new Set(["review-lesson-02-01"]);
  assert.equal(getCourseLessonProgressState(lesson02, partial, new Set()), "in-progress");
  const completed = new Set([
    "review-lesson-02-01", "review-lesson-02-02",
    "challenge-lesson-02-01", "challenge-lesson-02-02",
  ]);
  assert.equal(getCourseLessonProgressState(lesson02, completed, new Set()), "completed");
});

test("um módulo só conclui quando todas as aulas estão concluídas", () => {
  const moduleLessons = allCourseLessons.filter((lesson) => lesson.moduleId === "cotidiano");
  assert.equal(moduleLessons.length, 2);
  assert.equal(getCourseModuleProgressState(moduleLessons, new Set(["review-lesson-04-01"]), new Set()), "in-progress");
  const allAttempts = new Set(moduleLessons.flatMap((lesson) => {
    const number = String(lesson.number).padStart(2, "0");
    return ["review", "challenge"].flatMap((kind) => [1, 2].map((question) => `${kind}-lesson-${number}-0${question}`));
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
