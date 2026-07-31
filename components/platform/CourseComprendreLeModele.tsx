import { Card } from "@/components/ui/Card";
import { AutonomyCallout } from "@/components/platform/AutonomyCallout";
import { GlossaryTerm } from "@/components/platform/GlossaryTerm";
import {
  GLOSSARY,
  DEFINITIONS,
  SYSTEM_FLOW,
  CASES,
} from "@/lib/missions/comprendre-le-modele";

function def(term: string): string {
  return GLOSSARY.find((g) => g.term.toLowerCase() === term.toLowerCase())?.definition ?? "";
}

const RAIL_COMMERCIAL = [
  "choisir une cible",
  "trouver des entreprises",
  "appeler ou envoyer des messages",
  "comprendre leurs besoins",
  "présenter l'offre",
  "relancer",
  "vendre",
];

const RAIL_DELIVERY = [
  "comprendre le marché du client",
  "écrire le message",
  "construire la page",
  "préparer les publicités",
  "lancer la campagne",
  "transmettre les leads",
  "suivre et améliorer",
];

const PILLARS = [
  { title: "Copywriting", text: "écrire des messages qui donnent envie de s'intéresser à une offre" },
  { title: "Tunnel", text: "construire une page et un parcours simples qui recueillent les coordonnées" },
  { title: "Meta Ads", text: "diffuser des publicités Facebook et Instagram auprès des bonnes personnes" },
  { title: "Prospection et vente", text: "trouver les entreprises qui ont besoin du système et leur proposer le service" },
];

function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-sora text-2xl font-extrabold tracking-[-0.02em] text-ss-ink">
      {children}
    </h2>
  );
}

