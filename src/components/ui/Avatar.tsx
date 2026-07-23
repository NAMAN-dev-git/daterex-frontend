import * as React from 'react';
import { cn, initials } from '@/lib/utils';

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const sizes: Record<Size, string> = {
  xs: 'h-6 w-6 text-caption',
  sm: 'h-8 w-8 text-caption',
  md: 'h-10 w-10 text-small',
  lg: 'h-12 w-12 text-small',
  xl: 'h-16 w-16 text-body',
};

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  src?: string | null;
  size?: Size;
  ring?: boolean;
}

export function Avatar({ name, src, size = 'md', ring, className, ...props }: AvatarProps) {
  const [errored, setErrored] = React.useState(false);
  const showImg = src && !errored;
  return (
    <div
      className={cn(
        'relative grid place-items-center overflow-hidden rounded-full bg-ink text-white font-semibold',
        sizes[size],
        ring && 'ring-2 ring-white ring-offset-2 ring-offset-transparent',
        className,
      )}
      aria-label={name}
      {...props}
    >
      {showImg ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          onError={() => setErrored(true)}
        />
      ) : (
        <span>{initials(name) || '?'}</span>
      )}
    </div>
  );
}
