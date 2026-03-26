import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth, Role } from '@/src/context/AuthContext';
import { Sidebar } from './Sidebar';

export function DashboardLayout({ allowedRoles }: { allowedRoles: Role[] }) {
  const { user, role } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to={`/${role}/dashboard`} replace />;
  }

  return (
    <div className="min-h-screen bg-ios-bg text-ios-text flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
        <Outlet />
      </main>
    </div>
  );
}
