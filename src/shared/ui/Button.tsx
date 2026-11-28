import { forwardRef } from 'react';

import { cn } from '@/shared/lib/cn';

import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'cta' | 'secondary' | 'ghost' | 'inverse';
type ButtonSize = 'sm' | 'md' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-primary)] text-[var(--color-text-inverse)] hover:bg-[var(--color-primary-hover)] font-semibold',
  cta: 'bg-[var(--color-primary-cta)] text-[var(--color-text-on-accent)] hover:bg-[var(--color-primary-cta-hover)] font-medium',
  secondary:
    'bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] hover:bg-[var(--color-surface-hover)] font-medium',
  ghost:
    'bg-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]',
  inverse:
    'bg-[var(--color-surface-inverse)] text-[var(--color-text-inverse)] hover:opacity-90 font-semibold shadow-[var(--shadow-card)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-[1.75rem] px-[0.75rem] text-xs rounded-[var(--radius-md)]',
  md: 'h-[2.125rem] px-[0.875rem] text-sm rounded-[var(--radius-md)]',
  icon: 'h-[2rem] w-[2rem] p-0 rounded-[var(--radius-full)]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'secondary', size = 'md', type = 'button', ...rest }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-[0.4375rem] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap select-none',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className,
        )}
        {...rest}
      />
    );
  },
);

Button.displayName = 'Button';
