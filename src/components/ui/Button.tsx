import * as React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
type Size = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const base =
  'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap select-none transition-all duration-200 ease-DEFAULT disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none no-tap-highlight rounded-lg';

const variants: Record<Variant, string> = {
  primary:
    'bg-ink text-white hover:bg-ink/90 shadow-card hover:shadow-elevated active:scale-[0.98]',
  secondary:
    'bg-white text-ink border border-border hover:border-ink/30 hover:bg-surface-muted active:scale-[0.98]',
  outline:
    'bg-transparent text-ink border border-border hover:border-ink hover:bg-surface-muted',
  ghost: 'bg-transparent text-ink hover:bg-surface-subtle',
  danger:
    'bg-state-danger text-white hover:bg-state-danger/90 shadow-card active:scale-[0.98]',
  success:
    'bg-state-success text-white hover:bg-state-success/90 shadow-card active:scale-[0.98]',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3 text-small',
  md: 'h-11 px-5 text-small',
  lg: 'h-12 px-6 text-body',
  icon: 'h-10 w-10 p-0',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth,
      children,
      disabled,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      {children && <span>{children}</span>}
      {!loading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  ),
);
Button.displayName = 'Button';
