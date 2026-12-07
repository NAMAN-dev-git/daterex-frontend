import { Outlet } from 'react-router-dom';
import { DashboardNavbar } from '@/components/layout/DashboardNavbar';
import { Sidebar } from '@/components/layout/Sidebar';

export function DashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-muted" data-testid="dashboard-layout">
      <DashboardNavbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