export function CourseComprendreLeModele() {
  return (
    <div className="space-y-12">
      {/* 1 */}
      <section className="space-y-4">
        <H>Tu ne vas pas vendre un produit, tu vas résoudre un problème</H>
        <p className="font-inter text-base leading-relaxed text-ss-muted">
          Un business de service, c&apos;est apporter une compétence, du temps et un
          résultat à quelqu&apos;un qui en a besoin.
        </p>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            ["Une coiffeuse", "vend un service de coiffure"],
            ["Une comptable", "vend un service de gestion"],
            ["Une femme de ménage", "vend un service d'entretien"],
            [
              "Une professionnelle du marketing digital",
              "vend un système qui permet à une entreprise d'obtenir davantage d'opportunités commerciales",
            ],
          ].map(([who, what]) => (
            <li key={who}>
              <Card>
                <p className="font-inter text-sm text-ss-ink">
                  <strong className="font-semibold">{who}</strong> {what}.
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <AutonomyCallout variant="reassurance">
        Tu n&apos;as pas besoin de tout retenir aujourd&apos;hui. Ton objectif est de
        comprendre la logique générale, puis de pratiquer.
      </AutonomyCallout>

      {/* 2 */}
      <section className="space-y-4">
        <H>Qui paie qui ?</H>
        <ul className="space-y-2 font-inter text-base leading-relaxed text-ss-muted">
          <li>• Tu possèdes (ou tu représentes) ton <GlossaryTerm term="agence" definition={def("agence")} />.</li>
          <li>• L&apos;<GlossaryTerm term="entreprise cliente" definition={def("entreprise cliente")} /> est ta cliente : c&apos;est elle qui te paie.</li>
          <li>• Ton agence construit et pilote le système.</li>
          <li>• Le <GlossaryTerm term="prospect" definition={def("prospect")} /> est la personne intéressée par l&apos;offre de l&apos;entreprise.</li>
          <li>• Ce prospect peut ensuite devenir client de l&apos;entreprise.</li>
        </ul>
      </section>

      {/* 3 */}
      <section className="space-y-4">
        <H>Un lead, c&apos;est quoi ?</H>
        <p className="rounded-card border border-ss-mint/30 bg-ss-mint/5 px-5 py-4 font-inter text-base text-ss-ink">
          {DEFINITIONS.lead}
        </p>
        <p className="rounded-card border border-ss-mauve/20 bg-ss-mauve/5 px-5 py-4 font-inter text-base text-ss-ink">
          {DEFINITIONS.leadNuance}
        </p>
      </section>

      {/* 4 */}
      <section className="space-y-4">
        <H>Comment le système fonctionne</H>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Étapes du système">
          {SYSTEM_FLOW.map((s, i) => (
            <li key={s.label} className="flex items-center gap-2">
              <span
                className={
                  "inline-flex rounded-pill border px-3 py-2 font-inter text-sm " +
                  (s.result
                    ? "border-ss-mint/50 bg-ss-mint/10 text-ss-mint"
                    : "border-ss-mauve/40 bg-ss-mauve/10 text-ss-mauve-bright")
                }
              >
                {s.label}
              </span>
              {i < SYSTEM_FLOW.length - 1 ? (
                <span aria-hidden="true" className="text-ss-mauve/70">→</span>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="font-inter text-base leading-relaxed text-ss-muted">
          Le <GlossaryTerm term="CRM" definition={def("CRM")} /> : {DEFINITIONS.crm}
        </p>
      </section>

      {/* 5 */}
      <section className="space-y-4">
        <H>Les deux métiers complémentaires</H>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <h3 className="font-sora text-lg font-bold text-ss-ink">Rail commercial</h3>
            <ul className="mt-3 space-y-1.5 font-inter text-sm text-ss-muted">
              {RAIL_COMMERCIAL.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="font-sora text-lg font-bold text-ss-ink">Rail delivery</h3>
            <ul className="mt-3 space-y-1.5 font-inter text-sm text-ss-muted">
              {RAIL_DELIVERY.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
          </Card>
        </div>
        <p className="rounded-card border border-ss-mauve/20 bg-ss-mauve/5 px-5 py-4 font-inter text-base text-ss-ink">
          {DEFINITIONS.delivery}
        </p>
      </section>

      {/* 6 */}
      <section className="space-y-4">
        <H>Les quatre compétences assemblées</H>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PILLARS.map((p) => (
            <li key={p.title}>
              <Card className="h-full">
                <h3 className="font-sora text-base font-bold text-ss-ink">{p.title}</h3>
                <p className="mt-1 font-inter text-sm text-ss-muted">{p.text}.</p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="rounded-card border border-ss-mauve/20 bg-ss-mauve/5 px-5 py-4 text-center font-inter text-lg text-ss-ink">
          Tu n&apos;apprends pas quatre matières séparées. Tu apprends à les
          <strong className="font-semibold"> assembler </strong>
          pour construire un système complet.
        </p>
      </section>

      {/* Cas de référence */}
      <section className="space-y-4">
        <H>Quatre cas pour t&apos;entraîner</H>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left font-inter text-sm">
            <caption className="sr-only">
              Pour chaque cas : entreprise cliente, prospect, action, type de lead,
              résultat commercial potentiel.
            </caption>
            <thead>
              <tr className="text-ss-muted">
                <th scope="col" className="border-b border-ss-mauve/15 px-3 py-2">Cas</th>
                <th scope="col" className="border-b border-ss-mauve/15 px-3 py-2">Entreprise cliente</th>
                <th scope="col" className="border-b border-ss-mauve/15 px-3 py-2">Prospect</th>
                <th scope="col" className="border-b border-ss-mauve/15 px-3 py-2">Action attendue</th>
                <th scope="col" className="border-b border-ss-mauve/15 px-3 py-2">Résultat potentiel</th>
              </tr>
            </thead>
            <tbody className="text-ss-ink">
              {CASES.map((c) => (
                <tr key={c.key} className="align-top">
                  <th scope="row" className="border-b border-ss-mauve/10 px-3 py-2 font-semibold">
                    {c.label}
                  </th>
                  <td className="border-b border-ss-mauve/10 px-3 py-2 text-ss-muted">{c.clientCompany}</td>
                  <td className="border-b border-ss-mauve/10 px-3 py-2 text-ss-muted">{c.idealProspect}</td>
                  <td className="border-b border-ss-mauve/10 px-3 py-2 text-ss-muted">{c.prospectAction}</td>
                  <td className="border-b border-ss-mauve/10 px-3 py-2 text-ss-muted">{c.potentialResult}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AutonomyCallout variant="autonomy">
        Avant de demander de l&apos;aide : relis la consigne, consulte le glossaire,
        utilise les ressources disponibles et formule précisément ce qui te bloque.
      </AutonomyCallout>
    </div>
  );
}
