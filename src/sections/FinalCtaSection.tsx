import { LANDING } from '../data/landingContent';
import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { SectionTitle } from '../components/ui/SectionTitle';

export function FinalCtaSection({ onStart }: { onStart: () => void }) {
  const c = LANDING.finalCta;
  return (
    <Section tone="brand" labelledBy="cta-title">
      <div className="text-center">
        <SectionTitle id="cta-title" tone="light" className="mx-auto max-w-xl">
          {c.title}
        </SectionTitle>
        <div className="mt-8">
          <Button variant="light" size="lg" onClick={onStart}>
            {c.cta}
          </Button>
        </div>
      </div>
    </Section>
  );
}
