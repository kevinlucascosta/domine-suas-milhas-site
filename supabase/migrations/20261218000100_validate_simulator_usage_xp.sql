-- Replace the self-reported simulator mission with one constrained server-side
-- projection record. The client submits the same bounded values used by the UI;
-- the database validates and calculates the projected points itself.
create table if not exists public.simulator_usage_events (
  user_id uuid primary key references auth.users(id) on delete cascade,
  monthly_spend integer not null check (monthly_spend between 500 and 12000),
  points_per_currency numeric(3, 1) not null check (points_per_currency in (1.0, 1.5, 2.2, 3.0)),
  projected_points integer not null check (projected_points between 500 and 36000),
  recorded_at timestamptz not null default pg_catalog.now(),
  check (mod(monthly_spend - 500, 100) = 0),
  check (projected_points = pg_catalog.round(monthly_spend * points_per_currency))
);

alter table public.simulator_usage_events enable row level security;
revoke all on table public.simulator_usage_events from public, anon, authenticated;
grant select on table public.simulator_usage_events to authenticated;
drop policy if exists simulator_usage_events_select_own on public.simulator_usage_events;
create policy simulator_usage_events_select_own
  on public.simulator_usage_events for select to authenticated
  using ((select auth.uid()) = user_id);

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
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_now timestamptz := pg_catalog.now();
  v_projected_points integer;
  v_recorded_at timestamptz;
  v_completed_at timestamptz;
  v_xp smallint;
begin
  if v_user_id is null then raise exception 'not_authenticated'; end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('simulator-use:' || v_user_id::text, 0)
  );

  select completion.xp_earned, completion.completed_at
    into v_xp, v_completed_at
    from public.learning_mission_completions as completion
    where completion.user_id = v_user_id
      and completion.mission_key = 'simulator_used';
  if found then
    return query select 'simulator_used'::text, v_xp, v_completed_at, false;
    return;
  end if;

  if p_monthly_spend is null
     or p_monthly_spend < 500
     or p_monthly_spend > 12000
     or pg_catalog.mod(p_monthly_spend - 500, 100) <> 0
     or p_points_per_currency is null
     or p_points_per_currency not in (1.0, 1.5, 2.2, 3.0) then
    raise exception 'invalid_simulator_projection';
  end if;

  if not exists (
    select 1
    from public.entitlements as entitlement
    where entitlement.user_id = v_user_id
      and entitlement.status = 'active'
      and (entitlement.expires_at is null or entitlement.expires_at > v_now)
  ) then
    raise exception 'course_access_required';
  end if;

  v_projected_points := pg_catalog.round(p_monthly_spend * p_points_per_currency)::integer;

  insert into public.simulator_usage_events (
    user_id, monthly_spend, points_per_currency, projected_points, recorded_at
  ) values (
    v_user_id, p_monthly_spend, p_points_per_currency, v_projected_points, v_now
  )
  on conflict (user_id) do nothing
  returning recorded_at into v_recorded_at;

  if not found then
    select completion.xp_earned, completion.completed_at
      into v_xp, v_completed_at
      from public.learning_mission_completions as completion
      where completion.user_id = v_user_id
        and completion.mission_key = 'simulator_used';
    if found then
      return query select 'simulator_used'::text, v_xp, v_completed_at, false;
    else
      raise exception 'simulator_usage_already_recorded';
    end if;
    return;
  end if;

  insert into public.learning_mission_completions as completion (
    user_id, mission_key, xp_earned, completed_at
  ) values (
    v_user_id, 'simulator_used', 100, v_recorded_at
  )
  on conflict on constraint learning_mission_completions_pkey do nothing
  returning completion.xp_earned, completion.completed_at
    into v_xp, v_completed_at;

  if not found then
    -- The usage record and mission completion are atomic. If a legacy row was
    -- inserted outside this function, preserve it and never grant a second time.
    select completion.xp_earned, completion.completed_at
      into v_xp, v_completed_at
      from public.learning_mission_completions as completion
      where completion.user_id = v_user_id
        and completion.mission_key = 'simulator_used';
    return query select 'simulator_used'::text, v_xp, v_completed_at, false;
    return;
  end if;

  return query select 'simulator_used'::text, v_xp, v_completed_at, true;
end;
$$;

revoke all on function public.record_simulator_usage(integer, numeric)
  from public, anon;
grant execute on function public.record_simulator_usage(integer, numeric)
  to authenticated;

notify pgrst, 'reload schema';
