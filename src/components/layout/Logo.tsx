import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface LogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
  to?: string;
}

export function Logo({ variant = 'light', compact = false, className, to = '/' }: LogoProps) {
  const isDark = variant === 'dark';
  return (
    <Link
      to={to}
      className={cn('inline-flex items-baseline gap-0.5 no-tap-highlight', className)}
      aria-label="DATEREX home"
    >
      <span
        className={cn(
          'text-serif-brand text-[26px] leading-none tracking-tight',
          isDark ? 'text-white' : 'text-ink',
        )}
      >
        {compact ? 'D' : 'Daterex'}
      </span>
      <span
        className="text-serif-brand text-[26px] leading-none text-accent"
        aria-hidden="true"
      >
        .
      </span>
    </Link>
  );
}
