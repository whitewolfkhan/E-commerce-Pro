# Role-Based Access Control (RBAC) System

This ecommerce dashboard now includes a comprehensive Role-Based Access Control system with the following roles and permissions:

## Roles and Permissions

### 1. Admin (Full Access)
- **Access Level**: Complete system access
- **Permissions**: All permissions (special "all" permission)
- **Can Access**:
  - All pages and features
  - User management
  - System settings
  - Financial reports
  - System logs and maintenance
  - All CRUD operations

### 2. Manager (Business Operations)
- **Access Level**: Comprehensive business management
- **Can Access**:
  - Dashboard with full analytics
  - Products: Read, Write, Delete, Bulk Edit, Import/Export
  - Orders: Read, Write, Cancel, Refund, Export
  - Customers: Read, Write, Export
  - Advanced Analytics and Reports
  - Settings (basic)
  - User listings (view only)
  - Finance reports
  - Inventory management
  - Marketing campaigns
- **Cannot Access**:
  - System-level settings
  - User role management
  - System maintenance

### 3. Seller (Product & Order Focused)
- **Access Level**: Product and order management
- **Can Access**:
  - Dashboard with basic analytics
  - Products: Read, Write
  - Orders: Read, Write
  - Customers: Read only
  - Basic Analytics
  - Inventory: Read, Write
  - Marketing: Read only
- **Cannot Access**:
  - Delete operations
  - User management
  - Advanced analytics
  - Financial reports
  - System settings
  - Export functions

### 4. Viewer (Read-Only)
- **Access Level**: View-only access to business data
- **Can Access**:
  - Dashboard viewing
  - Products: Read only
  - Orders: Read only
  - Customers: Read only
  - Basic Analytics: Read only
  - Inventory: Read only
- **Cannot Access**:
  - Any write operations
  - User management
  - Settings
  - Export functions
  - Advanced features

## Implementation Features

### 1. Components Created
- **PermissionGate**: Controls UI element visibility based on permissions
- **RouteGuard**: Protects routes based on user roles/permissions
- **PermissionButton**: Shows buttons only if user has required permissions
- **Permission UI Components**: Create, Edit, Delete, Export, Bulk Action buttons
- **RoleBadge**: Displays user role with appropriate styling

### 2. Navigation Control
- **Dynamic Sidebar**: Navigation items appear/disappear based on user permissions
- **User Info Display**: Shows current user's role in sidebar
- **Route Protection**: Automatic redirect to unauthorized page for restricted routes

### 3. Page-Level Protection
- **PageGuard**: Wraps pages to check route permissions
- **Component-Level**: Individual components check permissions before rendering
- **Button-Level**: Action buttons only show if user has required permissions

### 4. Usage Examples

```tsx
// Route Protection
<RouteGuard permission="products:read">
  <ProductsPage />
</RouteGuard>

// UI Element Control
<PermissionGate permission="products:write">
  <CreateProductButton />
</PermissionGate>

// Role-based Components
<AdminOnly>
  <SystemSettings />
</AdminOnly>

<ManagerPlus>
  <AdvancedReports />
</ManagerPlus>

// Permission-aware Buttons
<CreateButton entity="product" />
<EditButton entity="product" />
<DeleteButton entity="product" />
<ExportButton entity="data" />
```

## Demo User Accounts

The system includes test accounts for each role:

### Admin Account
- **Email**: admin@ecommercepro.com
- **Password**: admin123
- **Access**: Everything

### Manager Account
- **Email**: manager@ecommercepro.com
- **Password**: manager123
- **Access**: Business management features

### Seller Account
- **Email**: seller@ecommercepro.com
- **Password**: seller123
- **Access**: Product and order management

### Viewer Account
- **Email**: viewer@ecommercepro.com
- **Password**: viewer123
- **Access**: Read-only access

## Testing the RBAC System

1. **Login with different roles** to see how the interface changes
2. **Check navigation menu** - items appear/disappear based on permissions
3. **Try accessing restricted routes** - users get redirected to unauthorized page
4. **Look for action buttons** - Create/Edit/Delete buttons only show when permitted
5. **Observe role badges** - User role is displayed in the sidebar

## Security Features

- **Permission Validation**: Both client and server-side checks
- **Route Protection**: Automatic redirection for unauthorized access
- **Component-Level Security**: UI elements hidden based on permissions
- **Role Hierarchy**: Clear separation of capabilities between roles
- **Graceful Fallbacks**: Appropriate error pages and fallback content

## Customization

The RBAC system is highly configurable:

- **Add new permissions** in `src/lib/rbac.ts`
- **Create new roles** by adding to the ROLE_PERMISSIONS mapping
- **Customize UI restrictions** in the UI_RESTRICTIONS configuration
- **Add route permissions** in the ROUTE_PERMISSIONS mapping
- **Create role-specific components** using the provided wrapper components

This system ensures that users only see and can access the features appropriate to their role, maintaining security while providing a tailored user experience.