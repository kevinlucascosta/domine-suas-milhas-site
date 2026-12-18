-- Keep the browser-facing RPC signatures stable while moving privileged
-- implementations out of PostgREST's default exposed `public` schema.
-- `xp_internal` must remain absent from the Supabase Data API exposed schemas.
begin;

create schema if not exists xp_internal;
revoke all on schema xp_internal from public, anon;
grant usage on schema xp_internal to authenticated, service_role;

alter function public.record_lesson_question_attempt(text, smallint)
  set schema xp_internal;
alter function public.complete_learning_mission(text)
  set schema xp_internal;
alter function public.record_simulator_usage(integer, numeric)
  set schema xp_internal;
alter function public.submit_module_01_quiz_answer(smallint, boolean)
  set schema xp_internal;

revoke all on function xp_internal.record_lesson_question_attempt(text, smallint)
  from public, anon;
revoke all on function xp_internal.complete_learning_mission(text)
  from public, anon;
revoke all on function xp_internal.record_simulator_usage(integer, numeric)
  from public, anon;
revoke all on function xp_internal.submit_module_01_quiz_answer(smallint, boolean)
  from public, anon;
grant execute on function xp_internal.record_lesson_question_attempt(text, smallint)
  to authenticated, service_role;
grant execute on function xp_internal.complete_learning_mission(text)
  to authenticated, service_role;
grant execute on function xp_internal.record_simulator_usage(integer, numeric)
  to authenticated, service_role;
grant execute on function xp_internal.submit_module_01_quiz_answer(smallint, boolean)
  to authenticated, service_role;

create or replace function public.record_lesson_question_attempt(
  p_question_id text,
  p_selected_index smallint
)
returns table(
  question_id text,
  selected_index smallint,
  xp_awarded smallint,
  answered_at timestamptz,
  newly_answered boolean
)
language sql
security invoker
set search_path = ''
as $$
  select * from xp_internal.record_lesson_question_attempt(p_question_id, p_selected_index);
$$;

create or replace function public.complete_learning_mission(p_mission_key text)
returns table (mission_key text, xp_earned smallint, completed_at timestamptz, newly_completed boolean)
language sql
security invoker
set search_path = ''
as $$
  select * from xp_internal.complete_learning_mission(p_mission_key);
$$;

create or replace function public.record_simulator_usage(
  p_monthly_spend integer,
  p_points_per_currency numeric
)
returns table (
  mission_key text,
  xp_earned smallint,
  completed_at timestamptz,
  newly_completed boolean
)
language sql
security invoker
set search_path = ''
as $$
  select * from xp_internal.record_simulator_usage(p_monthly_spend, p_points_per_currency);
$$;

create or replace function public.submit_module_01_quiz_answer(
  p_selected_index smallint,
  p_finalize boolean
)
returns table (
  correct boolean,
  locked_until timestamptz,
  retry_after_seconds integer,
  mission_key text,
  xp_earned smallint,
  completed_at timestamptz,
  newly_completed boolean,
  attempt_recorded boolean
)
language sql
security invoker
set search_path = ''
as $$
  select * from xp_internal.submit_module_01_quiz_answer(p_selected_index, p_finalize);
$$;

revoke all on function public.record_lesson_question_attempt(text, smallint)
  from public, anon;
revoke all on function public.complete_learning_mission(text)
  from public, anon;
revoke all on function public.record_simulator_usage(integer, numeric)
  from public, anon;
revoke all on function public.submit_module_01_quiz_answer(smallint, boolean)
  from public, anon;
grant execute on function public.record_lesson_question_attempt(text, smallint)
  to authenticated, service_role;
grant execute on function public.complete_learning_mission(text)
  to authenticated, service_role;
grant execute on function public.record_simulator_usage(integer, numeric)
  to authenticated, service_role;
grant execute on function public.submit_module_01_quiz_answer(smallint, boolean)
  to authenticated, service_role;

notify pgrst, 'reload schema';
commit;
