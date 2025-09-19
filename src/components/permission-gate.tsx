'use client';

import React, { ReactNode } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { RBACService } from '@/lib/rbac';
import { User } from '@/types';

interface PermissionGateProps {
  children: ReactNode;
  permission?: string;
  permissions?: string[];
  role?: User['role'];
  roles?: User['role'][];
  requireAll?: boolean;
  fallback?: ReactNode;
  uiElement?: {
    type: 'buttons' | 'sections' | 'tabs';
    key: string;
  };
}

/**
 * Permission Gate Component
 * Controls access to UI elements based on user permissions, roles, or UI element restrictions
 */
export function PermissionGate({
  children,
  permission,
  permissions = [],
  role,
  roles = [],
  requireAll = false,
  fallback = null,
  uiElement,
}: PermissionGateProps) {
  const { user } = useAuth();

  // Check single permission
  if (permission) {
    if (!RBACService.hasPermission(user, permission)) {
      return <>{fallback}</>;
    }
  }

  // Check multiple permissions
  if (permissions.length > 0) {
    const hasPermission = requireAll 
      ? RBACService.hasAllPermissions(user, permissions)
      : RBACService.hasAnyPermission(user, permissions);
    
    if (!hasPermission) {
      return <>{fallback}</>;
    }
  }

  // Check single role
  if (role) {
    if (!user || user.role !== role) {
      return <>{fallback}</>;
    }
  }

  // Check multiple roles
  if (roles.length > 0) {
    if (!user || !roles.includes(user.role)) {
      return <>{fallback}</>;
    }
  }

  // Check UI element restrictions
  if (uiElement) {
    if (!RBACService.canShowUIElement(user, uiElement.type, uiElement.key)) {
      return <>{fallback}</>;
    }
  }

  return <>{children}</>;
}

/**
 * Role Badge Component
 * Displays user role with appropriate styling
 */
export function RoleBadge({ role, className = '' }: { role: User['role']; className?: string }) {
  const roleColor = RBACService.getRoleColor(role);
  const displayName = RBACService.getRoleDisplayName(role);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColor} ${className}`}>
      {displayName}
    </span>
  );
}

/**
 * Permission Status Component
 * Shows whether current user has specific permissions (useful for debugging)
 */
export function PermissionStatus({ 
  permission, 
  permissions = [], 
  className = '' 
}: { 
  permission?: string; 
  permissions?: string[]; 
  className?: string;
}) {
  const { user } = useAuth();

  if (!user) {
    return <div className={`text-red-600 text-sm ${className}`}>Not authenticated</div>;
  }

  const checkPermission = permission 
    ? RBACService.hasPermission(user, permission)
    : permissions.length > 0 
      ? RBACService.hasAnyPermission(user, permissions)
      : true;

  return (
    <div className={`text-sm ${checkPermission ? 'text-green-600' : 'text-red-600'} ${className}`}>
      {checkPermission ? '✓ Allowed' : '✗ Denied'}
    </div>
  );
}

/**
 * Conditional Render Hook
 * Hook for conditional rendering based on permissions
 */
export function usePermissionCheck() {
  const { user } = useAuth();

  return {
    hasPermission: (permission: string) => RBACService.hasPermission(user, permission),
    hasAnyPermission: (permissions: string[]) => RBACService.hasAnyPermission(user, permissions),
    hasAllPermissions: (permissions: string[]) => RBACService.hasAllPermissions(user, permissions),
    hasRole: (role: User['role']) => user?.role === role,
    hasAnyRole: (roles: User['role'][]) => user ? roles.includes(user.role) : false,
    canShowUIElement: (type: 'buttons' | 'sections' | 'tabs', key: string) => 
      RBACService.canShowUIElement(user, type, key),
    canAccessRoute: (route: string) => RBACService.canAccessRoute(user, route),
    user,
  };
}

/**
 * Admin Only Component
 * Quick shorthand for admin-only access
 */
export function AdminOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <PermissionGate role="Admin" fallback={fallback}>
      {children}
    </PermissionGate>
  );
}

/**
 * Manager Plus Component
 * For Manager and Admin access
 */
export function ManagerPlus({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <PermissionGate roles={['Admin', 'Manager']} fallback={fallback}>
      {children}
    </PermissionGate>
  );
}

/**
 * Staff Plus Component
 * For Staff, Manager and Admin access (excludes Viewer)
 */
export function StaffPlus({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <PermissionGate roles={['Admin', 'Manager', 'Seller']} fallback={fallback}>
      {children}
    </PermissionGate>
  );
}

/**
 * Read Only Component
 * Shows content only to users who can read but restricts write operations
 */
export function ReadOnly({ 
  children, 
  writePermission, 
  fallback = null 
}: { 
  children: ReactNode; 
  writePermission: string;
  fallback?: ReactNode;
}) {
  const { user } = useAuth();
  
  if (!user) {
    return <>{fallback}</>;
  }

  // Show content but in read-only mode if user doesn't have write permission
  const canWrite = RBACService.hasPermission(user, writePermission);
  
  return (
    <div className={!canWrite ? 'pointer-events-none opacity-75' : ''}>
      {children}
    </div>
  );
}

export default PermissionGate;