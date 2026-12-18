import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolve } from "node:path";

const migration = readFileSync(
  resolve(process.cwd(), "supabase/migrations/20261218091200_isolate_xp_security_definers.sql"),
  "utf8",
);
const supabaseConfig = readFileSync(resolve(process.cwd(), "supabase/config.toml"), "utf8");
const publicFunctions = [
  ["record_lesson_question_attempt", "text, smallint", "question_id text, selected_index smallint, xp_awarded smallint, answered_at timestamptz, newly_answered boolean"],
  ["complete_learning_mission", "text", "mission_key text, xp_earned smallint, completed_at timestamptz, newly_completed boolean"],
  ["record_simulator_usage", "integer, numeric", "mission_key text, xp_earned smallint, completed_at timestamptz, newly_completed boolean"],
  ["submit_module_01_quiz_answer", "smallint, boolean", "correct boolean, locked_until timestamptz, retry_after_seconds integer, mission_key text, xp_earned smallint, completed_at timestamptz, newly_completed boolean, attempt_recorded boolean"],
] as const;

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

test("rotinas XP privilegiadas saem do schema público para o schema interno", () => {
  assert.match(migration, /create schema if not exists xp_internal/i);
  assert.match(migration, /revoke all on schema xp_internal from public, anon/i);
  assert.match(migration, /grant usage on schema xp_internal to authenticated, service_role/i);
  assert.match(supabaseConfig, /schemas\s*=\s*\[\s*"public"\s*,\s*"graphql_public"\s*\]/i);
  assert.doesNotMatch(supabaseConfig, /"xp_internal"/i);

  for (const [name, signature, returnColumns] of publicFunctions) {
    const escapedColumns = returnColumns.split(",").map((column) => escapeRegex(column.trim())).join("\\s*,\\s*");

    assert.match(
      migration,
      new RegExp(`alter function public\\.${name}\\(${signature}\\)\\s+set schema xp_internal`, "i"),
    );
    assert.match(
      migration,
      new RegExp(`revoke all on function xp_internal\\.${name}\\(${signature}\\)\\s+from public, anon`, "i"),
    );
    assert.match(
      migration,
      new RegExp(`grant execute on function xp_internal\\.${name}\\(${signature}\\)\\s+to authenticated, service_role`, "i"),
    );
    assert.match(
      migration,
      new RegExp(`create or replace function public\\.${name}\\([\\s\\S]*?\\)\\s+returns table\\s*\\(\\s*${escapedColumns}\\s*\\)`, "i"),
    );
    assert.match(
      migration,
      new RegExp(`create or replace function public\\.${name}\\([\\s\\S]*?security invoker\\s+set search_path = ''[\\s\\S]*?select \\* from xp_internal\\.${name}\\(`, "i"),
    );
    assert.match(
      migration,
      new RegExp(`revoke all on function public\\.${name}\\(${signature}\\)\\s+from public, anon`, "i"),
    );
    assert.match(
      migration,
      new RegExp(`grant execute on function public\\.${name}\\(${signature}\\)\\s+to authenticated, service_role`, "i"),
    );
  }

  assert.match(migration, /notify pgrst, 'reload schema'/i);
});
