import { User } from '@/types';

// Define all available permissions in the system
export const PERMISSIONS = {
  // Dashboard permissions
  DASHBOARD_VIEW: 'dashboard:view',
  
  // Product permissions
  PRODUCTS_READ: 'products:read',
  PRODUCTS_WRITE: 'products:write',
  PRODUCTS_DELETE: 'products:delete',
  PRODUCTS_BULK_EDIT: 'products:bulk_edit',
  PRODUCTS_IMPORT_EXPORT: 'products:import_export',
  
  // Order permissions
  ORDERS_READ: 'orders:read',
  ORDERS_WRITE: 'orders:write',
  ORDERS_DELETE: 'orders:delete',
  ORDERS_CANCEL: 'orders:cancel',
  ORDERS_REFUND: 'orders:refund',
  ORDERS_EXPORT: 'orders:export',
  
  // Customer permissions
  CUSTOMERS_READ: 'customers:read',
  CUSTOMERS_WRITE: 'customers:write',
  CUSTOMERS_DELETE: 'customers:delete',
  CUSTOMERS_EXPORT: 'customers:export',
  
  // Analytics permissions
  ANALYTICS_READ: 'analytics:read',
  ANALYTICS_ADVANCED: 'analytics:advanced',
  ANALYTICS_EXPORT: 'analytics:export',
  
  // Settings permissions
  SETTINGS_READ: 'settings:read',
  SETTINGS_WRITE: 'settings:write',
  SETTINGS_SYSTEM: 'settings:system',
  
  // User management permissions
  USERS_READ: 'users:read',
  USERS_WRITE: 'users:write',
  USERS_DELETE: 'users:delete',
  USERS_ROLES: 'users:roles',
  
  // Financial permissions
  FINANCE_READ: 'finance:read',
  FINANCE_WRITE: 'finance:write',
  FINANCE_REPORTS: 'finance:reports',
  
  // Inventory permissions
  INVENTORY_READ: 'inventory:read',
  INVENTORY_WRITE: 'inventory:write',
  INVENTORY_ALERTS: 'inventory:alerts',
  
  // Marketing permissions
  MARKETING_READ: 'marketing:read',
  MARKETING_WRITE: 'marketing:write',
  MARKETING_CAMPAIGNS: 'marketing:campaigns',
  
  // System permissions
  SYSTEM_LOGS: 'system:logs',
  SYSTEM_BACKUP: 'system:backup',
  SYSTEM_MAINTENANCE: 'system:maintenance',
} as const;

// Role-based permission mapping
export const ROLE_PERMISSIONS: Record<User['role'], string[]> = {
  // Admin: Full access to everything
  Admin: [
    'all' // Special permission that grants everything
  ],
  
  // Manager: Comprehensive access except system-level operations
  Manager: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.PRODUCTS_READ,
    PERMISSIONS.PRODUCTS_WRITE,
    PERMISSIONS.PRODUCTS_DELETE,
    PERMISSIONS.PRODUCTS_BULK_EDIT,
    PERMISSIONS.PRODUCTS_IMPORT_EXPORT,
    PERMISSIONS.ORDERS_READ,
    PERMISSIONS.ORDERS_WRITE,
    PERMISSIONS.ORDERS_CANCEL,
    PERMISSIONS.ORDERS_REFUND,
    PERMISSIONS.ORDERS_EXPORT,
    PERMISSIONS.CUSTOMERS_READ,
    PERMISSIONS.CUSTOMERS_WRITE,
    PERMISSIONS.CUSTOMERS_EXPORT,
    PERMISSIONS.ANALYTICS_READ,
    PERMISSIONS.ANALYTICS_ADVANCED,
    PERMISSIONS.ANALYTICS_EXPORT,
    PERMISSIONS.SETTINGS_READ,
    PERMISSIONS.SETTINGS_WRITE,
    PERMISSIONS.USERS_READ,
    PERMISSIONS.FINANCE_READ,
    PERMISSIONS.FINANCE_REPORTS,
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_WRITE,
    PERMISSIONS.INVENTORY_ALERTS,
    PERMISSIONS.MARKETING_READ,
    PERMISSIONS.MARKETING_WRITE,
    PERMISSIONS.MARKETING_CAMPAIGNS,
  ],
  
  // Seller: Product and order focused with limited access
  Seller: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.PRODUCTS_READ,
    PERMISSIONS.PRODUCTS_WRITE,
    PERMISSIONS.ORDERS_READ,
    PERMISSIONS.ORDERS_WRITE,
    PERMISSIONS.CUSTOMERS_READ,
    PERMISSIONS.ANALYTICS_READ,
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_WRITE,
    PERMISSIONS.MARKETING_READ,
  ],
  
  // Viewer: Read-only access to main business data
  Viewer: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.PRODUCTS_READ,
    PERMISSIONS.ORDERS_READ,
    PERMISSIONS.CUSTOMERS_READ,
    PERMISSIONS.ANALYTICS_READ,
    PERMISSIONS.INVENTORY_READ,
  ],
};

