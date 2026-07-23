import * as React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1.5 text-small', className)}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {item.href && !isLast ? (
              <Link to={item.href} className="text-ink-muted hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span className={cn(isLast ? 'font-medium text-ink' : 'text-ink-muted')}>
                {item.label}
              </span>
            )}
            {!isLast && <ChevronRight className="h-3.5 w-3.5 text-ink-faint" />}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
