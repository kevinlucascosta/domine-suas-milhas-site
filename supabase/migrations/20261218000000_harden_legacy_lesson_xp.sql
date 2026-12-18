-- Protect the legacy Aula 01 XP RPC without changing the newer lesson flow.
-- The same answer remains retryable after 24h, but a question can award XP only once.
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
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_correct_index smallint;
  v_xp smallint;
  v_answered_at timestamptz := pg_catalog.now();
  v_attempt public.lesson_question_attempts%rowtype;
  v_idempotency_prefix text;
begin
  if v_user_id is null then
    raise exception 'not_authenticated';
  end if;

  if not exists (
    select 1
    from public.entitlements as entitlement
    where entitlement.user_id = v_user_id
      and entitlement.status = 'active'
      and (entitlement.expires_at is null or entitlement.expires_at > v_answered_at)
  ) then
    raise exception 'course_access_required';
  end if;

  v_correct_index := case p_question_id
    when 'review-milhas-01' then 0 when 'review-milhas-02' then 0
    when 'review-milhas-03' then 2 when 'review-milhas-04' then 1
    when 'review-milhas-05' then 2 when 'review-programas-01' then 1
    when 'review-programas-02' then 0 when 'review-programas-03' then 2
    when 'review-programas-04' then 0 when 'review-programas-05' then 1
    when 'challenge-milhas-01' then 0 when 'challenge-milhas-02' then 1
    when 'challenge-milhas-03' then 1 when 'challenge-milhas-04' then 0
    when 'challenge-milhas-05' then 0 when 'challenge-programas-01' then 0
    when 'challenge-programas-02' then 0 when 'challenge-programas-03' then 0
    when 'challenge-programas-04' then 0 when 'challenge-programas-05' then 0
    else null
  end;

  if v_correct_index is null or p_selected_index is null or p_selected_index not between 0 and 3 then
    raise exception 'invalid_question';
  end if;

  -- Prevent two simultaneous requests from both observing that no XP event exists.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('lesson-question:' || v_user_id::text || ':' || p_question_id, 0)
  );

  v_xp := case
    when p_selected_index = v_correct_index and p_question_id like 'review-%' then 5
    when p_selected_index = v_correct_index then 10
    else 0
  end;
  v_idempotency_prefix := 'lesson-question:' || v_user_id::text || ':' || p_question_id;

  -- Preserve historical event keys (which had a timestamp suffix) and prevent
  -- any additional reward for this user/question from this migration onward.
  if v_xp > 0 and exists (
    select 1
    from public.xp_events as event
    where event.user_id = v_user_id
      and event.source = 'lesson_01_question'
      and (
        event.idempotency_key = v_idempotency_prefix
        or event.idempotency_key like v_idempotency_prefix || ':%'
      )
  ) then
    v_xp := 0;
  end if;

  insert into public.lesson_question_attempts (
    user_id, question_id, selected_index, xp_awarded, answered_at
  ) values (
    v_user_id, p_question_id, p_selected_index, v_xp, v_answered_at
  )
  on conflict (user_id, question_id) do update
    set selected_index = excluded.selected_index,
        xp_awarded = excluded.xp_awarded,
        answered_at = excluded.answered_at
    where public.lesson_question_attempts.answered_at <=
      v_answered_at - interval '24 hours'
  returning * into v_attempt;

  if not found then
    select * into v_attempt
    from public.lesson_question_attempts
    where user_id = v_user_id and question_id = p_question_id;

    return query select
      v_attempt.question_id,
      v_attempt.selected_index,
      v_attempt.xp_awarded,
      v_attempt.answered_at,
      false;
    return;
  end if;

  if v_xp > 0 then
    insert into public.xp_events (user_id, source, points, idempotency_key, created_at)
    values (v_user_id, 'lesson_01_question', v_xp, v_idempotency_prefix, v_answered_at);
  end if;

  return query select
    v_attempt.question_id,
    v_attempt.selected_index,
    v_attempt.xp_awarded,
    v_attempt.answered_at,
    true;
end;
$$;

