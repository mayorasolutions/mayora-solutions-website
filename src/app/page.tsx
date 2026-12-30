import { SingleScrollShell } from "@/components/home/SingleScrollShell";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesGatewaySection } from "@/components/home/ServicesGatewaySection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { ActionFooterSection } from "@/components/home/ActionFooterSection";

/**
 * HomePage
 * Strictly limited to 4 full-viewport sections wrapped in SingleScrollShell,
 * where each section routes inside dedicated corporate inner pages.
 */
export default function HomePage() {
  return (
    <SingleScrollShell>
      <HeroSection />
      <ServicesGatewaySection />
      <WhyChooseUsSection />
      <ActionFooterSection />
    </SingleScrollShell>
  );
}
