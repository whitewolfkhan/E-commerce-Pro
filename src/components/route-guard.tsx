'use client';

import React, { ReactNode, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { RBACService } from '@/lib/rbac';
import { User } from '@/types';

interface RouteGuardProps {
  children: ReactNode;
  permission?: string;
  permissions?: string[];
  role?: User['role'];
  roles?: User['role'][];
  requireAll?: boolean;
  redirectTo?: string;
  showLoading?: boolean;
  fallback?: ReactNode;
}

/**
 * Route Guard Component
 * Protects routes based on user permissions and roles
 * Redirects unauthorized users or shows fallback content
 */
export function RouteGuard({
  children,
  permission,
  permissions = [],
  role,
  roles = [],
  requireAll = false,
  redirectTo = '/login',
  showLoading = true,
  fallback = null,
}: RouteGuardProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (loading) return;

    // If no user, redirect to login
    if (!user) {
      router.push(redirectTo);
      return;
    }

    let authorized = true;

    // Check single permission
    if (permission) {
      authorized = RBACService.hasPermission(user, permission);
    }

    // Check multiple permissions
    if (permissions.length > 0) {
      authorized = requireAll 
        ? RBACService.hasAllPermissions(user, permissions)
        : RBACService.hasAnyPermission(user, permissions);
    }

    // Check single role
    if (role) {
      authorized = user.role === role;
    }

    // Check multiple roles
    if (roles.length > 0) {
      authorized = roles.includes(user.role);
    }

    if (!authorized) {
      if (fallback === null) {
        router.push('/unauthorized');
        return;
      }
    }

    setIsAuthorized(authorized);
    setIsChecking(false);
  }, [user, loading, permission, permissions, role, roles, requireAll, redirectTo, router, fallback]);

  // Show loading spinner while checking authentication
  if (loading || isChecking) {
    return showLoading ? (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    ) : null;
  }

  // Show fallback content if not authorized and fallback is provided
  if (!isAuthorized && fallback !== null) {
    return <>{fallback}</>;
  }

  // Show children if authorized
  return isAuthorized ? <>{children}</> : null;
}

/**
 * Page Guard Component
 * Automatically checks route permissions based on current pathname
 */
export function PageGuard({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (loading) return;

    // If no user, redirect to login
    if (!user) {
      router.push('/login');
      return;
    }

    // Check if user can access current route
    const canAccess = RBACService.canAccessRoute(user, pathname);
    
    if (!canAccess && fallback === null) {
      router.push('/unauthorized');
      return;
    }

    setIsAuthorized(canAccess);
    setIsChecking(false);
  }, [user, loading, pathname, router, fallback]);

  // Show loading while checking
  if (loading || isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show fallback if not authorized and fallback is provided
  if (!isAuthorized && fallback !== null) {
    return <>{fallback}</>;
  }

  // Show children if authorized
  return isAuthorized ? <>{children}</> : null;
}

/**
 * Admin Route Guard
 * Quick wrapper for admin-only routes
 */
export function AdminRoute({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RouteGuard role="Admin" fallback={fallback}>
      {children}
    </RouteGuard>
  );
}

/**
 * Manager+ Route Guard
 * For routes accessible to Manager and Admin
 */
export function ManagerRoute({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RouteGuard roles={['Admin', 'Manager']} fallback={fallback}>
      {children}
    </RouteGuard>
  );
}

/**
 * Staff+ Route Guard
 * For routes accessible to Staff, Manager, and Admin
 */
export function StaffRoute({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RouteGuard roles={['Admin', 'Manager', 'Seller']} fallback={fallback}>
      {children}
    </RouteGuard>
  );
}

/**
 * Authenticated Route Guard
 * For routes that require any authenticated user
 */
export function AuthenticatedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return user ? <>{children}</> : null;
}

/**
 * Guest Route Guard
 * For routes that should only be accessible to non-authenticated users (like login page)
 */
export function GuestRoute({ children, redirectTo = '/' }: { children: ReactNode; redirectTo?: string }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push(redirectTo);
    }
  }, [user, loading, router, redirectTo]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return !user ? <>{children}</> : null;
}

/**
 * Unauthorized Page Component
 * Default page to show when user doesn't have permission
 */
export function UnauthorizedPage() {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
            <svg
              className="h-6 w-6 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
              />
            </svg>
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">Access Denied</h3>
          <p className="mt-1 text-sm text-gray-500">
            You don't have permission to access this page.
          </p>
          {user && (
            <p className="mt-2 text-xs text-gray-400">
              Current role: <span className="font-medium">{RBACService.getRoleDisplayName(user.role)}</span>
            </p>
          )}
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              onClick={() => router.back()}
            >
              Go Back
            </button>
            <button
              type="button"
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              onClick={() => router.push('/')}
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RouteGuard;