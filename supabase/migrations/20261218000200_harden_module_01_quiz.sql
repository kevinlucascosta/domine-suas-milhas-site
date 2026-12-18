-- Version the quiz rollout's final privilege cutover so fresh installs and
-- future deployments cannot leave direct client writes enabled indefinitely.
do $$
begin
  if to_regprocedure('public.submit_module_01_quiz_answer(smallint,boolean)') is null then
    raise exception 'quiz_expand_required';
  end if;
end;
$$;

drop policy if exists "Students can register their own quiz locks"
  on public.quiz_attempt_locks;
revoke insert on table public.quiz_attempt_locks from public, anon, authenticated;
revoke usage, select on sequence public.quiz_attempt_locks_id_seq
  from public, anon, authenticated;

notify pgrst, 'reload schema';
