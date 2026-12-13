import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { resolve } from "node:path";
import {
  allCourseLessons,
  courseLessonPageCopy,
  courseLessonUi,
  courseMaterialReaderCopy,
  courseLessons,
  courseModules,
  foundationLesson01,
  getCourseLessonDescription,
  getCourseLessonTitle,
  getCourseModuleTitle,
} from "./course-lessons";
import { getCourseLessonObjectives } from "./course-lesson-objectives";

const languages = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"] as const;

test("o catálogo mantém 16 aulas, 9 módulos e identificadores únicos", () => {
  assert.equal(allCourseLessons.length, 16);
  assert.equal(courseLessons.length, 15);
  assert.equal(courseModules.length, 9);
  assert.equal(new Set(allCourseLessons.map((lesson) => lesson.id)).size, 16);
  assert.equal(new Set(courseLessons.map((lesson) => lesson.materialKey)).size, 15);
  assert.equal(allCourseLessons[0].id, foundationLesson01.id);
});

test("aulas 02–16 seguem a ordem e o PDF confirmados na checklist", () => {
  const expectedLessons = [
    [2, "Como acumular milhas", "COMO ACUMULAR MILHAS.pdf"],
    [3, "Cartões de crédito: escolha e uso estratégico", "CARTÕES DE CRÉDITO.pdf"],
    [4, "Abastecendo o carro", "ABASTECENDO O CARRO.pdf"],
    [5, "Uber", "UBER.pdf"],
    [6, "Sites parceiros", "SITES PARCEIROS.pdf"],
    [7, "Ganhar pontos extra", "GANHAR PONTOS EXTRA.pdf"],
    [8, "Clubes", "CLUBES.pdf"],
    [9, "Compra de pontos", "COMPRA DE PONTOS.pdf"],
    [10, "Transferência de pontos", "TRANSFERÊNCIA DE PONTOS.pdf"],
    [11, "Como emitir passagens com milhas", "COMPRAR MILHAS.pdf"],
    [12, "Estratégias com milhas e programas", "MILHAS E PROGRAMAS.pdf"],
    [13, "Contas globais", "CONTAS GLOBAIS.pdf"],
    [14, "Sala VIP", "SALA VIP.pdf"],
    [15, "Hospedagem com milhas", "HOSPEDAGEM COM MILHAS.pdf"],
    [16, "Tabela fixa", "TABELA FIXA.pdf"],
  ];
  assert.deepEqual(courseLessons.map((lesson) => [lesson.number, lesson.title, lesson.sourceFile]), expectedLessons);
  for (const lesson of courseLessons) {
    for (const language of languages) {
      assert.ok(getCourseLessonTitle(lesson.id, lesson.title, language).trim());
    }
    assert.equal(getCourseLessonTitle(lesson.id, "fallback", "pt-BR"), lesson.title);
  }
});

test("cada PDF novo existe, está ligado a um módulo e não duplica material", () => {
  const moduleIds = new Set(courseModules.map((module) => module.id));
  const hashes = new Set<string>();
  const allPdfPaths = [
    "private/lesson-01/o-que-sao-milhas.pdf",
    "private/lesson-01/programas-de-fidelidade.pdf",
    ...courseLessons.map((lesson) => `private/course-materials/${lesson.materialKey}.pdf`),
  ];

  for (const lesson of courseLessons) {
    assert.ok(moduleIds.has(lesson.moduleId), `módulo inexistente: ${lesson.moduleId}`);
    assert.ok(lesson.sourceFile, `PDF de origem ausente para ${lesson.id}`);
    assert.ok(lesson.materialKey, `chave de material ausente para ${lesson.id}`);
  }

  for (const relativePath of allPdfPaths) {
    const path = resolve(process.cwd(), relativePath);
    assert.ok(existsSync(path), `PDF não encontrado: ${relativePath}`);
    const hash = createHash("sha256").update(readFileSync(path)).digest("hex");
    assert.ok(!hashes.has(hash), `PDF duplicado: ${relativePath}`);
    hashes.add(hash);
  }
});

