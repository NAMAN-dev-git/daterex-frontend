import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Star,
  StarOff,
  FileText,
  BarChart3,
  Grid3x3,
  ListFilter,
  MoreHorizontal,
  Sparkles,
  Clock,
  Users,
  Plus,
} from 'lucide-react';

import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Tabs } from '@/components/ui/Tabs';
import { Avatar } from '@/components/ui/Avatar';
import { EmptyState } from '@/components/ui/EmptyState';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import {
  libraryItems as seedItems,
  libraryActivity,
  type LibraryItem,
} from '@/data/mock2';

const typeTabs = [
  { value: 'all', label: 'All' },
  { value: 'report', label: 'Reports' },
  { value: 'analysis', label: 'Analyses' },
  { value: 'dashboard', label: 'Dashboards' },
];

const typeMeta: Record<
  LibraryItem['type'],
  { label: string; icon: React.ComponentType<{ className?: string }>; tone: 'brand' | 'success' | 'info' }
> = {
  report: { label: 'Report', icon: FileText, tone: 'brand' },
  analysis: { label: 'Analysis', icon: Sparkles, tone: 'info' },
  dashboard: { label: 'Dashboard', icon: BarChart3, tone: 'success' },
};

export function LibraryPage() {
  const [items, setItems] = useState<LibraryItem[]>(seedItems);
  const [type, setType] = useState('all');
  const [q, setQ] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showFavorites, setShowFavorites] = useState(false);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items.filter((i) => {
      if (type !== 'all' && i.type !== type) return false;
      if (showFavorites && !i.starred) return false;
      if (term && !`${i.title} ${i.tag} ${i.owner}`.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [items, type, q, showFavorites]);

  const counts = useMemo(() => {
    return {
      total: items.length,
      report: items.filter((i) => i.type === 'report').length,
      analysis: items.filter((i) => i.type === 'analysis').length,
      dashboard: items.filter((i) => i.type === 'dashboard').length,
      starred: items.filter((i) => i.starred).length,
    };
  }, [items]);

  const toggleStar = (id: string) => {
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, starred: !i.starred } : i)));
  };

  return (
    <div className="mx-auto flex max-w-content flex-col gap-8" data-testid="library-page">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Breadcrumb
            items={[{ label: 'Dashboard', href: ROUTES.dashboard }, { label: 'Knowledge Library' }]}
          />
          <h1 className="mt-3 text-page-title font-semibold tracking-tight text-ink">
            Knowledge Library
          </h1>
          <p className="mt-2 max-w-xl text-body text-ink-muted">
            Every report, analysis and dashboard your team has created — searchable, versioned
            and shareable.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" leftIcon={<Filter className="h-4 w-4" />}>
            Advanced filters
          </Button>
          <Button leftIcon={<Plus className="h-4 w-4" />}>New item</Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total items', value: counts.total, tone: 'ink' },
          { label: 'Reports', value: counts.report, tone: 'brand' },
          { label: 'Dashboards', value: counts.dashboard, tone: 'success' },
          { label: 'Favorites', value: counts.starred, tone: 'accent' },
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

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,280px)]">
        {/* Main list */}
        <div className="flex flex-col gap-4">
          {/* Search bar + tabs */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                placeholder="Search reports, analyses or dashboards…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-white pl-9 pr-4 text-small text-ink placeholder:text-ink-faint focus:border-ink/40 focus:outline-none focus:shadow-focus"
                data-testid="library-search"
              />
            </div>
            <div className="flex items-center gap-2">
              <Tabs tabs={typeTabs} value={type} onChange={setType} size="sm" />
              <button
                onClick={() => setShowFavorites((s) => !s)}
                className={cn(
                  'inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-small font-medium transition-colors',
                  showFavorites
                    ? 'border-ink bg-ink text-white'
                    : 'border-border bg-white text-ink hover:bg-surface-muted',
                )}
                data-testid="library-favorites-toggle"
              >
                <Star className="h-3.5 w-3.5" />
                Favorites
              </button>
              <div className="inline-flex items-center rounded-lg border border-border bg-white p-0.5">
                <button
                  onClick={() => setView('grid')}
                  aria-label="Grid view"
                  className={cn(
                    'grid h-8 w-8 place-items-center rounded-md',
                    view === 'grid' ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  <Grid3x3 className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setView('list')}
                  aria-label="List view"
                  className={cn(
                    'grid h-8 w-8 place-items-center rounded-md',
                    view === 'list' ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  <ListFilter className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Items */}
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Search className="h-5 w-5" />}
              title="No items match your filters"
              description="Try clearing the search term or switching the type filter."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQ('');
                    setType('all');
                    setShowFavorites(false);
                  }}
                >
                  Reset filters
                </Button>
              }
            />
          ) : view === 'grid' ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((i, idx) => {
                const meta = typeMeta[i.type];
                const Icon = meta.icon;
                return (
                  <motion.div
                    key={i.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.28 }}
                  >
                    <Card className="group flex h-full flex-col p-5">
                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center gap-2">
                          <span className="grid h-9 w-9 place-items-center rounded-xl bg-surface-muted text-ink">
                            <Icon className="h-4 w-4" />
                          </span>
                          <Badge tone={meta.tone}>{meta.label}</Badge>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleStar(i.id)}
                          aria-label={i.starred ? 'Unstar' : 'Star'}
                          className={cn(
                            'grid h-8 w-8 place-items-center rounded-md',
                            i.starred
                              ? 'text-amber-500 hover:bg-amber-50'
                              : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                          )}
                        >
                          {i.starred ? (
                            <Star className="h-4 w-4 fill-current" />
                          ) : (
                            <StarOff className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      <div className="mt-3 text-card-title font-semibold text-ink line-clamp-2">
                        {i.title}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-caption text-ink-muted">
                        <Badge tone="outline">{i.tag}</Badge>
                        {i.charts !== undefined && <span>{i.charts} charts</span>}
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-5 text-caption text-ink-muted">
                        <div className="flex items-center gap-2">
                          <Avatar name={i.owner} size="xs" />
                          <span>{i.owner}</span>
                        </div>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {i.updated}
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <Card className="divide-y divide-border">
              {filtered.map((i) => {
                const meta = typeMeta[i.type];
                const Icon = meta.icon;
                return (
                  <div key={i.id} className="flex items-center gap-4 p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-muted text-ink">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-small font-semibold text-ink">
                          {i.title}
                        </span>
                        <Badge tone={meta.tone}>{meta.label}</Badge>
                        <Badge tone="outline">{i.tag}</Badge>
                      </div>
                      <div className="mt-0.5 flex items-center gap-3 text-caption text-ink-muted">
                        <span>Owner {i.owner}</span>
                        <span>·</span>
                        <span>{i.updated}</span>
                        <span>·</span>
                        <span>{i.views} views</span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleStar(i.id)}
                      aria-label={i.starred ? 'Unstar' : 'Star'}
                      className={cn(
                        'grid h-8 w-8 place-items-center rounded-md',
                        i.starred
                          ? 'text-amber-500'
                          : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                      )}
                    >
                      {i.starred ? (
                        <Star className="h-4 w-4 fill-current" />
                      ) : (
                        <StarOff className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      aria-label={`More options for ${i.title}`}
                      className="grid h-8 w-8 place-items-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </Card>
          )}
        </div>

        {/* Sidebar: activity + filters */}
        <aside className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <div className="divide-y divide-border">
              {libraryActivity.map((a) => (
                <div key={a.id} className="flex items-start gap-3 p-4">
                  <Avatar name={a.who} size="sm" />
                  <div className="flex-1 text-small text-ink">
                    <span className="font-semibold">{a.who}</span> {a.action}{' '}
                    <span className="font-medium">{a.target}</span>
                    <div className="mt-0.5 text-caption text-ink-muted">{a.when}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Popular tags</CardTitle>
            </CardHeader>
            <div className="flex flex-wrap gap-2 p-6 pt-0">
              {['Sales', 'Growth', 'Retention', 'Finance', 'Ops', 'Forecast', 'Marketing', 'Segments'].map((t) => (
                <button
                  key={t}
                  onClick={() => setQ(t)}
                  className="rounded-pill border border-border bg-white px-3 py-1 text-caption font-medium text-ink hover:bg-surface-muted"
                >
                  #{t}
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Owners</CardTitle>
            </CardHeader>
            <div className="p-6 pt-0">
              <div className="flex flex-col gap-2">
                {['Naman', 'Priya', 'Alex', 'Dana', 'Rhea'].map((o) => (
                  <div key={o} className="flex items-center gap-2 text-small text-ink">
                    <Avatar name={o} size="xs" />
                    <span className="flex-1">{o}</span>
                    <Users className="h-3 w-3 text-ink-muted" />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
