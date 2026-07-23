import * as React from 'react';
import { UploadCloud, FileSpreadsheet, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface FileUploadProps {
  accept?: string;
  maxSizeMb?: number;
  onFiles?: (files: File[]) => void;
  className?: string;
  label?: string;
  hint?: string;
}

export function FileUpload({
  accept = '.csv,.xlsx,.xls,.json',
  maxSizeMb = 250,
  onFiles,
  className,
  label = 'Drag & drop your dataset',
  hint = 'or browse files (CSV, Excel, JSON up to 250MB)',
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [files, setFiles] = React.useState<File[]>([]);

  const handleFiles = (list: FileList | null) => {
    if (!list) return;
    const arr = Array.from(list).filter((f) => f.size <= maxSizeMb * 1024 * 1024);
    setFiles(arr);
    onFiles?.(arr);
  };

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors',
          dragging
            ? 'border-brand-600 bg-brand-50'
            : 'border-border bg-surface-muted hover:border-ink/40 hover:bg-white',
        )}
      >
        <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-600 shadow-card">
          <UploadCloud className="h-5 w-5" />
        </div>
        <div>
          <div className="text-body font-semibold text-ink">{label}</div>
          <div className="mt-0.5 text-small text-ink-muted">{hint}</div>
        </div>
        <Button type="button" variant="secondary" size="sm" onClick={() => inputRef.current?.click()}>
          Select files
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>

      {files.length > 0 && (
        <ul className="flex flex-col gap-2">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="flex items-center justify-between rounded-xl border border-border bg-white px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-surface-muted text-ink-muted">
                  <FileSpreadsheet className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-small font-medium text-ink">{f.name}</div>
                  <div className="text-caption text-ink-muted">
                    {(f.size / (1024 * 1024)).toFixed(2)} MB
                  </div>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Remove ${f.name}`}
                onClick={() =>
                  setFiles((s) => {
                    const next = s.filter((_, idx) => idx !== i);
                    onFiles?.(next);
                    return next;
                  })
                }
                className="grid h-8 w-8 place-items-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
