import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { serviceExamples } from "@/lib/content";

/** §3 — Un business de service, c'est quoi ? (exemples familiers). */
export function ServiceBusiness() {
  return (
    <Section id="service" labelledBy="service-title">
      <div className="mx-auto max-w-3xl text-center">
        <Badge withDot={false}>Un business de service</Badge>
        <h2
          id="service-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Tu ne vas pas vendre un produit. Tu vas résoudre un problème.
        </h2>
      </div>

      <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
        {serviceExamples.map((ex) => (
          <li key={ex.who}>
            <Card className="h-full">
              <p className="font-inter text-base text-ss-ink">
                <strong className="font-semibold">{ex.who}</strong> vend {ex.sells}.
              </p>
            </Card>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-8 max-w-3xl rounded-card border border-ss-mauve/20 bg-ss-mauve/5 px-5 py-4 text-center font-inter text-lg text-ss-ink">
        Une entreprise te paie parce que tu lui apportes une compétence, du temps et un
        résultat qu&apos;elle ne sait pas ou ne veut pas produire seule.
      </p>
    </Section>
  );
}