revoke all on function public.record_lesson_question_attempt(text, smallint)
  from public, anon;
grant execute on function public.record_lesson_question_attempt(text, smallint)
  to authenticated;

-- Keep old mission records readable after purchase revocation. A new Aula 01
-- completion requires an active entitlement and all 20 recorded answers;
-- simulator XP is issued only by the validated record_simulator_usage RPC.
create or replace function public.complete_learning_mission(p_mission_key text)
returns table (mission_key text, xp_earned smallint, completed_at timestamptz, newly_completed boolean)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_profile_whitespace constant text := U&'\0009\000A\000B\000C\000D\0020\00A0\1680\2000\2001\2002\2003\2004\2005\2006\2007\2008\2009\200A\2028\2029\202F\205F\3000\FEFF';
  v_xp smallint;
  v_completed_at timestamptz;
  v_new boolean := false;
begin
  if v_user_id is null then
    raise exception 'not_authenticated';
  end if;

  select completion.xp_earned, completion.completed_at
    into v_xp, v_completed_at
    from public.learning_mission_completions as completion
    where completion.user_id = v_user_id and completion.mission_key = p_mission_key;

  if found then
    return query select p_mission_key, v_xp, v_completed_at, false;
    return;
  end if;

  v_xp := case p_mission_key
    when 'profile_complete' then 20
    when 'lesson_01_complete' then 50
    when 'quiz_module_01_complete' then 150
    else null
  end;
  if v_xp is null then raise exception 'unsupported_mission'; end if;

  if p_mission_key = 'lesson_01_complete' and not exists (
    select 1
    from public.entitlements as entitlement
    where entitlement.user_id = v_user_id
      and entitlement.status = 'active'
      and (entitlement.expires_at is null or entitlement.expires_at > pg_catalog.now())
  ) then
    raise exception 'course_access_required';
  end if;

  if p_mission_key = 'lesson_01_complete' and (
    select pg_catalog.count(*)
    from public.lesson_question_attempts as attempt
    where attempt.user_id = v_user_id
      and attempt.question_id in (
        'review-milhas-01', 'review-milhas-02', 'review-milhas-03', 'review-milhas-04', 'review-milhas-05',
        'review-programas-01', 'review-programas-02', 'review-programas-03', 'review-programas-04', 'review-programas-05',
        'challenge-milhas-01', 'challenge-milhas-02', 'challenge-milhas-03', 'challenge-milhas-04', 'challenge-milhas-05',
        'challenge-programas-01', 'challenge-programas-02', 'challenge-programas-03', 'challenge-programas-04', 'challenge-programas-05'
      )
  ) < 20 then
    raise exception 'lesson_questions_incomplete';
  end if;

  if p_mission_key = 'quiz_module_01_complete' then
    raise exception 'quiz_answer_required';
  end if;

  if p_mission_key = 'profile_complete' and not exists (
    select 1
    from public.student_profiles as profile
    where profile.user_id = v_user_id
      and char_length(btrim(profile.display_name, v_profile_whitespace)) >= 2
      and char_length(btrim(profile.full_name, v_profile_whitespace)) >= 2
      and coalesce(trim(profile.country), '') <> ''
      and coalesce(cardinality(profile.favorite_programs), 0) > 0
  ) then
    raise exception 'profile_incomplete';
  end if;

  insert into public.learning_mission_completions as completion (user_id, mission_key, xp_earned)
  values (v_user_id, p_mission_key, v_xp)
  on conflict on constraint learning_mission_completions_pkey do nothing
  returning completion.completed_at into v_completed_at;

  v_new := found;
  if not v_new then
    select completion.xp_earned, completion.completed_at
      into v_xp, v_completed_at
      from public.learning_mission_completions as completion
      where completion.user_id = v_user_id and completion.mission_key = p_mission_key;
  end if;
  return query select p_mission_key, v_xp, v_completed_at, v_new;
end;
$$;

revoke all on function public.complete_learning_mission(text) from public, anon;
grant execute on function public.complete_learning_mission(text) to authenticated;

notify pgrst, 'reload schema';
