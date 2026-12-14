import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'dark' | 'light' | 'secondary';
type Size = 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  /**
   * Tampil nonaktif tetapi tetap dapat difokuskan (aria-disabled). Klik tidak menjalankan onClick,
   * tetapi memanggil onSoftDisabledClick (dipakai untuk pesan "Pilih salah satu jawaban dulu ya.").
   */
  softDisabled?: boolean;
  onSoftDisabledClick?: () => void;
}

const VARIANTS: Record<Variant, string> = {
  primary: 'rounded-xl bg-brand text-white hover:bg-brand-dark focus-visible:outline-brand',
  dark: 'rounded-full bg-ink text-white hover:bg-black focus-visible:outline-brand',
  light: 'rounded-xl bg-white text-brand-deep hover:bg-mint focus-visible:outline-white',
  secondary: 'rounded-xl border border-ink/15 bg-white text-ink hover:bg-mist focus-visible:outline-brand',
};

const SIZES: Record<Variant, Record<Size, string>> = {
  primary: { md: 'px-6 text-base', lg: 'px-7 py-4 text-base' },
  light: { md: 'px-6 text-base', lg: 'px-7 py-4 text-base' },
  secondary: { md: 'px-6 text-base', lg: 'px-7 py-4 text-base' },
  dark: { md: 'px-5 text-sm', lg: 'px-6 text-base' },
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  softDisabled = false,
  onSoftDisabledClick,
  onClick,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    'inline-flex min-h-11 items-center justify-center gap-2 font-semibold transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
    softDisabled ? 'cursor-not-allowed opacity-50' : '',
    VARIANTS[variant],
    SIZES[variant][size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      aria-disabled={softDisabled || undefined}
      onClick={softDisabled ? () => onSoftDisabledClick?.() : onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
