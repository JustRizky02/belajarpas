import { LANDING } from '../data/landingContent';
import { LEARNING_STYLES, STYLE_ORDER } from '../data/learningStyles';
import { Section } from '../components/layout/Section';
import { Badge, type BadgeTone } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { SectionTitle } from '../components/ui/SectionTitle';
import type { StyleId } from '../types/quiz';

const TONE: Record<StyleId, BadgeTone> = { visual: 'mint', auditori: 'sun', kinestetik: 'lilac' };

export function LearningStylesSection() {
  const c = LANDING.styles;
  return (
    <Section tone="mist" labelledBy="styles-title">
      <SectionTitle id="styles-title">{c.title}</SectionTitle>
      <p className="mt-3 text-base text-ink/70">{c.subtitle}</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {STYLE_ORDER.map((id) => (
          <Card key={id} className="p-6">
            <Badge tone={TONE[id]}>{LEARNING_STYLES[id].label}</Badge>
            <p className="mt-4 text-base leading-relaxed">{LEARNING_STYLES[id].summary}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
