import assert from "node:assert/strict";
import test from "node:test";
import { getStableCourseLessonOptionOrder, reorderStableCourseLessonQuestion } from "./course-lesson-option-order";

test("distribui as respostas corretas sem viés e mantém a ordem estável", () => {
  const correctPositions = [0, 0, 0, 0];
  for (let lesson = 2; lesson <= 16; lesson += 1) {
    const lessonNumber = String(lesson).padStart(2, "0");
    for (const [kind, number] of [
      ["review", "01"],
      ["review", "02"],
      ["challenge", "01"],
      ["challenge", "02"],
    ]) {
      const id = `${kind}-lesson-${lessonNumber}-${number}`;
      const first = getStableCourseLessonOptionOrder(id, 0);
      const second = getStableCourseLessonOptionOrder(id, 0);
      assert.deepEqual(first, second);
      assert.deepEqual([...first.order].sort(), [0, 1, 2, 3]);
      assert.equal(first.order[first.correctIndex], 0);
      correctPositions[first.correctIndex] += 1;
    }
  }

  assert.ok(correctPositions.every((count) => count >= 12 && count <= 18));
  assert.ok(correctPositions.some((count) => count > 0));
  assert.ok(correctPositions.filter((count) => count > 0).length > 1);
});

test("reordena opções junto com todas as traduções e preserva o gabarito", () => {
  const source = {
    id: "review-lesson-02-01",
    correctIndex: 0 as const,
    translations: {
      "pt-BR": { options: ["certa", "errada 1", "errada 2", "errada 3"] as const },
      en: { options: ["correct", "wrong 1", "wrong 2", "wrong 3"] as const },
      "pt-PT": { options: ["certa pt", "errada pt 1", "errada pt 2", "errada pt 3"] as const },
      es: { options: ["correcta", "incorrecta 1", "incorrecta 2", "incorrecta 3"] as const },
      ja: { options: ["正解", "不正解1", "不正解2", "不正解3"] as const },
      zh: { options: ["正确", "错误1", "错误2", "错误3"] as const },
    },
  };
  const reordered = reorderStableCourseLessonQuestion(source);
  assert.equal(reordered.translations["pt-BR"].options[reordered.correctIndex], "certa");
  assert.equal(reordered.translations.en.options[reordered.correctIndex], "correct");
  assert.equal(reordered.translations["pt-PT"].options[reordered.correctIndex], "certa pt");
  assert.equal(reordered.translations.es.options[reordered.correctIndex], "correcta");
  assert.equal(reordered.translations.ja.options[reordered.correctIndex], "正解");
  assert.equal(reordered.translations.zh.options[reordered.correctIndex], "正确");
  assert.equal(new Set(reordered.translations.en.options).size, 4);
});
