const BASE =
  'flex min-h-11 w-full items-center rounded-xl border bg-white px-4 py-3 text-left text-sm leading-snug transition-colors sm:text-[15px]';
const IDLE = 'border-ink/15 text-ink';
const SELECTED = 'border-2 border-brand bg-mint text-brand-deep font-medium';

interface StaticProps {
  variant: 'static';
  text: string;
  selected?: boolean;
}

interface InteractiveProps {
  variant?: 'interactive';
  /** Nama grup radio (id soal) */
  name: string;
  value: string;
  text: string;
  checked: boolean;
  disabled?: boolean;
  onSelect: (value: string) => void;
}

/**
 * Satu pilihan jawaban. Varian "interactive" memakai radio native (navigasi panah,
 * status terpilih, dan pembaca layar bekerja bawaan). Varian "static" hanya tampilan,
 * dipakai di kartu pratinjau landing page.
 */
export function AnswerOption(props: StaticProps | InteractiveProps) {
  if (props.variant === 'static') {
    return (
      <div data-selected={props.selected ? 'true' : 'false'} className={`${BASE} ${props.selected ? SELECTED : IDLE}`}>
        {props.text}
      </div>
    );
  }

  const { name, value, text, checked, disabled, onSelect } = props;
  return (
    <label
      className={`${BASE} cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand has-[:disabled]:cursor-not-allowed hover:border-brand ${
        checked ? SELECTED : IDLE
      }`}
    >
      <input
        type="radio"
        className="sr-only"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onSelect(value)}
      />
      {text}
    </label>
  );
}