test("textos de navegação, títulos e estados estão disponíveis nos seis idiomas", () => {
  for (const language of languages) {
    assert.ok(courseLessonUi[language].nextLesson);
    assert.ok(courseLessonUi[language].preparation);
    assert.ok(courseMaterialReaderCopy[language].verifyCurrentTerms);
    assert.ok(courseMaterialReaderCopy[language].originalNote);
    for (const module of courseModules) assert.ok(getCourseModuleTitle(module.id, language));
    for (const lesson of allCourseLessons) {
      assert.ok(getCourseLessonTitle(lesson.id, lesson.title, language));
      if (lesson.id !== foundationLesson01.id) assert.ok(getCourseLessonDescription(lesson.id, language));
    }
  }
});

test("a interface do mapa e da aula tem cópia localizada nos seis idiomas", () => {
  const copyKeys = Object.keys(courseLessonPageCopy["pt-BR"]);
  for (const language of languages) {
    for (const key of copyKeys) {
      assert.ok(courseLessonPageCopy[language][key as keyof typeof courseLessonPageCopy["pt-BR"]].trim(), `${key} / ${language}`);
    }
  }
  assert.notEqual(courseLessonPageCopy.en.lessonContent, courseLessonPageCopy["pt-BR"].lessonContent);
  assert.notEqual(courseLessonPageCopy.es.testYourKnowledge, courseLessonPageCopy["pt-BR"].testYourKnowledge);
  assert.notEqual(courseLessonPageCopy.ja.lessonTopics, courseLessonPageCopy["pt-BR"].lessonTopics);
  assert.notEqual(courseLessonPageCopy.zh.backToMap, courseLessonPageCopy["pt-BR"].backToMap);
  assert.ok(courseLessonPageCopy["pt-BR"].signInToSeeProgress);
  assert.ok(courseLessonPageCopy.en.progressLoading);
});

test("o mapa não anuncia como em preparação os PDFs e questões já publicados", () => {
  for (const language of languages) {
    const copy = courseMaterialReaderCopy[language].preparing.toLocaleLowerCase(language);
    assert.ok(!copy.includes("being prepared"), `${language} ainda diz que o material está sendo preparado`);
    assert.ok(!copy.includes("estão sendo preparadas"), `${language} ainda diz que as questões estão sendo preparadas`);
    assert.ok(!copy.includes("en preparación"), `${language} ainda diz que o material está em preparação`);
  }
});

test("os rótulos e tópicos do fluxo legado da Aula 01 passam pela tradução global", () => {
  const component = readFileSync(resolve(process.cwd(), "src/components/learning-site.tsx"), "utf8");
  const translationRows = readFileSync(resolve(process.cwd(), "src/lib/lesson-01-translations.ts"), "utf8");
  for (const sourceText of [
    "do módulo",
    "OBJETIVOS DESTA AULA",
    "MODELO PEDAGÓGICO",
    "Uma aula em oito movimentos.",
    "Entender · reconhecer · revisar",
    "Progresso salvo automaticamente",
  ]) {
    assert.ok(component.includes(`translateVisibleValue("${sourceText}", language)`), `${sourceText} não usa tradução global`);
    assert.ok(translationRows.includes(`"${sourceText}"`), `${sourceText} sem linha de tradução`);
  }
  assert.ok(component.includes("translateVisibleValue(overview.objectives[0], language)"));
  assert.ok(component.includes("translateVisibleValue(overview.objectives[1], language)"));
  assert.ok(component.includes("translateVisibleValue(overview.objectives[2], language)"));
});

test("objetivos das aulas 02–16 têm três itens localizados em cada idioma", () => {
  for (const lesson of courseLessons) {
    for (const language of languages) {
      const objectives = getCourseLessonObjectives(lesson.id, language);
      assert.equal(objectives.length, 3, `${lesson.id} / ${language}`);
      assert.ok(objectives.every((objective) => objective.trim().length > 12));
    }
  }
});
