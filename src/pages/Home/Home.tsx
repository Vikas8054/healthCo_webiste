import { HeroSection } from '../../components/HeroSection/HeroSection';
import { Marquee } from '../../components/Marquee/Marquee';
import { StatsSection } from '../../components/StatsSection/StatsSection';
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection';
import { ProblemSection } from '../../components/ProblemSection/ProblemSection';
import { SolutionSection } from '../../components/SolutionSection/SolutionSection';
import { OrbitSection } from '../../components/OrbitSection/OrbitSection';
import { LifecycleSection } from '../../components/LifecycleSection/LifecycleSection';
import { AlignmentSection } from '../../components/AlignmentSection/AlignmentSection';
import { ModuleGridSection } from '../../components/ModuleGridSection/ModuleGridSection';
import { SecureByDesignSection } from '../../components/SecureByDesignSection/SecureByDesignSection';
import { ROICalculatorSection } from '../../components/ROICalculatorSection/ROICalculatorSection';
import { CustomerStoriesSection } from '../../components/CustomerStoriesSection/CustomerStoriesSection';
import { GetStartedSection } from '../../components/GetStartedSection/GetStartedSection';
import { HomeContactSection } from '../../components/HomeContactSection/HomeContactSection';

export function Home() {
  return (
    <>
      <HeroSection />
      <Marquee />
      <StatsSection />
      <TestimonialsSection />
      <ProblemSection />
      <SolutionSection />
      <OrbitSection />
      <LifecycleSection />
      <AlignmentSection />
      <ModuleGridSection />
      <SecureByDesignSection />
      <ROICalculatorSection />
      <CustomerStoriesSection />
      <GetStartedSection />
      <HomeContactSection />
    </>
  );
}
