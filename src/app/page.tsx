import { FaqSection } from '@/features/orcamento/components/FaqSection';
import { HeroSection } from '@/features/orcamento/components/HeroSection';
import { MethodologyTrack } from '@/features/orcamento/components/MethodologyTrack';
import { PortfolioShowcase } from '@/features/orcamento/components/PortfolioShowcase';
import { ServiceMatrix } from '@/features/orcamento/components/ServiceMatrix';
import { ServicesAndBudgetFlow } from '@/features/orcamento/components/ServicesAndBudgetFlow';
import { SiteFooter } from '@/features/orcamento/components/SiteFooter';
import { SiteHeader } from '@/features/orcamento/components/SiteHeader';
import { ValuePillars } from '@/features/orcamento/components/ValuePillars';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo-principal" tabIndex={-1}>
        <HeroSection />
        <ServicesAndBudgetFlow>
          <ServiceMatrix />
          <ValuePillars />
          <MethodologyTrack />
          <PortfolioShowcase />
          <FaqSection />
        </ServicesAndBudgetFlow>
      </main>
      <SiteFooter />
    </>
  );
}
