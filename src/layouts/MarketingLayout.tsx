import { Outlet } from 'react-router-dom';
import { MarketingNavbar } from '@/components/layout/MarketingNavbar';
import { MarketingFooter } from '@/components/layout/MarketingFooter';

export function MarketingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white" data-testid="marketing-layout">
      <MarketingNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <MarketingFooter />
    </div>
  );
}
