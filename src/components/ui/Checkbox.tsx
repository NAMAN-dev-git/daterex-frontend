import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    const generatedId = React.useId();
    const cbId = id || generatedId;
    return (
      <label htmlFor={cbId} className={cn('inline-flex items-center gap-2.5 cursor-pointer text-small text-ink', className)}>
        <span className="relative inline-flex h-5 w-5 items-center justify-center">
          <input
            ref={ref}
            id={cbId}
            type="checkbox"
            className="peer h-5 w-5 appearance-none rounded-md border border-border bg-white transition-colors checked:border-ink checked:bg-ink focus-visible:shadow-focus"
            {...props}
          />
          <Check className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100" />
        </span>
        {label && <span>{label}</span>}
      </label>
    );
  },
);
Checkbox.displayName = 'Checkbox';
