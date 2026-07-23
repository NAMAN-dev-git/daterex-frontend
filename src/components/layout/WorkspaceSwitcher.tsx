import { useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useWorkspaceStore } from '@/store/workspace';
import { Badge } from '@/components/ui/Badge';

export function WorkspaceSwitcher() {
  const { workspaces, activeId, setActive } = useWorkspaceStore();
  const [open, setOpen] = useState(false);
  const active = workspaces.find((w) => w.id === activeId) ?? workspaces[0];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((s) => !s)}
        className={cn(
          'flex h-10 items-center gap-2.5 rounded-lg border border-border bg-white px-3 text-small font-medium text-ink transition-colors hover:border-ink/30 hover:bg-surface-muted',
        )}
        data-testid="workspace-switcher-btn"
      >
        <span className="grid h-6 w-6 place-items-center rounded-md bg-ink text-caption font-bold text-white">
          {active.name.charAt(0)}
        </span>
        <span className="hidden sm:inline">{active.name}</span>
        <ChevronsUpDown className="h-4 w-4 text-ink-muted" />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-full z-40 mt-2 w-72 overflow-hidden rounded-xl border border-border bg-white shadow-pop"
            >
              <div className="border-b border-border px-3 py-2 text-caption font-semibold uppercase tracking-[0.1em] text-ink-muted">
                Workspaces
              </div>
              <ul className="max-h-72 overflow-y-auto p-1">
                {workspaces.map((w) => (
                  <li key={w.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActive(w.id);
                        setOpen(false);
                      }}
                      className={cn(
                        'flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-small transition-colors hover:bg-surface-muted',
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="grid h-6 w-6 place-items-center rounded-md bg-ink text-caption font-bold text-white">
                          {w.name.charAt(0)}
                        </span>
                        <span className="font-medium text-ink">{w.name}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <Badge tone="outline" className="uppercase">
                          {w.plan}
                        </Badge>
                        {w.id === activeId && <Check className="h-4 w-4 text-ink" />}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border p-2">
                <button className="w-full rounded-md px-2.5 py-2 text-left text-small font-medium text-ink hover:bg-surface-muted">
                  + Create workspace
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
