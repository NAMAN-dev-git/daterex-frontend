import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Download,
  Share2,
  ChevronRight,
  Filter,
} from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Tabs } from '@/components/ui/Tabs';
import { Progress } from '@/components/ui/Progress';
import { useState } from 'react';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import {
  homeKpis,
  regions,
  revenueSeries,
  productMix,
  smartInsights,
  recommendations,
  qualityChecks,
} from '@/data/mock';
import {
  RevenueVsProfitChart,
  RegionalPerformanceChart,
  ProductMixChart,
} from '@/components/charts';

const rangeTabs = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'quarter', label: 'Quarter' },
  { value: 'year', label: 'Year' },
];

const impactTone: Record<string, 'danger' | 'warning' | 'info'> = {
  high: 'danger',
  medium: 'warning',
  low: 'info',
};

const statusIcon = {
  pass: CheckCircle2,
  warn: AlertCircle,
  fail: AlertCircle,
} as const;

const statusColor = {
  pass: 'text-emerald-600 bg-emerald-50',
  warn: 'text-amber-600 bg-amber-50',
  fail: 'text-rose-600 bg-rose-50',
} as const;

export function AnalyticsPage() {
  const [range, setRange] = useState('quarter');

  return (
    <div className="mx-auto flex max-w-content flex-col gap-8" data-testid="analytics-page">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Breadcrumb
            items={[{ label: 'Dashboard', href: ROUTES.dashboard }, { label: 'Dataset Analytics' }]}
          />
          <h1 className="mt-3 text-page-title font-semibold tracking-tight text-ink">
            Dataset Analytics
          </h1>
          <p className="mt-2 max-w-xl text-body text-ink-muted">
            Deep-dive into <span className="font-semibold text-ink">Sales_2025_Q2.csv</span> — 412,088
            rows, 24 columns, updated 4 minutes ago.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tabs tabs={rangeTabs} value={range} onChange={setRange} size="sm" />
          <Button variant="secondary" leftIcon={<Filter className="h-4 w-4" />}>
            Filters
          </Button>
          <Button leftIcon={<Sparkles className="h-4 w-4" />}>Ask AI</Button>
        </div>
      </div>

      {/* KPI cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {homeKpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
          >
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  {k.label}
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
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
      </section>

      {/* Revenue vs Profit chart */}
      <Card>
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div>
            <CardTitle>Revenue vs Profit</CardTitle>
            <CardDescription>Trailing 12 months · monthly, USD in thousands</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption">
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

      {/* Regional + Product mix */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Regional performance</CardTitle>
              <CardDescription>Revenue and YoY growth by region.</CardDescription>
            </div>
            <Badge tone="success" dot>
              Asia Pacific leads
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <div className="h-72 w-full">
                <RegionalPerformanceChart data={regions} />
              </div>
              <div className="flex flex-col gap-2">
                {regions.map((r) => (
                  <div
                    key={r.region}
                    className="flex items-center justify-between rounded-xl border border-border bg-white px-4 py-3"
                  >
                    <div>
                      <div className="text-small font-semibold text-ink">{r.region}</div>
                      <div className="text-caption text-ink-muted">${r.revenue}k</div>
                    </div>
                    <div
                      className={cn(
                        'inline-flex items-center gap-1 text-caption font-semibold',
                        r.growth >= 0 ? 'text-emerald-600' : 'text-state-danger',
                      )}
                    >
                      {r.growth >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {r.growth >= 0 ? '+' : ''}
                      {r.growth}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Product mix</CardTitle>
            <CardDescription>Revenue share by product line.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ProductMixChart data={productMix} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights + Recommendations */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <div className="mb-3 flex items-end justify-between">
            <div>
              <span className="eyebrow">Smart insights</span>
              <h2 className="mt-1 text-card-title font-semibold text-ink">What the data reveals</h2>
            </div>
            <Badge tone="brand">AI generated</Badge>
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
                <div className="mt-4 flex items-center gap-3">
                  <Button size="sm" variant="secondary">
                    View analysis
                  </Button>
                  <button className="text-caption font-medium text-ink hover:underline">
                    Dismiss
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-end justify-between">
            <div>
              <span className="eyebrow">AI recommendations</span>
              <h2 className="mt-1 text-card-title font-semibold text-ink">Actions worth taking</h2>
            </div>
            <span className="text-caption text-ink-muted">Confidence 92–96%</span>
          </div>
          <div className="flex flex-col gap-3">
            {recommendations.map((r) => (
              <Card key={r.id} className="flex items-start gap-4 p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-card-title font-semibold text-ink">{r.title}</span>
                    <Badge tone="outline">{r.category}</Badge>
                  </div>
                  <p className="mt-1 text-small text-ink-muted">{r.detail}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-pill bg-emerald-50 px-3 py-1 text-caption font-semibold text-emerald-700">
                      Projected impact {r.savings}
                    </span>
                    <button className="inline-flex items-center gap-1 text-caption font-medium text-ink hover:underline">
                      Explore plan <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
            <Card className="flex items-center gap-3 bg-surface-muted p-5">
              <Download className="h-4 w-4 text-ink" />
              <div className="flex-1 text-small">
                <div className="font-semibold text-ink">Export analysis</div>
                <div className="text-ink-muted">Download PDF, PPTX or CSV summary.</div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="secondary">
                  PDF
                </Button>
                <Button size="sm" variant="secondary" leftIcon={<Share2 className="h-3.5 w-3.5" />}>
                  Share
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </div>

      {/* Data quality panel */}
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <span className="eyebrow">Data quality</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">Trust in your dataset</h2>
          </div>
          <Badge tone="success" dot>
            Score 94 · A+
          </Badge>
        </div>
        <Card>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {qualityChecks.map((q) => {
              const Icon = statusIcon[q.status];
              return (
                <div
                  key={q.key}
                  className="flex items-start gap-3 rounded-xl border border-border bg-white p-4"
                >
                  <span className={cn('grid h-8 w-8 place-items-center rounded-full', statusColor[q.status])}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <div className="text-small font-semibold text-ink">{q.label}</div>
                    <div className="text-caption text-ink-muted">{q.detail}</div>
                  </div>
                </div>
              );
            })}
          </CardContent>
          <div className="border-t border-border p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Progress label="Overall trust score" value={94} tone="success" />
              <Progress label="AI readiness" value={92} tone="brand" />
            </div>
            <div className="mt-6 flex items-center gap-2 rounded-xl border border-border bg-surface-muted p-3 text-small">
              <ShieldCheck className="h-4 w-4 text-brand-600" />
              Fully compliant with SOC 2, GDPR and HIPAA. Row-level encryption enabled.
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
