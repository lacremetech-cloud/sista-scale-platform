import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const sql = fs.readFileSync(
  path.join(process.cwd(), "supabase/migrations/20260801000000_init_t3.sql"),
  "utf8",
);

const TABLES = [
  "profiles",
  "participant_diagnostics",
  "mission_progress",
  "quiz_attempts",
  "mission_submissions",
  "competency_validations",
];

describe("migration T3 : RLS et sécurité", () => {
  it("active la RLS sur toutes les tables", () => {
    for (const t of TABLES) {
      expect(sql).toContain(
        `alter table public.${t} enable row level security`,
      );
    }
  });

  it("chaque table a des politiques fondées sur auth.uid()", () => {
    expect(sql).toMatch(/\(select auth\.uid\(\)\)/);
    for (const t of TABLES) {
      expect(sql).toMatch(new RegExp(`on public\\.${t} for (select|insert)`));
    }
  });

  it("réserve l'accès à `authenticated`, révoque `anon`, sans politique publique", () => {
    expect(sql).toMatch(/grant [^;]*to authenticated/);
    for (const t of TABLES) {
      expect(sql).toMatch(new RegExp(`revoke all on public\\.${t} from anon`));
    }
    expect(sql).not.toMatch(/to\s+anon\b/i); // aucun grant à anon
    expect(sql).not.toMatch(/to\s+public\b/i); // aucune politique publique
    expect(sql).not.toMatch(/using\s*\(\s*true\s*\)/i); // aucune permissive
  });

  it("n'emploie aucune clé/role privilégié", () => {
    expect(sql).not.toMatch(/service_role/i);
  });

  it("crée les index user_id et les contraintes uniques attendues", () => {
    expect(sql).toMatch(/create index [^;]*mission_progress \(user_id\)/);
    expect(sql).toMatch(/create index [^;]*competency_validations \(user_id\)/);
    expect(sql).toMatch(/unique \(user_id, mission_slug\)/);
    expect(sql).toMatch(/unique \(user_id, competency_key\)/);
  });
});
