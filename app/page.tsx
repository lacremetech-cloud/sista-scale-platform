import { SkipLink } from "@/components/ui/SkipLink";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { WhyDigital } from "@/components/sections/WhyDigital";
import { ServiceBusiness } from "@/components/sections/ServiceBusiness";
import { Mission } from "@/components/sections/Mission";
import { SystemFlow } from "@/components/sections/SystemFlow";
import { TwoSkills } from "@/components/sections/TwoSkills";
import { Pillars } from "@/components/sections/Pillars";
import { AutonomyAI } from "@/components/sections/AutonomyAI";
import { Transferable } from "@/components/sections/Transferable";
import { FinalCta } from "@/components/sections/FinalCta";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <WhyDigital />
        <ServiceBusiness />
        <Mission />
        <SystemFlow />
        <TwoSkills />
        <Pillars />
        <AutonomyAI />
        <Transferable />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
