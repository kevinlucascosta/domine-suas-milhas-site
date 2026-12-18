import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolve } from "node:path";
import { courseLessonQuestionCounts, courseLessons, type LessonLanguage } from "./course-lessons";
import { getCourseLessonQuestions } from "./server/course-lesson-question-bank";

const root = process.cwd();
const catalog = readFileSync(resolve(root, "src/lib/course-lessons.ts"), "utf8");
const baseBankFiles = ["a", "b", "c"].map((part) => readFileSync(
  resolve(root, `src/lib/server/course-lesson-questions-${part}.ts`),
  "utf8",
));
const supplementalBankFiles = ["a", "b", "c", "d"].map((part) => readFileSync(
  resolve(root, `src/lib/server/course-lesson-questions-extra-${part}.ts`),
  "utf8",
));
const bankFiles = [...baseBankFiles, ...supplementalBankFiles];
const route = readFileSync(resolve(root, "src/app/api/course-lessons/[lessonId]/questions/route.ts"), "utf8");
const migration = readFileSync(resolve(root, "supabase/migrations/20261213000000_course_lesson_question_xp.sql"), "utf8");
const questionRangeMigration = readFileSync(resolve(root, "supabase/migrations/20261214090000_expand_course_lesson_question_ids.sql"), "utf8");
const legacyQuestionMigration = readFileSync(resolve(root, "supabase/migrations/20261218000000_harden_legacy_lesson_xp.sql"), "utf8");
const component = readFileSync(resolve(root, "src/components/learning-site.tsx"), "utf8");
const questionBank = readFileSync(resolve(root, "src/lib/server/course-lesson-question-bank.ts"), "utf8");
const questionLanguages: readonly LessonLanguage[] = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"];

