import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Download,
  ChevronRight,
  TrendingUp,
  Cog,
  Play,
  Share2,
  Info,
} from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Tabs } from '@/components/ui/Tabs';
import { Progress } from '@/components/ui/Progress';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import { ForecastChart } from '@/components/charts/ForecastChart';
import {
  forecastSeries,
  scenarios as seedScenarios,
  forecastRecommendations,
  type Scenario,
} from '@/data/mock2';

const horizons = [
  { value: '30d', label: '30 days' },
  { value: 'q', label: '1 quarter' },
  { value: 'h', label: '6 months' },
  { value: 'y', label: '12 months' },
];

export function ForecastPage() {
  const [horizon, setHorizon] = useState('h');
  const [activeId, setActiveId] = useState<string>(seedScenarios[0].id);
  const [scenarios, setScenarios] = useState<Scenario[]>(seedScenarios);

  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  const updateDriver = (driverLabel: string, value: number) => {
    setScenarios((prev) =>
      prev.map((s) =>
        s.id === active.id
          ? {
              ...s,
              drivers: s.drivers.map((d) =>
                d.label === driverLabel ? { ...d, value } : d,
              ),
            }
          : s,
      ),
    );
  };

  const projectedOutcome = useMemo(() => {
    // Simple heuristic combining drivers into a $ output for the modeller.
    const [reps, spend, dealSize, winRate] = active.drivers.map((d) => d.value);
    const monthly = (reps * spend * (dealSize / 100) * (winRate / 100)) / 8;
    return {
      value: `$${(monthly * 12).toFixed(2)}M`.replace('$0.', '$'),
      delta: `+${(((monthly * 12) / 4.28 - 1) * 100).toFixed(1)}% vs base`,
    };
  }, [active]);

  return (
    <div className="mx-auto flex max-w-content flex-col gap-8" data-testid="forecast-page">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Breadcrumb
            items={[
              { label: 'Dashboard', href: ROUTES.dashboard },
              { label: 'Forecast Studio' },
            ]}
          />
          <div className="mt-3 flex items-center gap-3">
            <h1 className="text-page-title font-semibold tracking-tight text-ink">
              Forecast Studio
            </h1>
            <Badge tone="brand" dot>
              Model v2.1 · 98% CI
            </Badge>
          </div>
          <p className="mt-2 max-w-2xl text-body text-ink-muted">
            Compare scenarios, adjust drivers and project revenue with confidence bands. Every
            forecast is grounded in your live datasets.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tabs tabs={horizons} value={horizon} onChange={setHorizon} size="sm" />
          <Button variant="secondary" leftIcon={<Download className="h-4 w-4" />}>
            Export
          </Button>
          <Button leftIcon={<Share2 className="h-4 w-4" />}>Share</Button>
        </div>
      </div>

      {/* Forecast chart */}
      <Card>
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div>
            <CardTitle>Revenue forecast · {horizonLabel(horizon)}</CardTitle>
            <CardDescription>
              Confidence band shaded · dashed line is projected · today marked at reference.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-ink" /> Actual
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-brand-600" /> Forecast
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-4 rounded-sm bg-brand-100" /> 90% CI
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80 w-full">
            <ForecastChart data={forecastSeries} />
          </div>
        </CardContent>
      </Card>

      {/* Scenario picker */}
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <span className="eyebrow">Scenarios</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">Model your business</h2>
          </div>
          <Button variant="secondary" size="sm" leftIcon={<Cog className="h-3.5 w-3.5" />}>
            New scenario
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {scenarios.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={cn(
                'text-left transition-all',
                'rounded-2xl border bg-white p-5',
                activeId === s.id
                  ? 'border-ink shadow-elevated'
                  : 'border-border hover:border-ink/30 hover:shadow-card',
              )}
              data-testid={`scenario-${s.id}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex h-3 w-3 rounded-full"
                  style={{ background: s.color }}
                />
                <Badge tone={activeId === s.id ? 'brand' : 'outline'}>
                  {activeId === s.id ? 'Active' : 'Preview'}
                </Badge>
              </div>
              <div className="mt-3 text-card-title font-semibold text-ink">{s.name}</div>
              <p className="mt-1 line-clamp-2 text-small text-ink-muted">{s.description}</p>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-page-title font-semibold tracking-tight text-ink">
                    {s.outcome}
                  </div>
                  <div className="mt-0.5 text-caption text-emerald-600">{s.outcomeDelta}</div>
                </div>
                <div className="text-right">
                  <div className="text-caption text-ink-muted">Confidence</div>
                  <div className="text-small font-semibold text-ink">{s.confidence}%</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* Scenario modeller */}
        <Card>
          <CardHeader className="flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Scenario modeller</CardTitle>
              <CardDescription>
                Adjust the drivers for <span className="font-semibold text-ink">{active.name}</span>.
                Outcome updates live.
              </CardDescription>
            </div>
            <Button size="sm" leftIcon={<Play className="h-3.5 w-3.5" />}>
              Run simulation
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            {active.drivers.map((d) => (
              <div key={d.label}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-small font-semibold text-ink">{d.label}</div>
                  <div className="text-small font-semibold text-ink">
                    {d.value}
                    <span className="ml-1 text-caption text-ink-muted">{d.unit}</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={d.min}
                  max={d.max}
                  step={d.step}
                  value={d.value}
                  onChange={(e) => updateDriver(d.label, Number(e.target.value))}
                  className="w-full accent-ink"
                  aria-label={d.label}
                />
                <div className="mt-1 flex items-center justify-between text-caption text-ink-muted">
                  <span>{d.min}{d.unit}</span>
                  <span>{d.max}{d.unit}</span>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-surface-muted p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Projected outcome
                  </div>
                  <div className="mt-2 text-hero font-semibold tracking-tight text-ink">
                    {projectedOutcome.value}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 text-caption text-emerald-600">
                    <TrendingUp className="h-3 w-3" /> {projectedOutcome.delta}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-caption text-ink-muted">Model confidence</div>
                  <div className="mt-2 w-40">
                    <Progress value={active.confidence} tone="success" size="sm" />
                  </div>
                  <div className="mt-1 text-small font-semibold text-ink">{active.confidence}%</div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-caption text-ink-muted">
                <Info className="h-3.5 w-3.5" />
                Sensitivity: win-rate is the most influential lever this quarter (β = 0.42).
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI forecast recommendations */}
        <div className="flex flex-col gap-4">
          <div>
            <span className="eyebrow">AI recommendations</span>
            <h2 className="mt-1 text-card-title font-semibold text-ink">Where to focus next</h2>
          </div>
          {forecastRecommendations.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <Card className="p-5">
                <div className="flex items-center justify-between">
                  <Badge tone="brand">{r.category}</Badge>
                  <span className="text-caption font-semibold text-ink">Conf. {r.confidence}%</span>
                </div>
                <div className="mt-3 flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-white">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-card-title font-semibold text-ink">{r.title}</div>
                    <p className="mt-1 text-small text-ink-muted">{r.detail}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="rounded-pill bg-emerald-50 px-3 py-1 text-caption font-semibold text-emerald-700">
                        {r.impact}
                      </span>
                      <button className="inline-flex items-center gap-1 text-caption font-medium text-ink hover:underline">
                        Add to plan <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function horizonLabel(h: string) {
  switch (h) {
    case '30d':
      return 'Next 30 days';
    case 'q':
      return 'Next quarter';
    case 'h':
      return 'Next 6 months';
    default:
      return 'Next 12 months';
  }
}
