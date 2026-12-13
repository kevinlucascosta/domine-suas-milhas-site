import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolve } from "node:path";
import { courseLessons } from "./course-lessons";

const root = process.cwd();
const catalog = readFileSync(resolve(root, "src/lib/course-lessons.ts"), "utf8");
const bankFiles = ["a", "b", "c"].map((part) => readFileSync(
  resolve(root, `src/lib/server/course-lesson-questions-${part}.ts`),
  "utf8",
));
const route = readFileSync(resolve(root, "src/app/api/course-lessons/[lessonId]/questions/route.ts"), "utf8");
const migration = readFileSync(resolve(root, "supabase/migrations/20261213000000_course_lesson_question_xp.sql"), "utf8");
const component = readFileSync(resolve(root, "src/components/learning-site.tsx"), "utf8");
const questionBank = readFileSync(resolve(root, "src/lib/server/course-lesson-question-bank.ts"), "utf8");

test("cada aula nova tem um banco de questões separado e sem IDs duplicados", () => {
  const lessonIds = [...catalog.matchAll(/\{ id: "(lesson-\d{2}-[^"]+)"/g)].map((match) => match[1]);
  const setIds = bankFiles.flatMap((file) => [...file.matchAll(/^\s*"(lesson-\d{2}-[^"]+)": \[/gm)].map((match) => match[1]));
  const questionIds = bankFiles.flatMap((file) => [
    ...file.matchAll(/question\("((?:review|challenge)-lesson-\d{2}-\d{2})"/g),
    ...file.matchAll(/id: "((?:review|challenge)-lesson-\d{2}-\d{2})"/g),
  ]).map((match) => match[1]);

  assert.equal(lessonIds.length, 15);
  assert.deepEqual([...setIds].sort(), [...lessonIds].sort());
  assert.equal(questionIds.length, 60);
  assert.equal(new Set(questionIds).size, questionIds.length);
  for (const file of bankFiles) {
    const entries = [...file.matchAll(/^\s*"(lesson-\d{2}-[^"]+)": \[/gm)];
    for (let index = 0; index < entries.length; index += 1) {
      const lessonId = entries[index][1];
      const lesson = courseLessons.find((item) => item.id === lessonId);
      assert.ok(lesson, `banco sem aula correspondente: ${lessonId}`);
      const blockStart = entries[index].index ?? 0;
      const blockEnd = entries[index + 1]?.index ?? file.length;
      const questionBlock = file.slice(blockStart, blockEnd);
      const questionNumbers = [...questionBlock.matchAll(/(?:question\("|id: ")(?:review|challenge)-lesson-(\d{2})-\d{2}"/g)];
      assert.ok(questionNumbers.length > 0, `sem perguntas: ${lessonId}`);
      assert.ok(questionNumbers.every((match) => Number(match[1]) === lesson.number), `número da questão não confere: ${lessonId}`);
      const sourcePdfs = [...questionBlock.matchAll(/(?:source:\s*\{\s*pdf:\s*"([^"]+)"|question\("[^"]+",\s*"(?:review|challenge)",\s*\d+,\s*\d+,\s*"([^"]+)")/g)]
        .map((match) => match[1] ?? match[2]);
      assert.ok(sourcePdfs.length > 0, `sem fonte PDF: ${lessonId}`);
      assert.deepEqual([...new Set(sourcePdfs)], [`${lesson.materialKey}.pdf`], `PDF da questão não confere: ${lessonId}`);
    }
  }
  for (const file of bankFiles) {
    const fileQuestionCount = [
      ...file.matchAll(/question\("((?:review|challenge)-lesson-\d{2}-\d{2})"/g),
      ...file.matchAll(/id: "((?:review|challenge)-lesson-\d{2}-\d{2})"/g),
    ].length;
    assert.equal((file.match(/"pt-BR": \{/g) ?? []).length, fileQuestionCount);
    assert.equal((file.match(/\ben: \{/g) ?? []).length, fileQuestionCount);
    assert.equal((file.match(/"pt-PT": \{/g) ?? []).length, fileQuestionCount);
    assert.equal((file.match(/\bes: \{/g) ?? []).length, fileQuestionCount);
    assert.equal((file.match(/\bja: \{/g) ?? []).length, fileQuestionCount);
    assert.equal((file.match(/\bzh: \{/g) ?? []).length, fileQuestionCount);
  }
});

test("questões que comparam conteúdo de várias páginas citam todas as páginas de apoio", () => {
  assert.match(bankFiles[0], /"review-lesson-08-01": \[2\]/);
  assert.match(
    bankFiles[1],
    /id: "review-lesson-13-01",[\s\S]*?source: \{ pdf: "contas-globais\.pdf", page: 1, additionalPages: \[2, 3\] \}/,
  );
  assert.match(
    bankFiles[2],
    /id: "review-lesson-16-02",[\s\S]*?source: \{ pdf: "tabela-fixa\.pdf", page: 1, additionalPages: \[2, 3\] \}/,
  );
});

test("a API autentica aluno e evita enviar o gabarito antes da resposta", () => {
  assert.match(route, /auth\.getClaims\(\)/);
  assert.match(route, /from\("entitlements"\)/);
  assert.match(route, /isTrustedRequestOrigin\(request\)/);
  assert.match(route, /createServiceRoleClient\(\)\.rpc\("record_course_lesson_question_attempt"/);
  assert.match(route, /correctIndex: answer\?\.correctIndex/);
  assert.match(route, /correctIndex: question\.correctIndex/);
  assert.match(route, /Cache-Control.*private, no-store/);
  assert.match(questionBank, /questions\.map\(reorderStableCourseLessonQuestion\)/);
});

test("o XP de aulas novas fica isolado da Aula 01 e a recompensa não se repete", () => {
  assert.match(migration, /create table if not exists public\.course_lesson_question_attempts/);
  assert.match(migration, /primary key \(user_id, question_id\)/);
  assert.match(migration, /grant execute on function public\.record_course_lesson_question_attempt[\s\S]*to service_role/);
  assert.match(migration, /attempt\.xp_awarded = 0/);
  assert.match(migration, /'course_lesson_question'/);
  assert.match(migration, /p_question_id like 'review-%' and p_max_xp <> 5/);
  assert.match(migration, /p_question_id like 'challenge-%' and p_max_xp <> 10/);
  assert.doesNotMatch(migration, /record_lesson_question_attempt\(/);
  assert.match(component, /record_lesson_question_attempt/);
  assert.match(component, /course_lesson_question/);
});
