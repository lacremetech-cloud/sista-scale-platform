-- =====================================================================
-- Sista Scale — Migration initiale T3
-- Auth (auth.users géré par Supabase) + données de la participante.
--
-- Sécurité : RLS activée sur toutes les tables ; chaque participante n'accède
-- qu'à ses propres lignes. Aucun accès `anon`. Aucune clé privilégiée /
-- de rôle administrateur n'est employée par l'application.
-- Politiques fondées sur (select auth.uid()).
-- =====================================================================

-- Fonction utilitaire : maintient `updated_at` à jour.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- 1. profiles
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  first_name text,
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- 2. participant_diagnostics
-- ---------------------------------------------------------------------
create table if not exists public.participant_diagnostics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  current_situation text,
  digital_experience text,
  weekly_availability text,
  primary_goal text,
  main_obstacle text,
  preferred_case text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.participant_diagnostics enable row level security;

create index if not exists participant_diagnostics_user_id_idx
  on public.participant_diagnostics (user_id);

create policy "diagnostics_select_own"
  on public.participant_diagnostics for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "diagnostics_insert_own"
  on public.participant_diagnostics for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "diagnostics_update_own"
  on public.participant_diagnostics for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create trigger participant_diagnostics_set_updated_at
  before update on public.participant_diagnostics
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- 3. mission_progress
-- ---------------------------------------------------------------------
create table if not exists public.mission_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  mission_slug text not null,
  status text not null default 'available'
    check (status in ('available', 'in_progress', 'submitted', 'validated', 'revision_requested')),
  started_at timestamptz,
  completed_at timestamptz,
  unique (user_id, mission_slug)
);

alter table public.mission_progress enable row level security;

create index if not exists mission_progress_user_id_idx
  on public.mission_progress (user_id);

create policy "mission_progress_select_own"
  on public.mission_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "mission_progress_insert_own"
  on public.mission_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "mission_progress_update_own"
  on public.mission_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------
-- 4. quiz_attempts
-- ---------------------------------------------------------------------
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  mission_slug text not null,
  answers jsonb not null default '{}'::jsonb,
  score integer not null default 0,
  total integer not null default 0,
  passed boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.quiz_attempts enable row level security;

create index if not exists quiz_attempts_user_id_idx
  on public.quiz_attempts (user_id);

create policy "quiz_attempts_select_own"
  on public.quiz_attempts for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "quiz_attempts_insert_own"
  on public.quiz_attempts for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------
-- 5. mission_submissions
-- ---------------------------------------------------------------------
create table if not exists public.mission_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  mission_slug text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'in_progress'
    check (status in ('in_progress', 'submitted', 'validated', 'revision_requested')),
  feedback jsonb,
  revision_count integer not null default 0,
  submitted_at timestamptz,
  validated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, mission_slug)
);

alter table public.mission_submissions enable row level security;

create index if not exists mission_submissions_user_id_idx
  on public.mission_submissions (user_id);

create policy "mission_submissions_select_own"
  on public.mission_submissions for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "mission_submissions_insert_own"
  on public.mission_submissions for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "mission_submissions_update_own"
  on public.mission_submissions for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create trigger mission_submissions_set_updated_at
  before update on public.mission_submissions
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- 6. competency_validations
-- ---------------------------------------------------------------------
create table if not exists public.competency_validations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  competency_key text not null,
  source_mission_slug text not null,
  validation_method text not null,
  validated_at timestamptz not null default now(),
  unique (user_id, competency_key)
);

alter table public.competency_validations enable row level security;

create index if not exists competency_validations_user_id_idx
  on public.competency_validations (user_id);

create policy "competency_validations_select_own"
  on public.competency_validations for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "competency_validations_insert_own"
  on public.competency_validations for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------
-- Grants : accès réservé au rôle `authenticated`. Aucun accès `anon`.
-- (La RLS reste la défense de fond ; les grants en sont le complément.)
-- ---------------------------------------------------------------------
revoke all on public.profiles from anon;
revoke all on public.participant_diagnostics from anon;
revoke all on public.mission_progress from anon;
revoke all on public.quiz_attempts from anon;
revoke all on public.mission_submissions from anon;
revoke all on public.competency_validations from anon;

grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.participant_diagnostics to authenticated;
grant select, insert, update on public.mission_progress to authenticated;
grant select, insert on public.quiz_attempts to authenticated;
grant select, insert, update on public.mission_submissions to authenticated;
grant select, insert on public.competency_validations to authenticated;
