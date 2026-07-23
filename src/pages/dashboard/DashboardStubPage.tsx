import { Link, useLocation } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

interface StubPageProps {
  title: string;
  description: string;
}

export function DashboardStubPage({ title, description }: StubPageProps) {
  const { pathname } = useLocation();
  const parts = pathname.split('/').filter(Boolean);

  return (
    <div className="mx-auto flex max-w-content flex-col gap-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Breadcrumb
            items={[
              { label: 'Dashboard', href: ROUTES.dashboard },
              { label: parts[parts.length - 1]?.replace(/^./, (c) => c.toUpperCase()) ?? '' },
            ]}
          />
          <h1 className="mt-3 text-page-title font-semibold tracking-tight text-ink">
            {title}
          </h1>
          <p className="mt-2 max-w-xl text-body text-ink-muted">{description}</p>
        </div>
        <Badge tone="brand" dot>
          Coming in Milestone 2
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Foundation complete</CardTitle>
          <CardDescription>
            The layout, navigation and permission model for this page are wired up. Feature
            content is scheduled for the next milestone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-3">
            <Link to={ROUTES.dashboard}>
              <Button variant="secondary">Back to overview</Button>
            </Link>
            <a href="mailto:hello@daterex.io">
              <Button>Request early access</Button>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
