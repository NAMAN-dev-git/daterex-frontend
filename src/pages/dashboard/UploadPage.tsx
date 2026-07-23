import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud,
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  Database,
  Wand2,
  CheckCircle2,
  X,
  RefreshCw,
  Plug,
  MoreHorizontal,
} from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { DataTable, type Column } from '@/components/ui/DataTable';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Avatar } from '@/components/ui/Avatar';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import { connectors, recentUploads, type UploadItem } from '@/data/mock';

type StagedFile = {
  id: string;
  name: string;
  sizeMb: number;
  progress: number;
  status: 'uploading' | 'analyzing' | 'ready';
};

const readinessChecks = [
  { key: 'schema', label: 'Schema recognised', tone: 'success' as const, detail: '24 columns typed automatically' },
  { key: 'nulls', label: 'Missing values', tone: 'warning' as const, detail: '1.6% cells empty — auto-imputable' },
  { key: 'dupes', label: 'Duplicate rows', tone: 'warning' as const, detail: '148 duplicates flagged for review' },
  { key: 'types', label: 'Data types', tone: 'success' as const, detail: 'No type violations detected' },
  { key: 'pii', label: 'PII exposure', tone: 'success' as const, detail: 'No sensitive fields found' },
  { key: 'freshness', label: 'Freshness', tone: 'success' as const, detail: 'Data covers last 14 months' },
];

const statusTone: Record<UploadItem['status'], 'success' | 'warning' | 'info'> = {
  ready: 'success',
  analyzing: 'info',
  issues: 'warning',
};

// Column render functions declared at module scope so ESLint's
// no-unstable-nested-components rule doesn't flag them as inline components.
const uploadColumns: Column<UploadItem>[] = [
  {
    key: 'name',
    header: 'File',
    cell: (row) => (
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-surface-muted text-ink-muted">
          <FileSpreadsheet className="h-4 w-4" />
        </div>
        <div>
          <div className="text-small font-semibold text-ink">{row.name}</div>
          <div className="text-caption text-ink-muted">
            {row.rows} rows · {row.columns} cols
          </div>
        </div>
      </div>
    ),
  },
  { key: 'size', header: 'Size', cell: (r) => <span className="text-ink">{r.size}</span> },
  {
    key: 'status',
    header: 'Status',
    cell: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge>,
  },
  {
    key: 'uploadedBy',
    header: 'Uploaded by',
    cell: (r) => (
      <div className="flex items-center gap-2">
        <Avatar size="xs" name={r.uploadedBy} />
        <span className="text-ink">{r.uploadedBy}</span>
      </div>
    ),
  },
  { key: 'when', header: 'When', cell: (r) => <span className="text-ink-muted">{r.when}</span> },
  {
    key: 'actions',
    header: '',
    align: 'right',
    width: '60px',
    cell: () => (
      <button
        aria-label="More options"
        className="grid h-8 w-8 place-items-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
    ),
  },
];

