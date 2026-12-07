import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  SIDEBAR_NAV,
  SIDEBAR_NAV_SECONDARY,
  SIDEBAR_NAV_ACCOUNT,
} from '@/constants/nav';
import { Button } from '@/components/ui/Button';
import { Logo } from './Logo';

interface SidebarProps {
  className?: string;
}

function NavItem({
  href,
  label,
  icon: Icon,
  exact,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
  onClick?: () => void;
}) {
  return (
    <NavLink
      to={href}
      end={exact}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-3 rounded-lg px-3 py-2 text-small font-medium transition-colors',
          isActive
            ? 'bg-ink text-white'
            : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className={cn(
              'h-4 w-4 shrink-0',
              isActive ? 'text-white' : 'text-ink-muted group-hover:text-ink',
            )}
          />
          <span>{label}</span>
        </>
      )}
    </NavLink>
  );
}

function SidebarInner({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mb-3 px-3 text-caption font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Workspace
        </div>
        <nav className="flex flex-col gap-1">
          {SIDEBAR_NAV.map((item) => (
            <NavItem key={item.href} {...item} onClick={onNavigate} />
          ))}
        </nav>

        <div className="mb-3 mt-8 px-3 text-caption font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Resources
        </div>
        <nav className="flex flex-col gap-1">
          {SIDEBAR_NAV_SECONDARY.map((item) => (
            <NavItem key={item.href} {...item} onClick={onNavigate} />
          ))}
        </nav>

        <div className="mb-3 mt-8 px-3 text-caption font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Personal
        </div>
        <nav className="flex flex-col gap-1">
          {SIDEBAR_NAV_ACCOUNT.map((item) => (
            <NavItem key={item.href} {...item} onClick={onNavigate} />
          ))}
        </nav>
      </div>

      <div className="border-t border-border p-4">
        <div className="rounded-xl border border-border bg-surface-muted p-4">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-pill bg-white px-2 py-0.5 text-caption font-semibold uppercase tracking-[0.12em] text-ink">
            <Sparkles className="h-3 w-3 text-accent" />
            Professional
          </div>
          <p className="text-small font-medium text-ink">Unlock Forecast Studio</p>
          <p className="mb-3 mt-1 text-caption text-ink-muted">
            Advanced predictions, unlimited datasets, and priority support.
          </p>
          <Button size="sm" fullWidth data-testid="upgrade-plan-btn">
            Upgrade plan
          </Button>
        </div>
      </div>
    </>
  );
}

export function Sidebar({ className }: SidebarProps) {
  return (
    <aside
      className={cn(
        'sticky top-header hidden h-[calc(100vh-var(--header-h))] w-64 shrink-0 border-r border-border bg-white lg:flex lg:flex-col',
        className,
      )}
      data-testid="dashboard-sidebar"
    >
      <SidebarInner />
    </aside>
  );
}

// Mobile version — a slide-in drawer triggered from the navbar.
export function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Auto-close on route change.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation"
        onClick={() => setOpen(true)}
        className="grid h-10 w-10 place-items-center rounded-lg text-ink hover:bg-surface-muted lg:hidden"
        data-testid="mobile-sidebar-toggle"
      >
        <Menu className="h-5 w-5" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              className="flex h-full w-72 max-w-[90vw] flex-col bg-white shadow-pop"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-4">
                <Logo />
                <button
                  type="button"
                  aria-label="Close navigation"
                  onClick={() => setOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <SidebarInner onNavigate={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
