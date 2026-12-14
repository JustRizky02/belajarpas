import { LANDING } from '../data/landingContent';
import { Container } from '../components/layout/Container';
import { QuizPreviewCard } from '../components/quiz/QuizPreviewCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export function HeroSection({ onStart }: { onStart: () => void }) {
  const c = LANDING.hero;
  return (
    <section aria-labelledby="hero-title" className="bg-mist">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16 lg:py-24">
        <div>
          <Badge tone="sun">{c.badge}</Badge>
          <h1
            id="hero-title"
            className="mt-5 font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[56px]"
          >
            {c.title}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/70 sm:text-lg">{c.paragraph}</p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Button size="lg" onClick={onStart}>
              {c.cta}
            </Button>
            <p className="text-sm text-ink/70">{c.note}</p>
          </div>
        </div>
        <QuizPreviewCard />
      </Container>
    </section>
  );
}
