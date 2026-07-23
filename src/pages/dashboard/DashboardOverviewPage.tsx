import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Upload,
  Sparkles,
  Plus,
  MessagesSquare,
  FileText,
  LineChart,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  ChevronRight,
} from 'lucide-react';

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { useAuthStore } from '@/store/auth';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import {
  homeKpis,
  recentWorkspaces,
  alerts,
  recentReports,
} from '@/data/mock';

const quickActions = [
  { label: 'Upload dataset', desc: 'Drop a CSV, Excel or JSON', icon: Upload, to: ROUTES.upload, tone: 'brand' as const },
  { label: 'New analysis', desc: 'Open Dataset Analytics', icon: LineChart, to: ROUTES.analytics, tone: 'ink' as const },
  { label: 'Ask AI', desc: 'Chat with your data', icon: MessagesSquare, to: ROUTES.chat, tone: 'accent' as const },
  { label: 'Executive report', desc: 'Boardroom-ready in seconds', icon: FileText, to: ROUTES.report, tone: 'muted' as const },
];

const severityTone = {
  critical: 'danger',
  warning: 'warning',
  info: 'info',
  success: 'success',
} as const;

const statusTone: Record<string, 'success' | 'warning' | 'info'> = {
  ready: 'success',
  draft: 'warning',
  processing: 'info',
};

