import { Link } from 'react-router-dom';
import { Logo } from './Logo';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#product' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Enterprise', href: '/enterprise' },
      { label: 'Integrations', href: '/#integrations' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Changelog', href: '#' },
      { label: 'Security', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'DPA', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-white" data-testid="marketing-footer">
      <div className="container-page py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2 flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-small text-ink-muted">
              Transform data into decisions. Premium AI-powered business intelligence, built for
              modern teams.
            </p>
            <div className="flex items-center gap-1.5 text-caption font-medium uppercase tracking-[0.14em] text-ink-muted">
              <span className="inline-block h-2 w-2 rounded-full bg-state-success" />
              All systems normal
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <div className="text-caption font-semibold uppercase tracking-[0.12em] text-ink-muted">
                {col.title}
              </div>
              <ul className="flex flex-col gap-2 text-small text-ink">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith('/') ? (
                      <Link to={l.href} className="text-ink-muted transition-colors hover:text-ink">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} className="text-ink-muted transition-colors hover:text-ink">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-caption text-ink-muted md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Daterex, Inc. Transform data into decisions.</div>
          <div className="flex items-center gap-4">
            <span>SOC 2 Type II</span>
            <span>GDPR</span>
            <span>HIPAA Ready</span>
            <span>ISO 27001</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