function extractQuestionIds(file: string) {
  const explicitIds = [
    ...file.matchAll(/question\("((?:review|challenge)-lesson-\d{2}-\d{2})"/g),
    ...file.matchAll(/id: "((?:review|challenge)-lesson-\d{2}-\d{2})"/g),
  ].map((match) => match[1]);
  const helperIds = [...file.matchAll(/\bq\((\d+),\s*"(review|challenge)",\s*(\d+)/g)]
    .map((match) => `${match[2]}-lesson-${String(match[1]).padStart(2, "0")}-${String(match[3]).padStart(2, "0")}`);
  // The compact fact-based builder creates suffixes 03–10, except lesson 04,
  // whose one-page source supports only three supplemental questions per kind.
  const generatedIds = [...file.matchAll(/lessonId:\s*"lesson-(\d{2})-[^"]+"/g)]
    .flatMap((match) => ["review", "challenge"].flatMap((kind) =>
      Array.from({ length: 8 }, (_, index) => `${kind}-lesson-${match[1]}-${String(index + 3).padStart(2, "0")}`),
    ));
  return [...explicitIds, ...helperIds, ...generatedIds];
}

test("o banco montado entrega questões completas, contagens e IDs estáveis nos seis idiomas", () => {
  for (const lesson of courseLessons) {
    const limits = courseLessonQuestionCounts[lesson.number];
    assert.ok(limits, `contagem ausente: ${lesson.id}`);
    let stableIds: string[] | null = null;

    for (const language of questionLanguages) {
      const result = getCourseLessonQuestions(lesson.id, language);
      assert.ok(result, `banco ausente: ${lesson.id}/${language}`);
      assert.equal(result.review.length, limits.review, `contagem de revisão: ${lesson.id}/${language}`);
      assert.equal(result.challenge.length, limits.challenge, `contagem de desafio: ${lesson.id}/${language}`);

      const questions = [...result.review, ...result.challenge];
      const ids = questions.map((question) => question.id);
      assert.equal(new Set(ids).size, ids.length, `IDs duplicados: ${lesson.id}/${language}`);
      if (stableIds === null) stableIds = ids;
      else assert.deepEqual(ids, stableIds, `IDs ou ordem variam com o idioma: ${lesson.id}/${language}`);

      for (const question of result.review) {
        assert.equal(question.kind, "review");
        assert.equal(question.points, 5);
        assert.ok(question.prompt.trim(), `enunciado vazio: ${question.id}/${language}`);
        assert.equal(question.options.length, 4, `alternativas incompletas: ${question.id}/${language}`);
        assert.ok(question.options.every((option) => option.trim()), `alternativa vazia: ${question.id}/${language}`);
        assert.ok(question.explanation.trim(), `explicação vazia: ${question.id}/${language}`);
        assert.equal("correctIndex" in question, false, `gabarito exposto: ${question.id}/${language}`);
      }
      for (const question of result.challenge) {
        assert.equal(question.kind, "challenge");
        assert.equal(question.points, 10);
        assert.ok(question.prompt.trim(), `enunciado vazio: ${question.id}/${language}`);
        assert.equal(question.options.length, 4, `alternativas incompletas: ${question.id}/${language}`);
        assert.ok(question.options.every((option) => option.trim()), `alternativa vazia: ${question.id}/${language}`);
        assert.ok(question.explanation.trim(), `explicação vazia: ${question.id}/${language}`);
        assert.equal("correctIndex" in question, false, `gabarito exposto: ${question.id}/${language}`);
      }
    }
  }
});

test("cada aula nova tem um banco de questões separado e sem IDs duplicados", () => {
  const lessonIds = [...catalog.matchAll(/\{ id: "(lesson-\d{2}-[^"]+)"/g)].map((match) => match[1]);
  const setIds = baseBankFiles.flatMap((file) => [...file.matchAll(/^\s*"(lesson-\d{2}-[^"]+)": \[/gm)].map((match) => match[1]));
  const questionIds = bankFiles.flatMap(extractQuestionIds);

  assert.equal(lessonIds.length, 15);
  assert.deepEqual([...setIds].sort(), [...lessonIds].sort());
  assert.equal(questionIds.length, 290);
  assert.equal(new Set(questionIds).size, questionIds.length);
  for (const file of bankFiles.filter((_, index) => index !== 4)) {
    const entries = [...file.matchAll(/^\s*"(lesson-\d{2}-[^"]+)": \[/gm)];
    for (let index = 0; index < entries.length; index += 1) {
      const lessonId = entries[index][1];
      const lesson = courseLessons.find((item) => item.id === lessonId);
      assert.ok(lesson, `banco sem aula correspondente: ${lessonId}`);
      const blockStart = entries[index].index ?? 0;
      const blockEnd = entries[index + 1]?.index ?? file.length;
      const questionBlock = file.slice(blockStart, blockEnd);
      const questionNumbers = [
        ...[...questionBlock.matchAll(/(?:question\("|id: ")(?:review|challenge)-lesson-(\d{2})-\d{2}"/g)]
          .map((match) => Number(match[1])),
        ...[...questionBlock.matchAll(/\bq\((\d+),\s*"(?:review|challenge)",\s*\d+/g)]
          .map((match) => Number(match[1])),
      ];
      assert.ok(questionNumbers.length > 0, `sem perguntas: ${lessonId}`);
      assert.ok(questionNumbers.every((number) => number === lesson.number), `número da questão não confere: ${lessonId}`);
      const sourcePdfs = [...questionBlock.matchAll(/(?:source:\s*\{\s*pdf:\s*"([^"]+)"|question\("[^"]+",\s*"(?:review|challenge)",\s*\d+,\s*\d+,\s*"([^"]+)"|question\("[^"]+",\s*"(?:review|challenge)",\s*\d+,\s*"([^"]+)",\s*\d+|\bq\(\d+,\s*"(?:review|challenge)",\s*\d+,\s*\d+,\s*"([^"]+)")/g)]
        .map((match) => match[1] ?? match[2] ?? match[3] ?? match[4]);
      assert.ok(sourcePdfs.length > 0, `sem fonte PDF: ${lessonId}`);
      assert.deepEqual([...new Set(sourcePdfs)], [`${lesson.materialKey}.pdf`], `PDF da questão não confere: ${lessonId}`);
    }
  }
  const generatedFactBank = supplementalBankFiles[1];
  const factBankLessons = [...generatedFactBank.matchAll(/lessonId:\s*"(lesson-\d{2}-[^"]+)"/g)].map((match) => match[1]);
  assert.equal(factBankLessons.length, 5);
  for (const lessonId of factBankLessons) {
    const lesson = courseLessons.find((item) => item.id === lessonId);
    assert.ok(lesson, `banco gerado sem aula correspondente: ${lessonId}`);
    const start = generatedFactBank.indexOf(`lessonId: "${lessonId}"`);
    const nextSet = generatedFactBank.indexOf("lessonId:", start + 1);
    const setBlock = generatedFactBank.slice(start, nextSet < 0 ? generatedFactBank.length : nextSet);
    assert.match(setBlock, new RegExp(`pdf:\\s*"${lesson.materialKey}\\.pdf"`), `PDF da questão não confere: ${lessonId}`);
    const pages = setBlock.match(/pages:\s*\[([^\]]+)\]/)?.[1]?.split(",").map(Number) ?? [];
    assert.equal(pages.length, 8, `páginas do PDF incompletas: ${lessonId}`);
    assert.ok(pages.every((page) => Number.isInteger(page) && page > 0), `página inválida: ${lessonId}`);
    for (const localeKey of ['"pt-BR"', "en", '"pt-PT"', "es", "ja", "zh"]) {
      assert.ok(setBlock.includes(`${localeKey}: [`), `falta idioma ${localeKey} em ${lessonId}`);
    }
  }
  for (const lesson of courseLessons) {
    const lessonPrefix = `-lesson-${String(lesson.number).padStart(2, "0")}-`;
    const lessonQuestionIds = questionIds.filter((id) => id.includes(lessonPrefix));
    const expectedPerKind = lesson.number === 4 ? 5 : 10;
    assert.equal(lessonQuestionIds.length, expectedPerKind * 2, `quantidade total incorreta: ${lesson.id}`);
    assert.equal(lessonQuestionIds.filter((id) => id.startsWith("review-")).length, expectedPerKind, `revisão deve ter ${expectedPerKind} questões: ${lesson.id}`);
    assert.equal(lessonQuestionIds.filter((id) => id.startsWith("challenge-")).length, expectedPerKind, `desafio deve ter ${expectedPerKind} questões: ${lesson.id}`);
  }
});

test("questões que comparam conteúdo de várias páginas citam todas as páginas de apoio", () => {
  assert.match(baseBankFiles[0], /"review-lesson-08-01": \[2\]/);
  assert.match(
    baseBankFiles[1],
    /id: "review-lesson-13-01",[\s\S]*?source: \{ pdf: "contas-globais\.pdf", page: 1, additionalPages: \[2, 3\] \}/,
  );
  assert.match(
    baseBankFiles[2],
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
  assert.match(questionBank, /questionsWithinLessonLimits\(lessonId, questions\)\.map\(reorderStableCourseLessonQuestion\)/);
});

test("o XP de aulas novas fica isolado da Aula 01 e a recompensa não se repete", () => {
  assert.match(migration, /create table if not exists public\.course_lesson_question_attempts/);
  assert.match(migration, /primary key \(user_id, question_id\)/);
  assert.match(migration, /grant execute on function public\.record_course_lesson_question_attempt[\s\S]*to service_role/);
  assert.match(migration, /attempt\.xp_awarded = 0/);
  assert.match(migration, /'course_lesson_question'/);
  assert.match(questionRangeMigration, /record_course_lesson_question_attempt/);
  assert.match(questionRangeMigration, /0\[2-9\]\|1\[0-6\].*0\[1-9\]\|10/);
  assert.match(migration, /p_question_id like 'review-%' and p_max_xp <> 5/);
  assert.match(migration, /p_question_id like 'challenge-%' and p_max_xp <> 10/);
  assert.doesNotMatch(migration, /record_lesson_question_attempt\(/);
  assert.match(component, /\/api\/lesson-01\/questions\?/);
  assert.match(component, /course_lesson_question/);
});

test("Aula 01 não expõe o gabarito antes da resposta e registra a tentativa no servidor", () => {
  const legacyRoute = readFileSync(resolve(root, "src/app/api/lesson-01/questions/route.ts"), "utf8");

  assert.match(legacyRoute, /const \{ correctIndex, explanation, \.\.\.publicQuestion \}/);
  assert.match(legacyRoute, /includeAnswer \? \{ \.\.\.localized, correctIndex/);
  assert.match(legacyRoute, /answeredIds\.has\(question\.id\)/);
  assert.match(legacyRoute, /isTrustedRequestOrigin\(request\)/);
  assert.match(legacyRoute, /supabase\.rpc\("record_lesson_question_attempt"/);
  assert.match(component, /fetch\([\s\S]*?\/api\/lesson-01\/questions\?[\s\S]*?method: "POST"/);
  assert.doesNotMatch(component, /rpc\(\s*"record_lesson_question_attempt"/);
});

test("Aula 01 valida entitlement no banco e não recompensa de novo a mesma questão", () => {
  assert.match(legacyQuestionMigration, /from public\.entitlements as entitlement/);
  assert.match(legacyQuestionMigration, /entitlement\.status = 'active'/);
  assert.match(legacyQuestionMigration, /pg_advisory_xact_lock/);
  assert.match(legacyQuestionMigration, /event\.idempotency_key like v_idempotency_prefix \|\| ':%'/);
  assert.match(legacyQuestionMigration, /lesson_questions_incomplete/);
  assert.match(legacyQuestionMigration, /select pg_catalog\.count\(\*\)[\s\S]*?\) < 20 then/);
});
