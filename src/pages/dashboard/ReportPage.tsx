import {
  Download,
  Share2,
  Printer,
  FileText,
  Mail,
  Link2,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Progress } from '@/components/ui/Progress';
import { Avatar } from '@/components/ui/Avatar';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import {
  businessHealth,
  homeKpis,
  regions,
  revenueSeries,
  productMix,
  recommendations,
  smartInsights,
} from '@/data/mock';
import {
  RevenueVsProfitChart,
  RegionalPerformanceChart,
  ProductMixChart,
} from '@/components/charts';

const impactTone: Record<string, 'danger' | 'warning' | 'info'> = {
  high: 'danger',
  medium: 'warning',
  low: 'info',
};

const healthAccent: Record<string, string> = {
  brand: 'bg-brand-50 text-brand-700',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
  danger: 'bg-rose-50 text-rose-700',
};

export function ReportPage() {
  return (
    <div className="mx-auto flex max-w-content flex-col gap-8" data-testid="report-page">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Breadcrumb
            items={[{ label: 'Dashboard', href: ROUTES.dashboard }, { label: 'Executive Report' }]}
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="min-w-0 text-page-title font-semibold tracking-tight text-ink">
              Q4 Executive Overview
            </h1>
            <Badge tone="success" dot>
              Ready to share
            </Badge>
          </div>
          <p className="mt-2 max-w-2xl text-body text-ink-muted">
            AI-generated boardroom brief · Compiled from 4 datasets · 12 charts · Refreshed 4
            minutes ago
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-ink-muted">
            <div className="inline-flex items-center gap-2">
              <Avatar size="xs" name="Naman Sharma" />
              Naman Sharma
            </div>
            <span>·</span>
            <span>Fiscal Q4 · FY 2025-26</span>
            <span>·</span>
            <span>Version 3</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" leftIcon={<Printer className="h-4 w-4" />}>
            Print
          </Button>
          <Button variant="secondary" leftIcon={<Download className="h-4 w-4" />}>
            Download PDF
          </Button>
          <Button leftIcon={<Share2 className="h-4 w-4" />}>Share report</Button>
        </div>
      </div>

      {/* Business health */}
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <span className="eyebrow">Business health</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">A composite view</h2>
          </div>
          <Badge tone="success" dot>
            Overall A+ · 94
          </Badge>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {businessHealth.map((h) => (
            <Card key={h.key} className="p-6">
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'inline-flex h-9 w-9 items-center justify-center rounded-xl text-caption font-bold uppercase tracking-[0.14em]',
                    healthAccent[h.tone],
                  )}
                >
                  {h.value}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
              </div>
              <div className="mt-4 text-card-title font-semibold text-ink">{h.label}</div>
              <div className="mt-1 text-caption text-ink-muted">{h.detail}</div>
              <Progress
                className="mt-4"
                value={h.score}
                tone={h.tone}
                size="sm"
              />
            </Card>
          ))}
        </div>
      </section>

      {/* Executive summary */}
      <Card>
        <CardHeader>
          <CardTitle>Executive summary</CardTitle>
          <CardDescription>Generated from your live datasets by Daterex AI.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-4 text-body leading-relaxed text-ink">
            <p>
              Q4 finished with revenue at{' '}
              <span className="font-semibold">$4.28M (+12.4% YoY)</span> and profit margin
              expanding to <span className="font-semibold">23.8%</span> (+2.1pts). Growth was led
              by the Western enterprise motion, which contributed 68% of net-new ARR. Retention
              improved 4.6pts across the Professional tier, and the recently shipped onboarding
              flow lifted SMB month-2 activation by 12pts.
            </p>
            <p>
              Cloud spend requires action —{' '}
              <span className="font-semibold">API costs spiked 34%</span> on a single vendor
              overnight, and 12 EC2 instances remain idle in the analytics account. The largest
              single risk is a concentration in three enterprise accounts (Orion, Northwind and
              Apex) representing 21% of ARR.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface-muted p-5">
            <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Top three moves
            </div>
            <ul className="mt-3 flex flex-col gap-3 text-small">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                Rebalance 3 SDRs into Enterprise West (+$412k projected)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                Rightsize idle EC2 fleet ($186k/yr saving)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                Launch retention campaign for March SMB cohort
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* KPI grid */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {homeKpis.map((k) => (
          <Card key={k.label} className="p-6">
            <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
              {k.label}
            </div>
            <div className="mt-3 text-page-title font-semibold tracking-tight text-ink">
              {k.value}
            </div>
            <div className="mt-1 inline-flex items-center gap-1 text-caption text-emerald-600">
              <TrendingUp className="h-3 w-3" />
              {k.delta}
              <span className="ml-1 text-ink-muted">{k.helper}</span>
            </div>
          </Card>
        ))}
      </section>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Revenue vs Profit</CardTitle>
              <CardDescription>Full-year performance, USD thousands.</CardDescription>
            </div>
            <div className="flex items-center gap-4 text-caption">
              <div className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-ink" /> Revenue
              </div>
              <div className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-brand-600" /> Profit
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <RevenueVsProfitChart data={revenueSeries} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Product mix</CardTitle>
            <CardDescription>Share of revenue by product line.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ProductMixChart data={productMix} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Regional performance</CardTitle>
          <CardDescription>Revenue and YoY growth by region.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-72 w-full">
            <RegionalPerformanceChart data={regions} />
          </div>
        </CardContent>
      </Card>

      {/* Insights + recommendations */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <div className="mb-3">
            <span className="eyebrow">Insights</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">What we learned</h2>
          </div>
          <div className="flex flex-col gap-3">
            {smartInsights.map((i) => (
              <Card key={i.id} className="p-5">
                <div className="flex items-center gap-3">
                  <Badge tone={impactTone[i.impact]}>{i.impact}</Badge>
                  <span className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {i.category}
                  </span>
                </div>
                <div className="mt-3 text-card-title font-semibold text-ink">{i.title}</div>
                <p className="mt-1 text-small text-ink-muted">{i.detail}</p>
              </Card>
            ))}
          </div>
        </section>
        <section>
          <div className="mb-3">
            <span className="eyebrow">Recommendations</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">Actions worth taking</h2>
          </div>
          <div className="flex flex-col gap-3">
            {recommendations.map((r) => (
              <Card key={r.id} className="flex items-start gap-4 p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="min-w-0 text-card-title font-semibold text-ink">{r.title}</span>
                    <Badge tone="outline">{r.category}</Badge>
                  </div>
                  <p className="mt-1 text-small text-ink-muted">{r.detail}</p>
                  <span className="mt-3 inline-flex rounded-pill bg-emerald-50 px-3 py-1 text-caption font-semibold text-emerald-700">
                    {r.savings}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* Export & Share footer */}
      <Card className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-brand-600/40 blur-[100px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-16 -bottom-16 h-72 w-72 rounded-full bg-accent/30 blur-[100px]"
        />
        <div className="relative z-10 grid gap-6 p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-white/5 px-2.5 py-1 text-caption font-semibold uppercase tracking-[0.14em] text-white/80">
              <ShieldCheck className="h-3 w-3 text-brand-400" /> Export & share
            </span>
            <h3 className="mt-3 text-card-title font-semibold">
              Get this report into the right hands.
            </h3>
            <p className="mt-1 max-w-xl text-small text-white/70">
              Export a boardroom-ready PDF or PPTX, or share a live link. Access can be revoked
              at any time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" leftIcon={<FileText className="h-4 w-4" />}>
              PDF
            </Button>
            <Button variant="secondary" leftIcon={<FileText className="h-4 w-4" />}>
              PPTX
            </Button>
            <Button variant="secondary" leftIcon={<Download className="h-4 w-4" />}>
              CSV
            </Button>
            <Button className="bg-white text-ink hover:bg-white/90" leftIcon={<Link2 className="h-4 w-4" />}>
              Copy share link
            </Button>
            <Button className="bg-accent text-white hover:bg-accent-hover" leftIcon={<Mail className="h-4 w-4" />}>
              Email
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
