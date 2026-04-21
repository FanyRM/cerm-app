import { useEffect } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';
import { LoadingPage } from '@components/LoadingPage';

export function OpenRoutes() {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading && isAuthenticated) navigate('/tasks', { replace: true });
  }, [isAuthenticated, loading, navigate]);
  return <Outlet />;
}

export function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingPage />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export function AdminRoute() {
  const { user, loading } = useAuth();
  if (loading) return <LoadingPage />;
  const isAdmin = user?.roles?.includes('ADMIN') ?? false;
  if (!isAdmin) return <Navigate to="/403" replace />;
  return <Outlet />;
}
