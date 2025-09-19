'use client';

import { useState } from 'react';
import { BellIcon, MagnifyingGlassIcon, ChevronDownIcon, ArrowRightOnRectangleIcon, Bars3Icon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuth } from '@/contexts/auth-context';
import { Card } from '@/components/ui/card';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  onMobileMenuClick?: () => void;
}

export function Header({ title = 'Dashboard', subtitle, onMobileMenuClick }: HeaderProps) {
  const { user, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Admin': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200';
      case 'Manager': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200';
      case 'Seller': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200';
      case 'Viewer': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors">
      <div className="mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden mr-3 hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={onMobileMenuClick}
          >
            <Bars3Icon className="h-6 w-6 text-gray-600 dark:text-gray-300" aria-hidden="true" />
            <span className="sr-only">Open sidebar</span>
          </Button>
          
          <div>
            <h1 className="text-lg font-bold leading-7 text-gray-900 dark:text-gray-100 sm:text-xl lg:text-2xl xl:text-3xl transition-colors truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400 transition-colors hidden sm:block">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-x-2 sm:gap-x-4">
          {/* Search */}
          <div className="relative hidden lg:block">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 dark:text-gray-500" aria-hidden="true" />
            </div>
            <input
              id="search"
              name="search"
              className="block w-full rounded-md border-0 bg-gray-50 dark:bg-gray-700 py-1.5 pl-10 pr-3 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 sm:text-sm sm:leading-6 transition-colors"
              placeholder="Search..."
              type="search"
            />
          </div>

          {/* Mobile Search Button */}
          <Button variant="ghost" size="icon" className="lg:hidden hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" aria-hidden="true" />
            <span className="sr-only">Search</span>
          </Button>

          {/* Theme Toggle */}
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="hidden sm:flex hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <BellIcon className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600 dark:text-gray-300" aria-hidden="true" />
            <span className="sr-only">View notifications</span>
          </Button>

          {/* Profile dropdown */}
          <div className="relative">
            <Button 
              variant="ghost" 
              className="flex items-center gap-x-2 px-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <img
                className="h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-gray-200 dark:ring-gray-600"
                src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'}
                alt="Profile"
              />
              <span className="hidden md:flex md:items-center">
                <span className="ml-2 text-sm font-semibold leading-6 text-gray-900 dark:text-gray-100 transition-colors">
                  {user?.name || 'User'}
                </span>
              </span>
              <ChevronDownIcon className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 hidden sm:block" />
            </Button>

            {/* Profile Menu */}
            {showProfileMenu && (
              <Card className="absolute right-0 mt-2 w-48 sm:w-56 origin-top-right rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                <div className="py-1">
                  <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-600">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {user?.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {user?.email}
                    </p>
                    <span className={`inline-flex mt-2 px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(user?.role || '')}`}>
                      {user?.role}
                    </span>
                  </div>
                  
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center"
                  >
                    <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
                    Sign out
                  </button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close menu */}
      {showProfileMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowProfileMenu(false)}
        />
      )}
    </header>
  );
}