// Define which pages/routes are accessible by which roles
export const ROUTE_PERMISSIONS = {
  '/': [PERMISSIONS.DASHBOARD_VIEW],
  '/products': [PERMISSIONS.PRODUCTS_READ],
  '/products/new': [PERMISSIONS.PRODUCTS_WRITE],
  '/orders': [PERMISSIONS.ORDERS_READ],
  '/customers': [PERMISSIONS.CUSTOMERS_READ],
  '/customers/new': [PERMISSIONS.CUSTOMERS_WRITE],
  '/analytics': [PERMISSIONS.ANALYTICS_READ],
  '/settings': [PERMISSIONS.SETTINGS_READ],
  '/users': [PERMISSIONS.USERS_READ],
  '/finance': [PERMISSIONS.FINANCE_READ],
  '/inventory': [PERMISSIONS.INVENTORY_READ],
  '/marketing': [PERMISSIONS.MARKETING_READ],
} as const;

// Define UI element restrictions
export const UI_RESTRICTIONS = {
  // Button restrictions
  buttons: {
    'create-product': [PERMISSIONS.PRODUCTS_WRITE],
    'edit-product': [PERMISSIONS.PRODUCTS_WRITE],
    'delete-product': [PERMISSIONS.PRODUCTS_DELETE],
    'create-order': [PERMISSIONS.ORDERS_WRITE],
    'edit-order': [PERMISSIONS.ORDERS_WRITE],
    'cancel-order': [PERMISSIONS.ORDERS_CANCEL],
    'refund-order': [PERMISSIONS.ORDERS_REFUND],
    'create-customer': [PERMISSIONS.CUSTOMERS_WRITE],
    'edit-customer': [PERMISSIONS.CUSTOMERS_WRITE],
    'delete-customer': [PERMISSIONS.CUSTOMERS_DELETE],
    'export-data': [PERMISSIONS.ORDERS_EXPORT, PERMISSIONS.CUSTOMERS_EXPORT, PERMISSIONS.ANALYTICS_EXPORT],
    'bulk-actions': [PERMISSIONS.PRODUCTS_BULK_EDIT],
    'system-settings': [PERMISSIONS.SETTINGS_SYSTEM],
    'user-management': [PERMISSIONS.USERS_WRITE],
  },
  
  // Section restrictions
  sections: {
    'advanced-analytics': [PERMISSIONS.ANALYTICS_ADVANCED],
    'financial-reports': [PERMISSIONS.FINANCE_REPORTS],
    'system-logs': [PERMISSIONS.SYSTEM_LOGS],
    'inventory-alerts': [PERMISSIONS.INVENTORY_ALERTS],
    'marketing-campaigns': [PERMISSIONS.MARKETING_CAMPAIGNS],
  },
  
  // Tab restrictions
  tabs: {
    'product-advanced': [PERMISSIONS.PRODUCTS_WRITE],
    'order-financial': [PERMISSIONS.FINANCE_READ],
    'customer-analytics': [PERMISSIONS.ANALYTICS_ADVANCED],
    'settings-system': [PERMISSIONS.SETTINGS_SYSTEM],
  },
} as const;

// Helper functions for permission checking
export class RBACService {
  /**
   * Check if a user has a specific permission
   */
  static hasPermission(user: User | null, permission: string): boolean {
    if (!user) return false;
    
    // Admin has all permissions
    if (user.role === 'Admin' || user.permissions.includes('all')) {
      return true;
    }
    
    return user.permissions.includes(permission);
  }
  
  /**
   * Check if a user has any of the specified permissions
   */
  static hasAnyPermission(user: User | null, permissions: string[]): boolean {
    if (!user) return false;
    
    // Admin has all permissions
    if (user.role === 'Admin' || user.permissions.includes('all')) {
      return true;
    }
    
    return permissions.some(permission => user.permissions.includes(permission));
  }
  
  /**
   * Check if a user has all of the specified permissions
   */
  static hasAllPermissions(user: User | null, permissions: string[]): boolean {
    if (!user) return false;
    
    // Admin has all permissions
    if (user.role === 'Admin' || user.permissions.includes('all')) {
      return true;
    }
    
    return permissions.every(permission => user.permissions.includes(permission));
  }
  
  /**
   * Check if a user can access a specific route
   */
  static canAccessRoute(user: User | null, route: string): boolean {
    const requiredPermissions = ROUTE_PERMISSIONS[route as keyof typeof ROUTE_PERMISSIONS];
    if (!requiredPermissions) return true; // Public route
    
    return this.hasAnyPermission(user, requiredPermissions);
  }
  
  /**
   * Get user's role display name
   */
  static getRoleDisplayName(role: User['role']): string {
    const roleNames = {
      Admin: 'Administrator',
      Manager: 'Manager',
      Seller: 'Seller',
      Viewer: 'Viewer',
    };
    return roleNames[role];
  }
  
