import { cn } from '@/lib/utils';
import { passwordStrength, type Strength } from './schemas';

const labels: Record<Strength, string> = {
  empty: 'Enter a password',
  weak: 'Weak',
  fair: 'Fair',
  strong: 'Strong',
};

const tones: Record<Strength, { bar: string; text: string }> = {
  empty: { bar: 'bg-border', text: 'text-ink-muted' },
  weak: { bar: 'bg-state-danger', text: 'text-state-danger' },
  fair: { bar: 'bg-state-warning', text: 'text-state-warning' },
  strong: { bar: 'bg-state-success', text: 'text-state-success' },
};

export function PasswordStrengthMeter({ value }: { value: string }) {
  const strength = passwordStrength(value);
  const filled = strength === 'empty' ? 0 : strength === 'weak' ? 1 : strength === 'fair' ? 2 : 3;

  return (
    <div className="flex flex-col gap-1.5" data-testid="password-strength">
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              'h-1.5 flex-1 rounded-pill transition-colors duration-300',
              i < filled ? tones[strength].bar : 'bg-border',
            )}
          />
        ))}
      </div>
      <div className={cn('text-caption font-medium', tones[strength].text)}>
        {labels[strength]}
      </div>
    </div>
  );
}
