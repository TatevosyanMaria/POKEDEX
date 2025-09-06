import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

type Props = {
  redirectTo?: string;
  fallback?: React.ReactNode;
};

export const RequireAuth: React.FC<Props> = ({
  redirectTo = '/signin',
  fallback = <div style={{ padding: 20 }}>Checking auth…</div>,
}) => {
  const { user, status } = useSelector((s: RootState) => s.auth);
  const loading = status === 'loading' || status === 'idle';
  const location = useLocation();

  if (loading) return <>{fallback}</>;
  if (!user) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }
  return <Outlet />;
};
