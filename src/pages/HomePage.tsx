import { HeroSection } from '@/components/home/HeroSection';
import { StatsSection } from '@/components/home/StatsSection';
import { ServicesSummary } from '@/components/home/ServicesSummary';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { Testimonials } from '@/components/home/Testimonials';
import { CtaBanner } from '@/components/home/CtaBanner';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSummary />
      <WhyChooseUs />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
