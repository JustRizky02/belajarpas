import { LANDING } from '../data/landingContent';
import { Section } from '../components/layout/Section';
import { CheckIcon } from '../components/ui/icons';
import { SectionTitle } from '../components/ui/SectionTitle';

export function BenefitsSection() {
  const c = LANDING.benefits;
  return (
    <Section tone="mint" labelledBy="benefits-title">
      <SectionTitle id="benefits-title" tone="deep" className="max-w-xl">
        {c.title}
      </SectionTitle>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {c.cards.map((card) => (
          <li key={card.title} className="flex gap-4 rounded-card bg-white p-5 sm:p-6">
            <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <h3 className="text-base font-semibold">{card.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{card.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
