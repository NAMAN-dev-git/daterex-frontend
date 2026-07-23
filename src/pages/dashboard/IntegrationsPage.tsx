import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  Search,
  Check,
  RefreshCw,
  Settings2,
  Plug,
  Sparkles,
  Zap,
  AlertTriangle,
  Loader2,
} from 'lucide-react';

import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import {
  integrations as seedIntegrations,
  integrationCategories,
  type IntegrationCard,
  type IntegrationStatus,
} from '@/data/mock2';

const statusMeta: Record<
  IntegrationStatus,
  { label: string; tone: 'success' | 'warning' | 'info' | 'danger'; dot: boolean }
> = {
  connected: { label: 'Connected', tone: 'success', dot: true },
  available: { label: 'Available', tone: 'info', dot: false },
  syncing: { label: 'Syncing', tone: 'info', dot: true },
  error: { label: 'Needs attention', tone: 'danger', dot: true },
};

export function IntegrationsPage() {
  const [items, setItems] = useState<IntegrationCard[]>(seedIntegrations);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState<(typeof integrationCategories)[number]>('All');

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items.filter((i) => {
      if (category !== 'All' && i.category !== category) return false;
      if (term && !`${i.name} ${i.category} ${i.description}`.toLowerCase().includes(term))
        return false;
      return true;
    });
  }, [items, category, q]);

  const counts = useMemo(
    () => ({
      total: items.length,
      connected: items.filter((i) => i.status === 'connected').length,
      syncing: items.filter((i) => i.status === 'syncing').length,
      error: items.filter((i) => i.status === 'error').length,
    }),
    [items],
  );

  const toggleConnect = (id: string) => {
    setItems((cur) =>
      cur.map((i) =>
        i.id === id
          ? {
              ...i,
              status: i.status === 'connected' ? 'available' : 'connected',
              lastSync: i.status !== 'connected' ? 'just now' : undefined,
            }
          : i,
      ),
    );
    const item = items.find((i) => i.id === id);
    if (item) {
      toast.success(
        item.status === 'connected'
          ? `${item.name} disconnected.`
          : `${item.name} connected. Initial sync started.`,
      );
    }
  };

  const sync = (id: string) => {
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, status: 'syncing' } : i)));
    setTimeout(() => {
      setItems((cur) =>
        cur.map((i) =>
          i.id === id ? { ...i, status: 'connected', lastSync: 'just now' } : i,
        ),
      );
      toast.success('Sync complete.');
    }, 1500);
  };

  return (
    <div className="mx-auto flex max-w-content flex-col gap-8" data-testid="integrations-page">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Breadcrumb
            items={[
              { label: 'Dashboard', href: ROUTES.dashboard },
              { label: 'Integrations Hub' },
            ]}
          />
          <h1 className="mt-3 text-page-title font-semibold tracking-tight text-ink">
            Integrations Hub
          </h1>
          <p className="mt-2 max-w-xl text-body text-ink-muted">
            Connect your warehouses, CRMs and productivity tools. Every integration is encrypted
            in transit and at rest.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" leftIcon={<Plug className="h-4 w-4" />}>
            Request integration
          </Button>
          <Button leftIcon={<Sparkles className="h-4 w-4" />}>Browse marketplace</Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Available', value: counts.total, tone: 'ink' },
          { label: 'Connected', value: counts.connected, tone: 'success' },
          { label: 'Currently syncing', value: counts.syncing, tone: 'info' },
          { label: 'Needs attention', value: counts.error, tone: 'danger' },
        ].map((s) => (
          <Card key={s.label} className="p-6">
            <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
              {s.label}
            </div>
            <div className="mt-3 text-page-title font-semibold tracking-tight text-ink">
              {s.value}
            </div>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            placeholder="Search integrations…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="h-11 w-full rounded-lg border border-border bg-white pl-9 pr-4 text-small text-ink placeholder:text-ink-faint focus:border-ink/40 focus:outline-none focus:shadow-focus"
            data-testid="integrations-search"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {integrationCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                'rounded-pill border px-3 py-1.5 text-caption font-medium transition-colors',
                category === c
                  ? 'border-ink bg-ink text-white'
                  : 'border-border bg-white text-ink hover:bg-surface-muted',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-surface-muted text-ink-muted">
            <Search className="h-4 w-4" />
          </div>
          <div className="text-card-title font-semibold text-ink">
            No integrations match &ldquo;{q}&rdquo;
          </div>
          <div className="mt-1 text-small text-ink-muted">Try clearing the filters.</div>
          <Button
            className="mt-6"
            variant="secondary"
            onClick={() => {
              setQ('');
              setCategory('All');
            }}
          >
            Reset filters
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((i) => {
            const meta = statusMeta[i.status];
            const isConnected = i.status === 'connected';
            const isSyncing = i.status === 'syncing';
            const isError = i.status === 'error';
            return (
              <Card key={i.id} className="flex h-full flex-col p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'grid h-11 w-11 place-items-center rounded-xl text-small font-bold',
                        i.color,
                      )}
                    >
                      {i.initial}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-card-title font-semibold text-ink">{i.name}</span>
                        {i.popular && <Badge tone="brand">Popular</Badge>}
                      </div>
                      <div className="text-caption text-ink-muted">{i.category}</div>
                    </div>
                  </div>
                  <Badge tone={meta.tone} dot={meta.dot}>
                    {isSyncing ? (
                      <span className="inline-flex items-center gap-1">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        {meta.label}
                      </span>
                    ) : (
                      meta.label
                    )}
                  </Badge>
                </div>
                <p className="mt-4 text-small text-ink-muted">{i.description}</p>
                <div className="mt-auto pt-5">
                  <div className="mb-3 flex items-center justify-between text-caption text-ink-muted">
                    <span>{i.lastSync ? `Last sync ${i.lastSync}` : 'Not yet synced'}</span>
                    {isError && (
                      <span className="inline-flex items-center gap-1 font-semibold text-state-danger">
                        <AlertTriangle className="h-3 w-3" /> Auth expired
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {isConnected ? (
                      <>
                        <Button
                          size="sm"
                          variant="secondary"
                          leftIcon={<Settings2 className="h-3.5 w-3.5" />}
                          fullWidth
                        >
                          Configure
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                          onClick={() => sync(i.id)}
                          aria-label="Sync now"
                        >
                          Sync
                        </Button>
                      </>
                    ) : isError ? (
                      <Button
                        size="sm"
                        leftIcon={<Zap className="h-3.5 w-3.5" />}
                        fullWidth
                        onClick={() => toggleConnect(i.id)}
                      >
                        Reconnect
                      </Button>
                    ) : isSyncing ? (
                      <Button size="sm" variant="secondary" fullWidth disabled loading>
                        Syncing…
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        leftIcon={<Plug className="h-3.5 w-3.5" />}
                        fullWidth
                        onClick={() => toggleConnect(i.id)}
                      >
                        Connect
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Footer help card */}
      <Card className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-[100px]"
        />
        <CardContent className="relative z-10 grid gap-6 p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-white/5 px-2.5 py-1 text-caption font-semibold uppercase tracking-[0.14em] text-white/80">
              <Check className="h-3 w-3 text-emerald-400" /> Zero-trust integrations
            </span>
            <h3 className="mt-3 text-card-title font-semibold">
              Missing an integration? We&rsquo;ll ship it.
            </h3>
            <p className="mt-1 max-w-xl text-small text-white/70">
              Request any tool we don&rsquo;t support and we&rsquo;ll deliver it in your workspace,
              typically within 10 business days.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button className="bg-white text-ink hover:bg-white/90">Request integration</Button>
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Read docs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
