create table if not exists public.course_lesson_question_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  selected_index smallint not null check (selected_index between 0 and 3),
  xp_awarded smallint not null check (xp_awarded in (0, 5, 10)),
  answered_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

alter table public.course_lesson_question_attempts enable row level security;
drop policy if exists "Students can read their own course lesson attempts"
  on public.course_lesson_question_attempts;
create policy "Students can read their own course lesson attempts"
  on public.course_lesson_question_attempts for select to authenticated
  using ((select auth.uid()) = user_id);
grant select on public.course_lesson_question_attempts to authenticated;
revoke insert, update, delete on public.course_lesson_question_attempts
  from anon, authenticated;

create or replace function public.record_course_lesson_question_attempt(
  p_user_id uuid,
  p_question_id text,
  p_selected_index smallint,
  p_correct_index smallint,
  p_max_xp smallint
)
returns table (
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
  v_xp smallint;
  v_now timestamptz := pg_catalog.now();
  v_attempt public.course_lesson_question_attempts%rowtype;
begin
  if p_user_id is null then raise exception 'not_authenticated'; end if;
  if p_question_id is null or p_question_id !~ '^(review|challenge)-lesson-(0[2-9]|1[0-6])-0[1-4]$'
     or p_selected_index is null or p_selected_index not between 0 and 3
     or p_correct_index is null or p_correct_index not between 0 and 3
     or p_max_xp is null
     or (p_question_id like 'review-%' and p_max_xp <> 5)
     or (p_question_id like 'challenge-%' and p_max_xp <> 10) then
    raise exception 'invalid_question';
  end if;
  if not exists (
    select 1 from public.entitlements as entitlement
    where entitlement.user_id = p_user_id
      and entitlement.status = 'active'
      and (entitlement.expires_at is null or entitlement.expires_at > v_now)
  ) then raise exception 'course_access_required'; end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('course-lesson-question:' || p_user_id::text || ':' || p_question_id, 0)
  );

  v_xp := case when p_selected_index = p_correct_index then p_max_xp else 0 end;
  insert into public.course_lesson_question_attempts as attempt (
    user_id, question_id, selected_index, xp_awarded, answered_at
  ) values (p_user_id, p_question_id, p_selected_index, v_xp, v_now)
  on conflict (user_id, question_id) do update
    set selected_index = excluded.selected_index,
        xp_awarded = excluded.xp_awarded,
        answered_at = excluded.answered_at
    where attempt.xp_awarded = 0
      and attempt.answered_at <= v_now - interval '24 hours'
  returning * into v_attempt;

  if not found then
    select * into v_attempt
    from public.course_lesson_question_attempts as attempt
    where attempt.user_id = p_user_id and attempt.question_id = p_question_id;
    return query select v_attempt.question_id, v_attempt.selected_index,
      v_attempt.xp_awarded, v_attempt.answered_at, false;
    return;
  end if;

  if v_xp > 0 then
    insert into public.xp_events (user_id, source, points, idempotency_key, created_at)
    values (
      p_user_id,
      'course_lesson_question',
      v_xp,
      'course-lesson-question:' || p_user_id::text || ':' || p_question_id,
      v_now
    );
  end if;

  return query select v_attempt.question_id, v_attempt.selected_index,
    v_attempt.xp_awarded, v_attempt.answered_at, true;
end;
$$;

revoke all on function public.record_course_lesson_question_attempt(uuid, text, smallint, smallint, smallint)
  from public, anon, authenticated;
grant execute on function public.record_course_lesson_question_attempt(uuid, text, smallint, smallint, smallint)
  to service_role;
