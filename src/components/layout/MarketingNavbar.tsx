import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { Button } from '@/components/ui/Button';
import { Logo } from './Logo';
import { MARKETING_NAV } from '@/constants/nav';
import { ROUTES } from '@/constants/routes';
import { useAuthStore } from '@/store/auth';
import { cn } from '@/lib/utils';

export function MarketingNavbar() {
  const [open, setOpen] = useState(false);
  const isAuthed = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-40 border-b border-border/70 bg-white/85 backdrop-blur-md"
      data-testid="marketing-navbar"
    >
      <div className="container-page flex h-header items-center justify-between">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {MARKETING_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2 text-small font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          {isAuthed ? (
            <Button
              variant="primary"
              size="sm"
              data-testid="nav-dashboard-btn"
              onClick={() => navigate(ROUTES.dashboard)}
            >
              Open dashboard
            </Button>
          ) : (
            <>
              <NavLink
                to={ROUTES.auth}
                className="rounded-md px-3 py-2 text-small font-medium text-ink hover:bg-surface-muted"
                data-testid="nav-login-link"
              >
                Log in
              </NavLink>
              <Link to={ROUTES.auth}>
                <Button size="sm" data-testid="nav-get-started-btn">
                  Get started
                </Button>
              </Link>
            </>
          )}
        </div>
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen((s) => !s)}
          className="grid h-10 w-10 place-items-center rounded-lg text-ink hover:bg-surface-muted md:hidden"
          data-testid="nav-mobile-toggle"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-border md:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {MARKETING_NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-md px-3 py-2 text-body font-medium text-ink hover:bg-surface-muted',
                  )}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                <Link to={ROUTES.auth} onClick={() => setOpen(false)}>
                  <Button variant="secondary" fullWidth>
                    Log in
                  </Button>
                </Link>
                <Link to={ROUTES.auth} onClick={() => setOpen(false)}>
                  <Button fullWidth>Get started</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
