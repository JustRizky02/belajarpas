import { LANDING } from '../../data/landingContent';
import { Container } from './Container';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-ink">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Logo tone="light" showMark={false} />
        <p className="max-w-md text-sm text-[#b8bec8] sm:text-right">{LANDING.footer}</p>
      </Container>
    </footer>
  );
}
