import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div
      className="min-h-screen bg-white text-ink antialiased"
      data-testid="auth-layout"
    >
      <Outlet />
    </div>
  );
}
