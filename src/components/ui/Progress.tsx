import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md';
  tone?: 'brand' | 'success' | 'warning' | 'danger';
  className?: string;
  label?: string;
}

const tones = {
  brand: 'bg-brand-600',
  success: 'bg-state-success',
  warning: 'bg-state-warning',
  danger: 'bg-state-danger',
} as const;

export function Progress({
  value,
  max = 100,
  size = 'md',
  tone = 'brand',
  className,
  label,
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <div className="flex items-center justify-between text-caption text-ink-muted">
          <span>{label}</span>
          <span className="font-semibold text-ink">{Math.round(pct)}%</span>
        </div>
      )}
      <div
        className={cn(
          'w-full overflow-hidden rounded-pill bg-surface-subtle',
          size === 'sm' ? 'h-1.5' : 'h-2',
        )}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={cn('h-full rounded-pill transition-[width] duration-500 ease-DEFAULT', tones[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
