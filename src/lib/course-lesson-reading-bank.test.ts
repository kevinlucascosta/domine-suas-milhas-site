import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { courseLessons, type LessonLanguage } from "./course-lessons";
import { getCourseLessonReading, hasCourseLessonReading } from "./server/course-lesson-reading-bank";

const languages: readonly LessonLanguage[] = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"];
const expectedPagesByLesson: Readonly<Record<number, number>> = {
  2: 1,
  3: 3,
  4: 1,
  5: 4,
  6: 3,
  7: 8,
  8: 2,
  9: 5,
  10: 4,
  11: 4,
  12: 4,
  13: 4,
  14: 2,
  15: 3,
  16: 6,
};
const root = process.cwd();
const readingRoute = readFileSync(resolve(root, "src/app/api/course-lessons/[lessonId]/reading/route.ts"), "utf8");
const readerComponent = readFileSync(resolve(root, "src/components/study-document-reader.tsx"), "utf8");

test("todas as aulas 02–16 têm leitura paginada e completa nos seis idiomas", () => {
  assert.equal(courseLessons.length, 15);
  for (const lesson of courseLessons) {
    assert.equal(hasCourseLessonReading(lesson.id), true, `leitura ausente: ${lesson.id}`);
    for (const language of languages) {
      const pages = getCourseLessonReading(lesson.id, language);
      assert.ok(pages, `locale ${language} ausente: ${lesson.id}`);
      assert.equal(pages.length, expectedPagesByLesson[lesson.number], `número de páginas divergente: ${lesson.id}/${language}`);
      assert.deepEqual(pages.map((page) => page.sourcePage), pages.map((_, index) => index + 1));
      for (const page of pages) {
        assert.ok(page.title.trim(), `título vazio: ${lesson.id}/${language}/${page.sourcePage}`);
        assert.ok(page.blocks.length > 0, `página vazia: ${lesson.id}/${language}/${page.sourcePage}`);
        for (const block of page.blocks) {
          if (block.type === "paragraph") assert.ok(block.text.trim());
          if (block.type === "list") assert.ok(block.items.length > 0 && block.items.every((item) => item.trim()));
          if (block.type === "table") {
            assert.ok(block.headers.length > 0);
            assert.ok(block.rows.every((row) => row.length === block.headers.length));
          }
        }
      }
    }
  }
});

test("a leitura não existe para identificadores fora do catálogo", () => {
  assert.equal(hasCourseLessonReading("lesson-not-in-catalog"), false);
  assert.equal(getCourseLessonReading("lesson-not-in-catalog", "pt-BR"), null);
});

test("o material traduzido sai somente por rota autenticada e não entra no bundle do leitor", () => {
  assert.match(readingRoute, /auth\.getClaims\(\)/);
  assert.match(readingRoute, /from\("entitlements"\)/);
  assert.match(readingRoute, /eq\("status", "active"\)/);
  assert.match(readingRoute, /expires_at\.gt\./);
  assert.match(readingRoute, /Cache-Control.*private, no-store/);
  assert.doesNotMatch(readerComponent, /course-lesson-reading-content-[abc]|course-lesson-reading-bank/);
  assert.match(readerComponent, /if \(!catalogLessonId \|\| !languageReady\) return/);
  assert.match(readerComponent, /readingStatus === "unauthorized"/);
  assert.match(readerComponent, /readingStatus === "forbidden"/);
});
