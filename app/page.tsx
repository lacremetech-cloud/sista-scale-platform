import { SkipLink } from "@/components/ui/SkipLink";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Pillars } from "@/components/sections/Pillars";
import { Rails } from "@/components/sections/Rails";
import { Method } from "@/components/sections/Method";
import { MissionsPreview } from "@/components/sections/MissionsPreview";
import { AutonomyAI } from "@/components/sections/AutonomyAI";
import { FinalCta } from "@/components/sections/FinalCta";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <Manifesto />
        <Pillars />
        <Rails />
        <Method />
        <MissionsPreview />
        <AutonomyAI />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
