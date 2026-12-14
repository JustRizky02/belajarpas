import { BenefitsSection } from '../sections/BenefitsSection';
import { FinalCtaSection } from '../sections/FinalCtaSection';
import { HeroSection } from '../sections/HeroSection';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { LearningStylesSection } from '../sections/LearningStylesSection';
import { ProblemSection } from '../sections/ProblemSection';

/** Halaman awal. Seluruh tombol "Mulai Kuis" memakai satu `onStart` yang sama (FR-02). */
export function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <>
      <HeroSection onStart={onStart} />
      <ProblemSection />
      <BenefitsSection />
      <HowItWorksSection />
      <LearningStylesSection />
      <FinalCtaSection onStart={onStart} />
    </>
  );
}
