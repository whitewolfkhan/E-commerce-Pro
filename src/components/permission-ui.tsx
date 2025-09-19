'use client';

import React, { ReactNode } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { RBACService, PERMISSIONS } from '@/lib/rbac';
import { PermissionGate } from '@/components/permission-gate';

interface PermissionButtonProps {
  children: ReactNode;
  permission?: string;
  permissions?: string[];
  uiElement?: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
}

/**
 * Permission-aware Button Component
 * Shows button only if user has required permissions
 */
export function PermissionButton({
  children,
  permission,
  permissions = [],
  uiElement,
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  variant = 'primary',
}: PermissionButtonProps) {
  const { user } = useAuth();

  // Check permissions
  let hasAccess = true;
  if (permission) {
    hasAccess = RBACService.hasPermission(user, permission);
  } else if (permissions.length > 0) {
    hasAccess = RBACService.hasAnyPermission(user, permissions);
  } else if (uiElement) {
    hasAccess = RBACService.canShowUIElement(user, 'buttons', uiElement);
  }

  if (!hasAccess) {
    return null;
  }

  const baseClasses = 'inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'border-transparent text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500',
    secondary: 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-indigo-500',
    danger: 'border-transparent text-white bg-red-600 hover:bg-red-700 focus:ring-red-500',
    success: 'border-transparent text-white bg-green-600 hover:bg-green-700 focus:ring-green-500',
  };

  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

/**
 * Create Button Component
 */
export function CreateButton({ 
  entity, 
  onClick, 
  className = '' 
}: { 
  entity: string; 
  onClick?: () => void; 
  className?: string; 
}) {
  const permission = entity === 'product' ? PERMISSIONS.PRODUCTS_WRITE :
                    entity === 'order' ? PERMISSIONS.ORDERS_WRITE :
                    entity === 'customer' ? PERMISSIONS.CUSTOMERS_WRITE :
                    undefined;

  return (
    <PermissionButton
      permission={permission}
      onClick={onClick}
      variant="primary"
      className={className}
    >
      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
      Create {entity.charAt(0).toUpperCase() + entity.slice(1)}
    </PermissionButton>
  );
}

/**
 * Edit Button Component
 */
export function EditButton({ 
  entity, 
  onClick, 
  className = '' 
}: { 
  entity: string; 
  onClick?: () => void; 
  className?: string; 
}) {
  const permission = entity === 'product' ? PERMISSIONS.PRODUCTS_WRITE :
                    entity === 'order' ? PERMISSIONS.ORDERS_WRITE :
                    entity === 'customer' ? PERMISSIONS.CUSTOMERS_WRITE :
                    undefined;

  return (
    <PermissionButton
      permission={permission}
      onClick={onClick}
      variant="secondary"
      className={className}
    >
      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
      Edit
    </PermissionButton>
  );
}

/**
 * Delete Button Component
 */
export function DeleteButton({ 
  entity, 
  onClick, 
  className = '' 
}: { 
  entity: string; 
  onClick?: () => void; 
  className?: string; 
}) {
  const permission = entity === 'product' ? PERMISSIONS.PRODUCTS_DELETE :
                    entity === 'order' ? PERMISSIONS.ORDERS_DELETE :
                    entity === 'customer' ? PERMISSIONS.CUSTOMERS_DELETE :
                    undefined;

  return (
    <PermissionButton
      permission={permission}
      onClick={onClick}
      variant="danger"
      className={className}
    >
      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
      Delete
    </PermissionButton>
  );
}

/**
 * Export Button Component
 */
export function ExportButton({ 
  entity, 
  onClick, 
  className = '' 
}: { 
  entity: string; 
  onClick?: () => void; 
  className?: string; 
}) {
  const permissions = [
    PERMISSIONS.ORDERS_EXPORT,
    PERMISSIONS.CUSTOMERS_EXPORT,
    PERMISSIONS.ANALYTICS_EXPORT
  ];

  const handleClick = onClick || (() => alert(`Export ${entity} functionality would go here`));

  return (
    <PermissionButton
      permissions={permissions}
      onClick={handleClick}
      variant="secondary"
      className={className}
    >
      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Export {entity.charAt(0).toUpperCase() + entity.slice(1)}
    </PermissionButton>
  );
}

/**
 * Bulk Actions Component
 */
export function BulkActionsButton({ 
  onClick, 
  className = '' 
}: { 
  onClick?: () => void; 
  className?: string; 
}) {
  return (
    <PermissionButton
      uiElement="bulk-actions"
      onClick={onClick}
      variant="secondary"
      className={className}
    >
      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 01-2 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
      Bulk Actions
    </PermissionButton>
  );
}

/**
 * Permission-aware Action Menu
 */
interface ActionMenuItem {
  label: string;
  onClick: () => void;
  permission?: string;
  permissions?: string[];
  uiElement?: string;
  variant?: 'default' | 'danger';
  icon?: ReactNode;
}

export function ActionMenu({ 
  items, 
  className = '' 
}: { 
  items: ActionMenuItem[]; 
  className?: string; 
}) {
  const { user } = useAuth();

  const filteredItems = items.filter(item => {
    if (item.permission) {
      return RBACService.hasPermission(user, item.permission);
    } else if (item.permissions && item.permissions.length > 0) {
      return RBACService.hasAnyPermission(user, item.permissions);
    } else if (item.uiElement) {
      return RBACService.canShowUIElement(user, 'buttons', item.uiElement);
    }
    return true;
  });

  if (filteredItems.length === 0) {
    return null;
  }

  return (
    <div className={`relative inline-block text-left ${className}`}>
      <div className="dropdown">
        <button
          type="button"
          className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Actions
          <svg className="-mr-1 ml-2 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
        <div className="dropdown-menu absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1">
            {filteredItems.map((item, index) => (
              <button
                key={index}
                onClick={item.onClick}
                className={`group flex items-center px-4 py-2 text-sm w-full text-left hover:bg-gray-100 ${
                  item.variant === 'danger' ? 'text-red-700 hover:text-red-900' : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                {item.icon && <span className="mr-3">{item.icon}</span>}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Permission-aware Form Section
 */
interface PermissionFormSectionProps {
  children: ReactNode;
  title: string;
  description?: string;
  permission?: string;
  permissions?: string[];
  uiElement?: string;
  className?: string;
}

export function PermissionFormSection({
  children,
  title,
  description,
  permission,
  permissions,
  uiElement,
  className = '',
}: PermissionFormSectionProps) {
  let hasAccess = true;
  const { user } = useAuth();

  if (permission) {
    hasAccess = RBACService.hasPermission(user, permission);
  } else if (permissions && permissions.length > 0) {
    hasAccess = RBACService.hasAnyPermission(user, permissions);
  } else if (uiElement) {
    hasAccess = RBACService.canShowUIElement(user, 'sections', uiElement);
  }

  if (!hasAccess) {
    return null;
  }

  return (
    <div className={`bg-white shadow rounded-lg p-6 ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">{title}</h3>
        {description && (
          <p className="mt-1 text-sm text-gray-600">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

/**
 * Permission-aware Tab Component
 */
export function PermissionTab({ 
  children, 
  permission, 
  permissions, 
  uiElement, 
  fallback = null 
}: {
  children: ReactNode;
  permission?: string;
  permissions?: string[];
  uiElement?: string;
  fallback?: ReactNode;
}) {
  return (
    <PermissionGate
      permission={permission}
      permissions={permissions}
      uiElement={uiElement ? { type: 'tabs', key: uiElement } : undefined}
      fallback={fallback}
    >
      {children}
    </PermissionGate>
  );
}

export default PermissionButton;