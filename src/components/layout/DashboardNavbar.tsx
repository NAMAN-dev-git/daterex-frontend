import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Search, Settings, ChevronDown, HelpCircle, UserCog } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';

import { Logo } from './Logo';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';
import { MobileSidebar } from './Sidebar';
import { Avatar } from '@/components/ui/Avatar';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/auth';
import { ROUTES } from '@/constants/routes';

export function DashboardNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const { user, clearSession } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    setConfirmLogout(false);
    toast.success('Signed out.');
    navigate(ROUTES.auth);
  };

  return (
    <header
      className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur"
      data-testid="dashboard-navbar"
    >
      <div className="flex h-header items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <MobileSidebar />
          <Logo />
          <span className="hidden h-6 w-px bg-border md:block" />
          <div className="hidden md:block">
            <WorkspaceSwitcher />
          </div>
        </div>

        <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2">
          <div className="hidden md:flex">
            <label className="relative w-72 max-w-[32vw]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                placeholder="Search anything…"
                className="h-10 w-full rounded-lg border border-border bg-surface-muted pl-9 pr-16 text-small text-ink placeholder:text-ink-faint focus:border-brand-600 focus:bg-white focus:outline-none focus:shadow-focus"
                data-testid="global-search"
              />
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-white px-1.5 py-0.5 font-mono text-caption text-ink-muted">
                Ctrl K
              </span>
            </label>
          </div>

          <button
            type="button"
            aria-label="Notifications"
            className="relative grid h-10 w-10 place-items-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
            data-testid="notifications-btn"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((s) => !s)}
              className="flex items-center gap-2 rounded-lg px-1.5 py-1 transition-colors hover:bg-surface-muted"
              data-testid="user-menu-btn"
            >
              <Avatar size="sm" name={user?.fullName ?? 'Guest'} />
              <span className="hidden max-w-32 truncate text-small font-medium text-ink md:inline">
                {user?.fullName ?? 'Guest'}
              </span>
              <ChevronDown className="h-4 w-4 text-ink-muted" />
            </button>
            <AnimatePresence>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setMenuOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-full z-40 mt-2 w-64 overflow-hidden rounded-xl border border-border bg-white shadow-pop"
                  >
                    <div className="border-b border-border px-4 py-3">
                      <div className="text-small font-semibold text-ink">
                        {user?.fullName ?? 'Guest'}
                      </div>
                      <div className="truncate text-caption text-ink-muted">
                        {user?.email ?? '—'}
                      </div>
                    </div>
                    <div className="p-1">
                      <Link
                        to={ROUTES.account}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-small text-ink hover:bg-surface-muted"
                      >
                        <UserCog className="h-4 w-4 text-ink-muted" /> Account
                      </Link>
                      <Link
                        to={ROUTES.settings}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-small text-ink hover:bg-surface-muted"
                      >
                        <Settings className="h-4 w-4 text-ink-muted" /> Settings
                      </Link>
                      <a
                        href="#"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-small text-ink hover:bg-surface-muted"
                      >
                        <HelpCircle className="h-4 w-4 text-ink-muted" /> Help & docs
                      </a>
                    </div>
                    <div className="border-t border-border p-1">
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          setConfirmLogout(true);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-small text-state-danger hover:bg-rose-50"
                        data-testid="user-menu-logout"
                      >
                        <LogOut className="h-4 w-4" /> Sign out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Modal
        open={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        title="Sign out of Daterex?"
        description="You will need to sign back in to access your workspace."
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmLogout(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleLogout} data-testid="confirm-logout-btn">
              Sign out
            </Button>
          </>
        }
      >
        <div />
      </Modal>
    </header>
  );
}
