'use client';

import { useEffect, ReactNode, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Sidebar } from '@/components/dashboard/sidebar';
import { Header } from '@/components/dashboard/header';
import { useAuth } from '@/contexts/auth-context';
import { RealTimeNotifications } from './real-time-notifications';
import { RBACService } from '@/lib/rbac';

interface DashboardLayoutProps {
  children: ReactNode;
}

const publicRoutes = ['/login', '/register'];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isPublicRoute = publicRoutes.includes(pathname);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!loading) {
      if (!user && !isPublicRoute) {
        // Redirect to login if not authenticated and not on public route
        router.push('/login');
      } else if (user && isPublicRoute) {
        // Redirect to dashboard if authenticated and on public route
        router.push('/');
      } else if (user && !isPublicRoute) {
        // Check if user has permission to access current route
        const canAccess = RBACService.canAccessRoute(user, pathname);
        if (!canAccess) {
          router.push('/unauthorized');
        }
      }
    }
  }, [user, loading, isPublicRoute, router, pathname]);

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show public routes without dashboard layout
  if (isPublicRoute) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900">{children}</div>;
  }

  // Show dashboard layout for authenticated users
  if (user) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
        <Sidebar 
          isOpen={isMobileMenuOpen} 
          onClose={() => setIsMobileMenuOpen(false)}
        />
        <div className="flex flex-1 flex-col min-w-0">
          <Header 
            onMobileMenuClick={() => setIsMobileMenuOpen(true)}
          />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 px-2 sm:px-4 lg:px-6">
            <div className="py-4 sm:py-6">
              {children}
            </div>
          </main>
        </div>
        <RealTimeNotifications />
      </div>
    );
  }

  // Fallback loading state
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
    </div>
  );
}