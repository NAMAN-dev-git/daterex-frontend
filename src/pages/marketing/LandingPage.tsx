import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Sparkles,
  ShieldCheck,
  Zap,
  Wand2,
  MessagesSquare,
  LineChart as LineChartIcon,
  Layers,
  Play,
} from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { ROUTES } from '@/constants/routes';

const partners = ['ORION', 'VELOCITY', 'ZENITH', 'APEX', 'LUMINA', 'FORTUNE 50'];

const modules = [
  {
    tag: '01 / Clean & extract',
    title: 'AI-powered dataset analysis.',
    description:
      'Upload a CSV, spreadsheet or database. Daterex cleans, profiles and prepares data for insights automatically.',
    icon: Wand2,
    bullets: ['Automatic data cleaning', 'Real-time risk detection', 'Schema-aware parsing'],
  },
  {
    tag: '02 / Natural interface',
    title: 'Ask questions. Get answers.',
    description:
      'A chat that speaks business. Ask about your data in plain English and see the reasoning behind every response.',
    icon: MessagesSquare,
    bullets: ['Grounded in your dataset', 'Cited answers', 'Follow-up suggestions'],
  },
  {
    tag: '03 / Predictive power',
    title: 'Forecast Studio.',
    description:
      'Model revenue, growth and risk with confidence bands. Compare scenarios and export decisions to the boardroom.',
    icon: LineChartIcon,
    bullets: ['Scenario modelling', '98% confidence bands', 'Executive-ready exports'],
  },
];

const stack = ['Snowflake', 'Salesforce', 'BigQuery', 'HubSpot', 'SAP', 'Postgres', 'Databricks', 'Slack'];

