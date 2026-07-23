import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Spinner({ className, size = 20 }: { className?: string; size?: number }) {
  return (
    <Loader2
      className={cn('animate-spin text-ink-muted', className)}
      width={size}
      height={size}
      aria-label="Loading"
    />
  );
}

export function PageSpinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <Spinner size={28} />
      <p className="text-small text-ink-muted">{label}</p>
    </div>
  );
}
