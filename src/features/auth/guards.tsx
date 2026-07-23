import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';
import { ROUTES } from '@/constants/routes';

interface GuardProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: GuardProps) {
  const isAuthed = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthed) return <Navigate to={ROUTES.auth} replace />;
  return <>{children}</>;
}

export function GuestRoute({ children }: GuardProps) {
  const isAuthed = useAuthStore((s) => s.isAuthenticated);
  if (isAuthed) return <Navigate to={ROUTES.dashboard} replace />;
  return <>{children}</>;
}
