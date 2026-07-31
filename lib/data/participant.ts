/**
 * Couche d'accès aux données de la participante.
 *
 * RÈGLE : chaque requête est scopée à l'utilisateur authentifié (`user_id` /
 * `id`). La RLS Supabase (voir supabase/migrations) est la défense de fond ;
 * ces filtres explicites en sont le complément applicatif.
 */
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ProgressStatus } from "@/lib/domain/missions";
import type { SubmissionDraft } from "@/lib/domain/submission";

export type Profile = {
  id: string;
  first_name: string | null;
  onboarding_completed_at: string | null;
};

export type DiagnosticInput = {
  current_situation: string;
  digital_experience: string;
  weekly_availability: string;
  primary_goal: string;
  main_obstacle: string;
  preferred_case: string | null;
};

export async function getProfile(userId: string): Promise<Profile | null> {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("profiles")
    .select("id, first_name, onboarding_completed_at")
    .eq("id", userId)
    .maybeSingle();
  return (data as Profile | null) ?? null;
}

export async function ensureProfile(userId: string): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.from("profiles").upsert({ id: userId }, { onConflict: "id" });
}

export function isOnboardingCompleted(profile: Profile | null): boolean {
  return Boolean(profile?.onboarding_completed_at);
}

export async function completeOnboarding(
  userId: string,
  firstName: string,
  diagnostic: DiagnosticInput,
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase
    .from("participant_diagnostics")
    .upsert({ user_id: userId, ...diagnostic }, { onConflict: "user_id" });
  await supabase.from("profiles").upsert(
    {
      id: userId,
      first_name: firstName,
      onboarding_completed_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );
}

export async function getValidatedCompetencyKeys(
  userId: string,
): Promise<Set<string>> {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("competency_validations")
    .select("competency_key")
    .eq("user_id", userId);
  const rows = (data ?? []) as { competency_key: string }[];
  return new Set(rows.map((r) => r.competency_key));
}

export async function getMissionProgressMap(
  userId: string,
): Promise<Map<string, ProgressStatus>> {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("mission_progress")
    .select("mission_slug, status")
    .eq("user_id", userId);
  const rows = (data ?? []) as { mission_slug: string; status: ProgressStatus }[];
  return new Map(rows.map((r) => [r.mission_slug, r.status]));
}

export async function startMission(
  userId: string,
  slug: string,
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("mission_progress")
    .select("status")
    .eq("user_id", userId)
    .eq("mission_slug", slug)
    .maybeSingle();
  const current = (data as { status: ProgressStatus } | null)?.status;
  // Ne jamais régresser une mission déjà validée / soumise.
  if (current === "validated" || current === "submitted") return;
  await supabase.from("mission_progress").upsert(
    {
      user_id: userId,
      mission_slug: slug,
      status: "in_progress",
      started_at: new Date().toISOString(),
    },
    { onConflict: "user_id,mission_slug" },
  );
}

export async function recordQuizAttempt(
  userId: string,
  slug: string,
  answers: Record<string, string>,
  score: number,
  total: number,
  passed: boolean,
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.from("quiz_attempts").insert({
    user_id: userId,
    mission_slug: slug,
    answers,
    score,
    total,
    passed,
  });
}

export async function hasPassedQuiz(
  userId: string,
  slug: string,
): Promise<boolean> {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("quiz_attempts")
    .select("id")
    .eq("user_id", userId)
    .eq("mission_slug", slug)
    .eq("passed", true)
    .limit(1);
  return ((data ?? []) as unknown[]).length > 0;
}

export type SubmissionRow = {
  payload: SubmissionDraft;
  status: string;
  feedback: unknown;
};

export async function getSubmission(
  userId: string,
  slug: string,
): Promise<SubmissionRow | null> {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("mission_submissions")
    .select("payload, status, feedback")
    .eq("user_id", userId)
    .eq("mission_slug", slug)
    .maybeSingle();
  return (data as SubmissionRow | null) ?? null;
}

export async function saveDraft(
  userId: string,
  slug: string,
  payload: SubmissionDraft,
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.from("mission_submissions").upsert(
    {
      user_id: userId,
      mission_slug: slug,
      payload,
      status: "in_progress",
    },
    { onConflict: "user_id,mission_slug" },
  );
}

/** Valide une mission : soumission + compétence + progression, de façon idempotente. */
export async function validateMissionAndAward(
  userId: string,
  slug: string,
  payload: SubmissionDraft,
  competencyKey: string,
  method: string,
  feedback: unknown,
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const now = new Date().toISOString();

  await supabase.from("mission_submissions").upsert(
    {
      user_id: userId,
      mission_slug: slug,
      payload,
      status: "validated",
      feedback,
      submitted_at: now,
      validated_at: now,
    },
    { onConflict: "user_id,mission_slug" },
  );

  await supabase.from("competency_validations").upsert(
    {
      user_id: userId,
      competency_key: competencyKey,
      source_mission_slug: slug,
      validation_method: method,
      validated_at: now,
    },
    { onConflict: "user_id,competency_key", ignoreDuplicates: true },
  );

  await supabase.from("mission_progress").upsert(
    {
      user_id: userId,
      mission_slug: slug,
      status: "validated",
      completed_at: now,
    },
    { onConflict: "user_id,mission_slug" },
  );
}