export function DashboardOverviewPage() {
  const user = useAuthStore((s) => s.user);
  const firstName = (user?.fullName ?? 'there').split(' ')[0];
  const greeting = getGreeting();

  return (
    <div className="mx-auto flex max-w-content flex-col gap-8" data-testid="dashboard-overview">
      {/* Greeting */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="eyebrow">Home</span>
          <h1 className="mt-2 text-page-title font-semibold tracking-tight text-ink">
            {greeting}, {firstName}.
          </h1>
          <p className="mt-2 max-w-xl text-body text-ink-muted">
            Here&rsquo;s a live pulse on your workspace. Ask Daterex anything about your business
            below.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to={ROUTES.upload}>
            <Button variant="secondary" leftIcon={<Upload className="h-4 w-4" />} data-testid="quick-upload-btn">
              Upload dataset
            </Button>
          </Link>
          <Link to={ROUTES.analytics}>
            <Button leftIcon={<Plus className="h-4 w-4" />} data-testid="quick-new-analysis-btn">
              New analysis
            </Button>
          </Link>
        </div>
      </div>

      {/* AI Ask bar */}
      <Card className="p-1 shadow-elevated">
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 flex-1">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Ask Daterex anything about your business…"
              className="h-10 flex-1 bg-transparent text-body text-ink placeholder:text-ink-faint focus:outline-none"
              data-testid="dashboard-ask-input"
            />
          </div>
          <div className="hidden items-center gap-1 md:flex">
            <Badge tone="outline">Sales_2025</Badge>
            <Badge tone="outline">Q2</Badge>
          </div>
          <Link to={ROUTES.chat}>
            <Button size="sm" rightIcon={<ArrowRight className="h-4 w-4" />} data-testid="dashboard-ask-submit">
              Ask AI
            </Button>
          </Link>
        </div>
      </Card>

      {/* Quick actions */}
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <span className="eyebrow">Quick actions</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">Jump into work</h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((a) => (
            <Link key={a.label} to={a.to}>
              <Card className="group h-full p-6 transition-all hover:-translate-y-0.5 hover:border-ink/20">
                <div
                  className={cn(
                    'mb-4 grid h-10 w-10 place-items-center rounded-xl',
                    a.tone === 'brand' && 'bg-brand-50 text-brand-700',
                    a.tone === 'ink' && 'bg-ink text-white',
                    a.tone === 'accent' && 'bg-rose-50 text-accent',
                    a.tone === 'muted' && 'bg-surface-muted text-ink',
                  )}
                >
                  <a.icon className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-small font-semibold text-ink">{a.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-1 text-caption text-ink-muted">{a.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* KPI Cards */}
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <span className="eyebrow">Business pulse</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">Key metrics</h2>
          </div>
          <span className="hidden text-caption text-ink-muted sm:inline">Last updated 4m ago</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeKpis.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <Card className="p-6">
                <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {k.label}
                </div>
                <div className="mt-3 text-page-title font-semibold tracking-tight text-ink">
                  {k.value}
                </div>
                <div
                  className={cn(
                    'mt-1 inline-flex items-center gap-1 text-caption',
                    k.positive ? 'text-emerald-600' : 'text-state-danger',
                  )}
                >
                  {k.positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {k.delta}
                  <span className="ml-1 text-ink-muted">{k.helper}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        {/* Recent workspaces */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <div>
              <span className="eyebrow">Recent workspaces</span>
              <h2 className="mt-1 text-card-title font-semibold text-ink">Where you left off</h2>
            </div>
            <Link to={ROUTES.dashboard} className="text-caption font-medium text-ink hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {recentWorkspaces.map((w) => (
              <Card key={w.id} className="p-5">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      'grid h-10 w-10 place-items-center rounded-lg text-body font-bold text-white',
                      w.color,
                    )}
                  >
                    {w.initial}
                  </div>
                  <Badge tone="outline">{w.plan}</Badge>
                </div>
                <div className="mt-3 text-card-title font-semibold text-ink">{w.name}</div>
                <div className="mt-3 flex items-center justify-between text-caption text-ink-muted">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {w.members}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {w.updated}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* AI Recommendation */}
        <section>
          <div className="mb-3">
            <span className="eyebrow">Today&rsquo;s recommendation</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">From Daterex AI</h2>
          </div>
          <Card className="relative overflow-hidden bg-ink text-white">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-accent/25 blur-[80px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-brand-600/40 blur-[80px]"
            />
            <div className="relative z-10 p-6">
              <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-white/5 px-2.5 py-1 text-caption font-semibold uppercase tracking-[0.14em] text-white/80">
                <Sparkles className="h-3 w-3 text-accent" /> AI recommendation
              </span>
              <h3 className="mt-4 text-card-title font-semibold">
                Rebalance sales headcount to the West region.
              </h3>
              <p className="mt-2 text-small text-white/70">
                Shift 3 SDRs from LATAM into Enterprise West. Projected impact next quarter:
              </p>
              <div className="mt-4 text-hero font-semibold tracking-tight">+$412K</div>
              <div className="mt-1 text-caption text-white/60">Confidence 96% · Model v2.1</div>
              <div className="mt-5 flex items-center gap-2">
                <Button className="bg-white text-ink hover:bg-white/90">Explore plan</Button>
                <Button variant="ghost" className="text-white hover:bg-white/10">
                  Dismiss
                </Button>
              </div>
            </div>
          </Card>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Business alerts */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <div>
              <span className="eyebrow">Business alerts</span>
              <h2 className="mt-1 text-card-title font-semibold text-ink">
                What needs your attention
              </h2>
            </div>
            <span className="text-caption text-ink-muted">{alerts.length} live</span>
          </div>
          <Card className="divide-y divide-border">
            {alerts.map((a) => (
              <div key={a.id} className="flex items-start gap-4 p-4">
                <Badge tone={severityTone[a.severity]} dot>
                  {a.severity}
                </Badge>
                <div className="flex-1">
                  <div className="text-small font-semibold text-ink">{a.title}</div>
                  <div className="mt-0.5 text-caption text-ink-muted">{a.detail}</div>
                </div>
                <span className="whitespace-nowrap text-caption text-ink-muted">{a.time}</span>
              </div>
            ))}
          </Card>
        </section>

        {/* Recent reports */}
        <section>
          <div className="mb-3 flex items-end justify-between">
            <div>
              <span className="eyebrow">Recent reports</span>
              <h2 className="mt-1 text-card-title font-semibold text-ink">Boardroom-ready</h2>
            </div>
            <Link to={ROUTES.report} className="text-caption font-medium text-ink hover:underline">
              New report →
            </Link>
          </div>
          <Card className="divide-y divide-border">
            {recentReports.map((r) => (
              <Link
                key={r.id}
                to={ROUTES.report}
                className="flex items-center gap-4 p-4 transition-colors hover:bg-surface-muted"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-muted text-ink-muted">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate text-small font-semibold text-ink">{r.title}</div>
                  <div className="mt-0.5 flex items-center gap-2 text-caption text-ink-muted">
                    <span>{r.type}</span>
                    <span>·</span>
                    <span>{r.charts} charts</span>
                    <span>·</span>
                    <Avatar name={r.author} size="xs" />
                    <span>{r.author}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={statusTone[r.status]}>{r.status}</Badge>
                  <span className="hidden text-caption text-ink-muted sm:inline">{r.updated}</span>
                  <ChevronRight className="h-4 w-4 text-ink-muted" />
                </div>
              </Link>
            ))}
          </Card>
        </section>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 5) return 'Good night';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}
