import * as React from 'react';
import { cn } from '@/lib/utils';

type Tone = 'default' | 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'outline';

const tones: Record<Tone, string> = {
  default: 'bg-surface-subtle text-ink border border-transparent',
  brand: 'bg-brand-50 text-brand-700 border border-brand-100',
  success: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  warning: 'bg-amber-50 text-amber-700 border border-amber-100',
  danger: 'bg-rose-50 text-rose-700 border border-rose-100',
  info: 'bg-cyan-50 text-cyan-700 border border-cyan-100',
  outline: 'bg-white text-ink border border-border',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  dot?: boolean;
}

export function Badge({ className, tone = 'default', dot, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-caption font-medium uppercase tracking-[0.08em]',
        tones[tone],
        className,
      )}
      {...props}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />}
      {children}
    </span>
  );
}
