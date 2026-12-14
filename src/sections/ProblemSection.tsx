import { LANDING } from '../data/landingContent';
import { Section } from '../components/layout/Section';
import { Card } from '../components/ui/Card';
import { SectionTitle } from '../components/ui/SectionTitle';

export function ProblemSection() {
  const c = LANDING.problem;
  return (
    <Section tone="white" labelledBy="problem-title">
      <SectionTitle id="problem-title" className="max-w-xl">
        {c.title}
      </SectionTitle>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {c.cards.map((card) => (
          <Card key={card.title} tone="cream" className="p-6">
            <h3 className="font-heading text-lg font-bold">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{card.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
