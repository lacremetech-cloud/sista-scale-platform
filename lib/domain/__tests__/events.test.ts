import { describe, it, expect } from "vitest";
import { DOMAIN_EVENTS } from "@/lib/domain/events";

describe("événements métier T3", () => {
  it("couvre les moments-clés du parcours", () => {
    for (const e of [
      "account_created",
      "diagnostic_completed",
      "mission_started",
      "quiz_attempted",
      "quiz_passed",
      "submission_saved",
      "submission_submitted",
      "competency_validated",
      "mission_completed",
    ] as const) {
      expect(DOMAIN_EVENTS).toContain(e);
    }
  });
});