  /**
   * Get user's role color for UI display
   */
  static getRoleColor(role: User['role']): string {
    const roleColors = {
      Admin: 'bg-red-100 text-red-800',
      Manager: 'bg-blue-100 text-blue-800',
      Seller: 'bg-green-100 text-green-800',
      Viewer: 'bg-gray-100 text-gray-800',
    };
    return roleColors[role];
  }
  
  /**
   * Get available permissions for a role
   */
  static getRolePermissions(role: User['role']): string[] {
    return ROLE_PERMISSIONS[role];
  }
  
  /**
   * Check if a UI element should be visible
   */
  static canShowUIElement(user: User | null, elementType: keyof typeof UI_RESTRICTIONS, elementKey: string): boolean {
    const restrictions = UI_RESTRICTIONS[elementType];
    const requiredPermissions = restrictions[elementKey as keyof typeof restrictions];
    
    if (!requiredPermissions) return true;
    
    return this.hasAnyPermission(user, requiredPermissions);
  }
  
  /**
   * Filter menu items based on user permissions
   */
  static filterMenuItems(user: User | null, menuItems: Array<{href: string; [key: string]: any}>): Array<{href: string; [key: string]: any}> {
    if (!user) return [];
    
    return menuItems.filter(item => this.canAccessRoute(user, item.href));
  }
  
  /**
   * Get permission description for documentation
   */
  static getPermissionDescription(permission: string): string {
    const descriptions: Record<string, string> = {
      [PERMISSIONS.DASHBOARD_VIEW]: 'View dashboard and basic statistics',
      [PERMISSIONS.PRODUCTS_READ]: 'View product listings and details',
      [PERMISSIONS.PRODUCTS_WRITE]: 'Create and edit products',
      [PERMISSIONS.PRODUCTS_DELETE]: 'Delete products',
      [PERMISSIONS.PRODUCTS_BULK_EDIT]: 'Perform bulk operations on products',
      [PERMISSIONS.PRODUCTS_IMPORT_EXPORT]: 'Import/export product data',
      [PERMISSIONS.ORDERS_READ]: 'View order listings and details',
      [PERMISSIONS.ORDERS_WRITE]: 'Create and edit orders',
      [PERMISSIONS.ORDERS_DELETE]: 'Delete orders',
      [PERMISSIONS.ORDERS_CANCEL]: 'Cancel orders',
      [PERMISSIONS.ORDERS_REFUND]: 'Process refunds',
      [PERMISSIONS.ORDERS_EXPORT]: 'Export order data',
      [PERMISSIONS.CUSTOMERS_READ]: 'View customer listings and details',
      [PERMISSIONS.CUSTOMERS_WRITE]: 'Create and edit customers',
      [PERMISSIONS.CUSTOMERS_DELETE]: 'Delete customers',
      [PERMISSIONS.CUSTOMERS_EXPORT]: 'Export customer data',
      [PERMISSIONS.ANALYTICS_READ]: 'View basic analytics and reports',
      [PERMISSIONS.ANALYTICS_ADVANCED]: 'Access advanced analytics features',
      [PERMISSIONS.ANALYTICS_EXPORT]: 'Export analytics data',
      [PERMISSIONS.SETTINGS_READ]: 'View system settings',
      [PERMISSIONS.SETTINGS_WRITE]: 'Modify system settings',
      [PERMISSIONS.SETTINGS_SYSTEM]: 'Access system-level settings',
      [PERMISSIONS.USERS_READ]: 'View user listings',
      [PERMISSIONS.USERS_WRITE]: 'Create and edit users',
      [PERMISSIONS.USERS_DELETE]: 'Delete users',
      [PERMISSIONS.USERS_ROLES]: 'Manage user roles and permissions',
      [PERMISSIONS.FINANCE_READ]: 'View financial data',
      [PERMISSIONS.FINANCE_WRITE]: 'Modify financial data',
      [PERMISSIONS.FINANCE_REPORTS]: 'Generate financial reports',
      [PERMISSIONS.INVENTORY_READ]: 'View inventory levels',
      [PERMISSIONS.INVENTORY_WRITE]: 'Modify inventory levels',
      [PERMISSIONS.INVENTORY_ALERTS]: 'Manage inventory alerts',
      [PERMISSIONS.MARKETING_READ]: 'View marketing data',
      [PERMISSIONS.MARKETING_WRITE]: 'Create marketing content',
      [PERMISSIONS.MARKETING_CAMPAIGNS]: 'Manage marketing campaigns',
      [PERMISSIONS.SYSTEM_LOGS]: 'Access system logs',
      [PERMISSIONS.SYSTEM_BACKUP]: 'Manage system backups',
      [PERMISSIONS.SYSTEM_MAINTENANCE]: 'Perform system maintenance',
    };
    
    return descriptions[permission] || 'Unknown permission';
  }
}

export default RBACService;