export function UploadPage() {
  const [dragging, setDragging] = useState(false);
  const [staged, setStaged] = useState<StagedFile[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = staged.find((s) => s.id === selectedId) ?? staged[0] ?? null;

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const now = Date.now();
    const items: StagedFile[] = Array.from(files).map((f, i) => ({
      id: `f-${now}-${i}`,
      name: f.name,
      sizeMb: Math.max(0.4, f.size / (1024 * 1024)),
      progress: 0,
      status: 'uploading',
    }));
    setStaged((prev) => [...items, ...prev]);
    if (items[0]) setSelectedId(items[0].id);
    // simulate progress
    items.forEach((it, i) => {
      const step = () => {
        setStaged((cur) =>
          cur.map((c) => {
            if (c.id !== it.id) return c;
            if (c.status === 'ready') return c;
            const next = Math.min(100, c.progress + Math.random() * 18 + 6);
            const status =
              next < 100 ? 'uploading' : c.status === 'uploading' ? 'analyzing' : 'ready';
            return { ...c, progress: next, status };
          }),
        );
      };
      const int = setInterval(step, 250 + i * 60);
      setTimeout(() => {
        clearInterval(int);
        setStaged((cur) => cur.map((c) => (c.id === it.id ? { ...c, progress: 100, status: 'analyzing' } : c)));
        setTimeout(() => {
          setStaged((cur) =>
            cur.map((c) => (c.id === it.id ? { ...c, progress: 100, status: 'ready' } : c)),
          );
        }, 1800);
      }, 3200 + i * 400);
    });
  };

  const columns = uploadColumns;

  return (
    <div className="mx-auto flex max-w-content flex-col gap-8" data-testid="upload-page">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Breadcrumb items={[{ label: 'Dashboard', href: ROUTES.dashboard }, { label: 'Upload data' }]} />
          <h1 className="mt-3 text-page-title font-semibold tracking-tight text-ink">
            Upload a dataset
          </h1>
          <p className="mt-2 max-w-xl text-body text-ink-muted">
            Bring your data in — Daterex will clean, type and analyse it automatically. CSV, Excel,
            JSON and Parquet supported up to 250MB.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" leftIcon={<Database className="h-4 w-4" />}>
            Connect a database
          </Button>
          <Button leftIcon={<Plug className="h-4 w-4" />}>Browse integrations</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        {/* Dropzone + staged files */}
        <div className="flex flex-col gap-6">
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              addFiles(e.dataTransfer.files);
            }}
            className={cn(
              'relative overflow-hidden rounded-3xl border-2 border-dashed bg-white p-14 text-center transition-colors',
              dragging
                ? 'border-brand-600 bg-brand-50/40'
                : 'border-border hover:border-ink/40',
            )}
            data-testid="dropzone"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, rgba(15,23,42,0.06) 1px, transparent 0)',
                backgroundSize: '22px 22px',
              }}
            />
            <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-ink text-white shadow-elevated">
              <UploadCloud className="h-6 w-6" />
            </div>
            <div className="relative mt-5 text-card-title font-semibold text-ink">
              Drag & drop files to analyse
            </div>
            <div className="relative mt-1 text-small text-ink-muted">
              or browse to select up to 20 files (CSV, Excel, JSON, Parquet · 250MB each)
            </div>
            <div className="relative mt-6">
              <input
                id="file-input"
                type="file"
                accept=".csv,.xlsx,.xls,.json,.parquet"
                multiple
                className="hidden"
                onChange={(e) => addFiles(e.target.files)}
              />
              <label htmlFor="file-input">
                <span className="inline-flex h-11 cursor-pointer items-center rounded-lg border border-border bg-white px-5 text-small font-medium text-ink hover:border-ink/30 hover:bg-surface-muted">
                  Choose files
                </span>
              </label>
            </div>
            <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2 text-caption text-ink-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-600" />
              Encrypted in transit and at rest · SOC 2 · GDPR
            </div>
          </label>

          {/* Staged files (in-flight uploads with progress) */}
          <AnimatePresence>
            {staged.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>In-flight uploads</CardTitle>
                    <CardDescription>Streaming to Daterex — auto-cleaning as we go.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    {staged.map((f) => (
                      <div
                        key={f.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedId(f.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(f.id);
                          }
                        }}
                        className={cn(
                          'w-full cursor-pointer rounded-xl border p-4 text-left transition-colors focus-visible:shadow-focus',
                          selectedId === f.id ? 'border-ink bg-surface-muted' : 'border-border bg-white hover:bg-surface-muted',
                        )}
                        aria-pressed={selectedId === f.id}
                      >
                        <div className="flex items-center gap-3">
                          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand-600 shadow-card">
                            <FileSpreadsheet className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div className="text-small font-semibold text-ink">{f.name}</div>
                              <div className="flex items-center gap-2">
                                <Badge
                                  tone={
                                    f.status === 'ready'
                                      ? 'success'
                                      : f.status === 'analyzing'
                                        ? 'info'
                                        : 'brand'
                                  }
                                  dot
                                >
                                  {f.status}
                                </Badge>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setStaged((cur) => cur.filter((x) => x.id !== f.id));
                                  }}
                                  aria-label={`Remove ${f.name}`}
                                  className="grid h-7 w-7 place-items-center rounded-md text-ink-muted hover:bg-white hover:text-ink"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                            <div className="mt-1 text-caption text-ink-muted">
                              {f.sizeMb.toFixed(2)} MB · {Math.round(f.progress)}%
                            </div>
                            <Progress
                              className="mt-3"
                              value={f.progress}
                              tone={f.status === 'ready' ? 'success' : 'brand'}
                              size="sm"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Recent uploads */}
          <div>
            <div className="mb-3 flex items-end justify-between">
              <div>
                <span className="eyebrow">History</span>
                <h2 className="mt-1 text-card-title font-semibold text-ink">Recent uploads</h2>
              </div>
              <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="h-3.5 w-3.5" />}>
                Refresh
              </Button>
            </div>
            <DataTable
              rowKey={(r) => r.id}
              columns={columns}
              data={recentUploads}
              emptyTitle="No uploads yet"
            />
          </div>
        </div>

        {/* Right column: file preview + readiness + connectors */}
        <aside className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>File preview</CardTitle>
              <CardDescription>
                {selected
                  ? `Sampled from ${selected.name}`
                  : 'Drop or select a file to see a live preview.'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selected ? (
                <div className="overflow-hidden rounded-xl border border-border">
                  <div className="grid grid-cols-4 gap-0 border-b border-border bg-surface-muted text-caption font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    {['id', 'region', 'revenue', 'date'].map((h) => (
                      <div key={h} className="px-3 py-2">
                        {h}
                      </div>
                    ))}
                  </div>
                  {[
                    ['1041', 'North America', '$12,480', '2025-04-12'],
                    ['1042', 'Europe', '$8,140', '2025-04-12'],
                    ['1043', 'Asia Pacific', '$14,206', '2025-04-13'],
                    ['1044', 'Latin America', '$3,820', '2025-04-13'],
                    ['1045', 'MEA', '$1,240', '2025-04-14'],
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-4 gap-0 border-t border-border text-small">
                      {row.map((cell, j) => (
                        <div key={j} className="truncate px-3 py-2 text-ink">
                          {cell}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-border bg-surface-muted p-10 text-center text-small text-ink-muted">
                  Preview will appear here.
                </div>
              )}
            </CardContent>
          </Card>

          {/* AI readiness */}
          <Card>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle>AI readiness</CardTitle>
                <CardDescription>Automated checks before analysis begins.</CardDescription>
              </div>
              <Badge tone="success" dot>
                92 / 100
              </Badge>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {readinessChecks.map((c) => (
                <div
                  key={c.key}
                  className="flex items-start gap-3 rounded-xl border border-border bg-white px-4 py-3"
                >
                  <span
                    className={cn(
                      'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full',
                      c.tone === 'success' && 'bg-emerald-50 text-emerald-600',
                      c.tone === 'warning' && 'bg-amber-50 text-amber-600',
                    )}
                  >
                    {c.tone === 'success' ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Wand2 className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div className="flex-1">
                    <div className="text-small font-semibold text-ink">{c.label}</div>
                    <div className="text-caption text-ink-muted">{c.detail}</div>
                  </div>
                </div>
              ))}
              <Button className="mt-1" leftIcon={<Sparkles className="h-4 w-4" />} fullWidth>
                Start analysis
              </Button>
            </CardContent>
          </Card>

          {/* Connectors */}
          <Card>
            <CardHeader>
              <CardTitle>Data connectors</CardTitle>
              <CardDescription>One-click integration with your stack.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {connectors.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center gap-3 rounded-xl border border-border bg-white p-3 transition-colors hover:bg-surface-muted"
                  >
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface-muted text-small font-bold text-ink">
                      {c.logo}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-small font-semibold text-ink">{c.name}</div>
                      <div className="truncate text-caption text-ink-muted">{c.category}</div>
                    </div>
                    {c.status === 'Connected' ? (
                      <Badge tone="success" dot>
                        On
                      </Badge>
                    ) : (
                      <button className="text-caption font-medium text-ink hover:underline">
                        Connect
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
