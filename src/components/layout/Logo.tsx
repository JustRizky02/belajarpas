import { BookIcon } from '../ui/icons';

interface LogoProps {
  tone?: 'dark' | 'light';
  showMark?: boolean;
}

/** Logo: kotak hijau membulat berisi buku terbuka putih, diikuti teks (PRD 8.4). */
export function Logo({ tone = 'dark', showMark = true }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {showMark && (
        <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-brand text-white">
          <BookIcon className="h-5 w-5" />
        </span>
      )}
      <span className={`font-heading text-xl font-bold tracking-tight ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
        BelajarPas
      </span>
    </span>
  );
}