export function LandingPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 backdrop-grid"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand-100 blur-[140px] opacity-70"
        />

        <div className="container-page relative z-10 pt-16 pb-20 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="outline" className="mx-auto mb-6 border-border">
              <Sparkles className="h-3 w-3 text-accent" />
              Introducing Daterex v2 · Forecast Studio
            </Badge>
            <h1 className="text-hero font-semibold tracking-[-0.03em] text-ink sm:text-[56px] sm:leading-[60px]">
              Everything you need to <em className="text-serif-brand italic text-ink">understand</em> your business.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-body text-ink-muted sm:text-[18px]">
              Daterex turns raw data into executive-ready decisions. AI cleaning, chat, forecasts,
              and reports — one calm, premium workspace.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to={ROUTES.auth}>
                <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />} data-testid="hero-cta-primary">
                  Start free
                </Button>
              </Link>
              <a href="#product">
                <Button variant="secondary" size="lg" leftIcon={<Play className="h-4 w-4" />} data-testid="hero-cta-secondary">
                  Watch a 90-second demo
                </Button>
              </a>
            </div>
            <div className="mt-4 text-caption uppercase tracking-[0.14em] text-ink-faint">
              No credit card · Free preview · SOC 2 Type II
            </div>
          </div>

          {/* Preview mockup */}
          <div className="relative mx-auto mt-16 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl border border-border bg-white shadow-pop"
            >
              {/* Fake window chrome */}
              <div className="flex items-center gap-2 border-b border-border bg-surface-muted px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                <span className="ml-3 rounded-md bg-white px-2 py-0.5 text-caption text-ink-muted">
                  daterex.ai / workspace
                </span>
              </div>
              <div className="grid gap-0 md:grid-cols-[220px_minmax(0,1fr)]">
                <div className="border-r border-border bg-surface-muted p-4">
                  <div className="mb-3 text-caption font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    Workspace
                  </div>
                  <ul className="flex flex-col gap-1 text-small">
                    {['Overview', 'Analytics', 'Reports', 'Library', 'Integrations'].map((l, i) => (
                      <li
                        key={l}
                        className={`rounded-md px-2.5 py-1.5 ${i === 0 ? 'bg-ink text-white' : 'text-ink-muted'}`}
                      >
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Executive summary
                      </div>
                      <div className="mt-1 text-card-title font-semibold text-ink">
                        Q2 revenue jumped 18.4% — driven by Western region.
                      </div>
                    </div>
                    <Badge tone="success" dot>
                      AI Ready
                    </Badge>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                    {[
                      { l: 'Revenue', v: '$4.28M', d: '+12.4%' },
                      { l: 'Profit', v: '$1.02M', d: '+9.1%' },
                      { l: 'Orders', v: '38.2K', d: '+4.8%' },
                      { l: 'Customers', v: '9.4K', d: '+7.7%' },
                    ].map((k) => (
                      <div key={k.l} className="rounded-xl border border-border bg-white p-4">
                        <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          {k.l}
                        </div>
                        <div className="mt-1 text-card-title font-semibold text-ink">{k.v}</div>
                        <div className="mt-0.5 text-caption text-emerald-600">{k.d}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex items-end gap-1.5 rounded-xl border border-border bg-surface-muted p-4">
                    {[24, 32, 28, 44, 40, 52, 48, 62, 58, 74, 70, 88].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm bg-ink"
                        style={{ height: `${h}px`, opacity: 0.3 + i * 0.05 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
            {/* Floating badge */}
            <div className="absolute -right-4 -top-4 hidden rounded-2xl border border-border bg-white p-4 shadow-elevated md:block">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-600" />
                <span className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Zero-trust ready
                </span>
              </div>
              <div className="mt-1 text-small font-medium text-ink">SOC 2 · GDPR · ISO 27001</div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="border-y border-border bg-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8">
          <span className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Trusted by fast-growing teams
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {partners.map((p) => (
              <span
                key={p}
                className="text-small font-semibold uppercase tracking-[0.2em] text-ink-muted"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section id="product" className="container-page py-20 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">The platform</span>
          <h2 className="mt-3 text-section-title font-semibold tracking-tight text-ink sm:text-page-title">
            From data to decision, in three moves.
          </h2>
          <p className="mt-4 text-body text-ink-muted">
            A unified AI workspace for cleaning, exploring and predicting — without the tab
            circus.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {modules.map((m) => (
            <Card key={m.tag} className="p-2">
              <CardHeader>
                <div className="mb-2 inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  <m.icon className="h-4 w-4 text-brand-600" />
                  {m.tag}
                </div>
                <CardTitle>{m.title}</CardTitle>
                <CardDescription>{m.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-col gap-2 text-small">
                  {m.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-ink">
                      <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-surface-muted">
        <div className="container-page py-20">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div>
              <span className="eyebrow">Workflow</span>
              <h2 className="mt-3 text-section-title font-semibold tracking-tight text-ink sm:text-page-title">
                Built for the way your team already works.
              </h2>
              <p className="mt-4 max-w-md text-body text-ink-muted">
                Plug in a dataset or a warehouse. Daterex reads the shape of your business and
                turns it into decisions the whole company can act on.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Link to={ROUTES.auth}>
                  <Button rightIcon={<ArrowUpRight className="h-4 w-4" />}>Get started free</Button>
                </Link>
                <a href="#stack" className="text-small font-medium text-ink underline-offset-4 hover:underline">
                  See supported integrations →
                </a>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { n: '01', t: 'Upload', d: 'Connect a warehouse or drop a CSV — no schema config.', icon: Layers },
                { n: '02', t: 'AI process', d: 'Cleaning, anomaly checks, KPI extraction in seconds.', icon: Zap },
                { n: '03', t: 'Insights', d: 'Chat with your dataset and generate charts on demand.', icon: BarChart3 },
                { n: '04', t: 'Decisions', d: 'Executive-ready reports and forecasts, ready to share.', icon: Sparkles },
              ].map((step) => (
                <div
                  key={step.n}
                  className="rounded-2xl border border-border bg-white p-6 transition-shadow hover:shadow-elevated"
                >
                  <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Step {step.n}
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <step.icon className="h-4 w-4 text-brand-600" />
                    <span className="text-card-title font-semibold text-ink">{step.t}</span>
                  </div>
                  <p className="mt-2 text-small text-ink-muted">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="container-page py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Ecosystem</span>
          <h2 className="mt-3 text-section-title font-semibold tracking-tight text-ink sm:text-page-title">
            Built for your tech stack.
          </h2>
          <p className="mt-4 text-body text-ink-muted">
            Daterex plugs into warehouses, CRMs, SaaS tools and finance systems — securely.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stack.map((s) => (
            <div
              key={s}
              className="flex items-center justify-center rounded-xl border border-border bg-white px-4 py-6 text-small font-semibold text-ink"
            >
              {s}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-white sm:px-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand-600/40 blur-[100px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -bottom-24 h-96 w-96 rounded-full bg-accent/30 blur-[100px]"
          />
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <h3 className="max-w-xl text-section-title font-semibold tracking-tight sm:text-page-title">
                Start transforming your business today.
              </h3>
              <p className="mt-3 max-w-lg text-body text-white/70">
                Free during preview. Set up your workspace in under two minutes.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <Link to={ROUTES.auth}>
                <Button size="lg" variant="secondary" className="bg-white text-ink hover:bg-white/90" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Get started for free
                </Button>
              </Link>
              <a href="#">
                <Button size="lg" className="bg-accent text-white hover:bg-accent-hover">
                  Book a workshop
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
