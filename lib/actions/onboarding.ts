"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/guards";
import { completeOnboarding } from "@/lib/data/participant";
import { diagnosticSchema } from "@/lib/domain/diagnostic";

export type OnboardingState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function submitDiagnostic(
  _prev: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const user = await requireUser();

  const parsed = diagnosticSchema.safeParse({
    first_name: formData.get("first_name"),
    current_situation: formData.get("current_situation"),
    digital_experience: formData.get("digital_experience"),
    weekly_availability: formData.get("weekly_availability"),
    primary_goal: formData.get("primary_goal"),
    main_obstacle: formData.get("main_obstacle"),
    preferred_case: formData.get("preferred_case") ?? "",
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Complète les champs indiqués pour continuer.",
      fieldErrors,
    };
  }

  const { first_name, preferred_case, ...rest } = parsed.data;
  await completeOnboarding(user.id, first_name, {
    ...rest,
    preferred_case: preferred_case ? preferred_case : null,
  });

  redirect("/dashboard");
}
