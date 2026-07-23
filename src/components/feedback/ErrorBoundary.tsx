import * as React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface State {
  error: Error | null;
}

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // In production this would go to Sentry / Datadog etc.
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.error) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div
          role="alert"
          className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-4 px-6 text-center"
        >
          <div className="grid h-14 w-14 place-items-center rounded-full bg-rose-50 text-state-danger">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-page-title font-semibold tracking-tight text-ink">
              Something went sideways.
            </h2>
            <p className="mt-2 text-body text-ink-muted">
              An unexpected error broke this page. Reloading usually fixes it — the incident has
              been logged.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="secondary"
              leftIcon={<RefreshCw className="h-4 w-4" />}
              onClick={() => this.setState({ error: null })}
            >
              Try again
            </Button>
            <Button onClick={() => (window.location.href = '/')}>Back to home</Button>
          </div>
          {import.meta.env.DEV && (
            <pre className="mt-4 max-w-full overflow-auto rounded-lg border border-border bg-surface-muted p-3 text-left text-caption text-ink-muted">
              {this.state.error.message}
            </pre>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
