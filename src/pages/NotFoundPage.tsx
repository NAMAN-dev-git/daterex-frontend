import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, LineChart, MessagesSquare, Upload } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/layout/Logo';
import { ROUTES } from '@/constants/routes';

const shortcuts = [
  { icon: LineChart, label: 'Open dashboard', to: ROUTES.dashboard },
  { icon: Upload, label: 'Upload a dataset', to: ROUTES.upload },
  { icon: MessagesSquare, label: 'Ask AI a question', to: ROUTES.chat },
  { icon: Compass, label: 'Explore the platform', to: ROUTES.landing },
];

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      <div className="container-page pt-8">
        <Logo />
      </div>
      <div className="container-page relative flex flex-1 items-center py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[600px] opacity-70"
          style={{
            background:
              'radial-gradient(60% 60% at 30% 40%, rgba(37,99,235,0.10), transparent 60%)',
          }}
        />
        <div className="relative z-10 grid w-full items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Error 404</span>
            <h1 className="mt-3 text-hero font-semibold tracking-tight text-ink">
              This page took an unscheduled detour.
            </h1>
            <p className="mt-4 max-w-md text-body text-ink-muted">
              The URL you followed doesn&rsquo;t exist in this workspace. Let&rsquo;s get you back
              to something useful.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => navigate(-1)}
                data-testid="not-found-back-btn"
              >
                Go back
              </Button>
              <Link to={ROUTES.landing}>
                <Button variant="secondary">Back to home</Button>
              </Link>
            </div>
            <div className="mt-10 grid gap-2 sm:grid-cols-2">
              {shortcuts.map((s) => (
                <Link
                  key={s.label}
                  to={s.to}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-small font-medium text-ink transition-all hover:-translate-y-0.5 hover:shadow-card"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-muted text-ink">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1">{s.label}</span>
                  <span className="text-ink-muted transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto flex h-96 w-96 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-border bg-surface-muted" />
              <div className="absolute inset-6 rounded-full border border-border bg-white" />
              <span className="relative text-[280px] leading-none font-serif tracking-tighter text-ink">
                4
              </span>
              <motion.span
                aria-hidden
                animate={{ y: [0, -8, 0], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 3.6, repeat: Infinity }}
                className="absolute left-1/2 top-[38%] block h-6 w-6 -translate-x-1/2 rounded-full bg-accent"
              />
              <span className="absolute right-6 text-[280px] leading-none font-serif tracking-tighter text-ink">
                4
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
