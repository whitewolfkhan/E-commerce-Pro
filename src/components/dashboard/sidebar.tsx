'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { RBACService, PERMISSIONS } from '@/lib/rbac';
import { RoleBadge } from '@/components/permission-gate';
import { cn } from '@/lib/utils';
import {
  HomeIcon,
  ShoppingBagIcon,
  ClipboardDocumentListIcon,
  UserGroupIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ShoppingCartIcon,
  XMarkIcon,
  UsersIcon,
  CurrencyDollarIcon,
  ArchiveBoxIcon,
  MegaphoneIcon
} from '@heroicons/react/24/outline';

const allNavigationItems = [
  { 
    name: 'Dashboard', 
    href: '/', 
    icon: HomeIcon,
    permission: PERMISSIONS.DASHBOARD_VIEW,
    description: 'Overview and key metrics'
  },
  { 
    name: 'Products', 
    href: '/products', 
    icon: ShoppingBagIcon,
    permission: PERMISSIONS.PRODUCTS_READ,
    description: 'Manage product catalog'
  },
  { 
    name: 'Orders', 
    href: '/orders', 
    icon: ClipboardDocumentListIcon,
    permission: PERMISSIONS.ORDERS_READ,
    description: 'View and manage orders'
  },
  { 
    name: 'Customers', 
    href: '/customers', 
    icon: UserGroupIcon,
    permission: PERMISSIONS.CUSTOMERS_READ,
    description: 'Customer management'
  },
  { 
    name: 'Analytics', 
    href: '/analytics', 
    icon: ChartBarIcon,
    permission: PERMISSIONS.ANALYTICS_READ,
    description: 'Business insights and reports'
  },
  { 
    name: 'Users', 
    href: '/users', 
    icon: UsersIcon,
    permission: PERMISSIONS.USERS_READ,
    description: 'User management',
    adminOnly: true
  },
  { 
    name: 'Finance', 
    href: '/finance', 
    icon: CurrencyDollarIcon,
    permission: PERMISSIONS.FINANCE_READ,
    description: 'Financial data and reports'
  },
  { 
    name: 'Inventory', 
    href: '/inventory', 
    icon: ArchiveBoxIcon,
    permission: PERMISSIONS.INVENTORY_READ,
    description: 'Inventory management'
  },
  { 
    name: 'Marketing', 
    href: '/marketing', 
    icon: MegaphoneIcon,
    permission: PERMISSIONS.MARKETING_READ,
    description: 'Marketing campaigns and content'
  },
  { 
    name: 'Settings', 
    href: '/settings', 
    icon: Cog6ToothIcon,
    permission: PERMISSIONS.SETTINGS_READ,
    description: 'System settings and configuration'
  },
];

interface SidebarProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ className, isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  // Filter navigation items based on user permissions
  const navigation = allNavigationItems.filter(item => {
    if (!user) return false;
    return RBACService.hasPermission(user, item.permission);
  });

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 transition-opacity lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        'fixed inset-y-0 left-0 z-50 flex h-full w-64 flex-col transform transition-transform duration-300 ease-in-out lg:static lg:transform-none',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        className
      )}>
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white dark:bg-gray-800 px-6 pb-4 shadow-sm border-r border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <div className="flex items-center">
              <ShoppingCartIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-gray-100 transition-colors">EcommercePro</span>
            </div>
            {/* Mobile close button */}
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          // Close mobile menu on navigation
                          if (window.innerWidth < 1024) {
                            onClose?.();
                          }
                        }}
                        className={cn(
                          isActive
                            ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400'
                            : 'text-gray-700 dark:text-gray-300 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700/50',
                          'group flex gap-x-3 rounded-md p-3 text-sm font-semibold leading-6 transition-all duration-200 hover:scale-[1.02] hover:shadow-sm touch-manipulation'
                        )}
                      >
                        <item.icon
                          className={cn(
                            isActive 
                              ? 'text-blue-700 dark:text-blue-400' 
                              : 'text-gray-400 dark:text-gray-500 group-hover:text-blue-700 dark:group-hover:text-blue-400',
                            'h-6 w-6 shrink-0 transition-colors'
                          )}
                          aria-hidden="true"
                        />
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
            
            {/* User Info Section */}
            {user && (
              <li className="mt-auto">
                <div className="-mx-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                        {user.name}
                      </p>
                      <div className="mt-1">
                        <RoleBadge role={user.role} className="text-xs" />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )}
          </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
