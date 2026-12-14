import { LANDING } from '../data/landingContent';
import { Section } from '../components/layout/Section';
import { SectionTitle } from '../components/ui/SectionTitle';

export function HowItWorksSection() {
  const c = LANDING.howItWorks;
  return (
    <Section tone="white" labelledBy="how-title">
      <SectionTitle id="how-title">{c.title}</SectionTitle>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {c.steps.map((step, i) => (
          <li key={step.title}>
            <span
              aria-hidden="true"
              className="grid h-12 w-12 place-items-center rounded-full bg-brand font-heading text-lg font-bold text-white"
            >
              {i + 1}
            </span>
            <h3 className="mt-5 font-heading text-xl font-bold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70 sm:text-base">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
