import { LANDING } from '../../data/landingContent';
import { Button } from '../ui/Button';
import { Container } from './Container';
import { Logo } from './Logo';

interface NavbarProps {
  /** active: landing page. locked: selama kuis, form, dan hasil (FR-05). */
  mode: 'active' | 'locked';
  onStart: () => void;
}

export function Navbar({ mode, onStart }: NavbarProps) {
  const locked = mode === 'locked';

  return (
    <header className="border-b border-ink/10 bg-white">
      <Container className="flex h-16 items-center justify-between gap-4">
        {locked ? (
          // Terkunci: bukan elemen interaktif, tidak bisa difokuskan.
          <span aria-label="BelajarPas">
            <Logo />
          </span>
        ) : (
          <button
            type="button"
            aria-label="BelajarPas, kembali ke atas halaman"
            onClick={() => window.scrollTo({ top: 0 })}
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <Logo />
          </button>
        )}
        <Button variant="dark" disabled={locked} onClick={onStart}>
          {LANDING.navCta}
        </Button>
      </Container>
    </header>
  );
}
