import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolve } from "node:path";

const migrationDirectory = resolve(process.cwd(), "supabase/migrations");
const legacyXpMigration = readFileSync(
  resolve(migrationDirectory, "20261218000000_harden_legacy_lesson_xp.sql"),
  "utf8",
);
const simulatorMigration = readFileSync(
  resolve(migrationDirectory, "20261218000100_validate_simulator_usage_xp.sql"),
  "utf8",
);
const quizPrivilegeMigration = readFileSync(
  resolve(migrationDirectory, "20261218000200_harden_module_01_quiz.sql"),
  "utf8",
);

test("a resposta legado da Aula 01 exige entitlement e XP permanente por questão", () => {
  assert.match(legacyXpMigration, /record_lesson_question_attempt\([\s\S]*?entitlement\.status = 'active'/i);
  assert.match(legacyXpMigration, /entitlement\.expires_at is null or entitlement\.expires_at > v_answered_at/i);
  assert.match(legacyXpMigration, /pg_advisory_xact_lock[\s\S]*lesson-question:/i);
  assert.match(legacyXpMigration, /event\.idempotency_key = v_idempotency_prefix/i);
  assert.match(legacyXpMigration, /event\.idempotency_key like v_idempotency_prefix \|\| ':%'/i);
  assert.match(legacyXpMigration, /raise exception 'lesson_questions_incomplete'/i);
  assert.match(legacyXpMigration, /select pg_catalog\.count\(\*\)[\s\S]*?\)\s*<\s*20/i);
});

test("XP do simulador só é criado por projeção validada no servidor", () => {
  const genericMissionFunction = legacyXpMigration.match(
    /create or replace function public\.complete_learning_mission[\s\S]*?\$\$;/i,
  )?.[0];
  assert.ok(genericMissionFunction);
  assert.doesNotMatch(genericMissionFunction, /when 'simulator_used' then 100/i);

  assert.match(simulatorMigration, /create table if not exists public\.simulator_usage_events/i);
  assert.match(simulatorMigration, /revoke all on table public\.simulator_usage_events from public, anon, authenticated/i);
  assert.match(simulatorMigration, /create or replace function public\.record_simulator_usage\(\s*p_monthly_spend integer,\s*p_points_per_currency numeric\s*\)/i);
  assert.match(simulatorMigration, /p_monthly_spend < 500[\s\S]*p_monthly_spend > 12000[\s\S]*mod\(p_monthly_spend - 500, 100\)/i);
  assert.match(simulatorMigration, /p_points_per_currency not in \(1\.0, 1\.5, 2\.2, 3\.0\)/i);
  assert.match(simulatorMigration, /v_projected_points := pg_catalog\.round\(p_monthly_spend \* p_points_per_currency\)/i);
  assert.match(simulatorMigration, /insert into public\.learning_mission_completions[\s\S]*'simulator_used', 100/i);
  assert.match(simulatorMigration, /grant execute on function public\.record_simulator_usage\(integer, numeric\)\s+to authenticated/i);
  const simulatorSaveFlow = readFileSync(resolve(process.cwd(), "src/components/learning-site.tsx"), "utf8");
  assert.match(simulatorSaveFlow, /missionKey === "simulator_used"[\s\S]*?rpc\("record_simulator_usage"/);
  assert.match(simulatorSaveFlow, /p_monthly_spend: simulatorSpend/);
  assert.match(simulatorSaveFlow, /p_points_per_currency: simulatorMultiplier/);
});

test("o corte do quiz está versionado e impede escrita direta nos bloqueios", () => {
  assert.match(quizPrivilegeMigration, /to_regprocedure\('public\.submit_module_01_quiz_answer\(smallint,boolean\)'\)/i);
  assert.match(quizPrivilegeMigration, /drop policy if exists "Students can register their own quiz locks"/i);
  assert.match(quizPrivilegeMigration, /revoke insert on table public\.quiz_attempt_locks from public, anon, authenticated/i);
  assert.match(quizPrivilegeMigration, /revoke usage, select on sequence public\.quiz_attempt_locks_id_seq/i);
});
