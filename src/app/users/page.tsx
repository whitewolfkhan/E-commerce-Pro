'use client';

import { useState } from 'react';
import { PageGuard } from '@/components/route-guard';
import { PermissionGate, RoleBadge, usePermissionCheck } from '@/components/permission-gate';
import { CreateButton, EditButton, DeleteButton } from '@/components/permission-ui';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PERMISSIONS, RBACService } from '@/lib/rbac';
import { User } from '@/types';
import { UsersIcon, UserPlusIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

// Mock users data - in a real app, this would come from your API
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@ecommercepro.com',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    permissions: ['all'],
    createdAt: new Date('2025-01-01'),
    lastLogin: new Date('2025-08-15T10:30:00')
  },
  {
    id: '2',
    name: 'John Manager',
    email: 'manager@ecommercepro.com',
    role: 'Manager',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    permissions: RBACService.getRolePermissions('Manager'),
    createdAt: new Date('2025-02-15'),
    lastLogin: new Date('2025-06-14T14:20:00')
  },
  {
    id: '3',
    name: 'Jane Seller',
    email: 'seller@ecommercepro.com',
    role: 'Seller',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
    permissions: RBACService.getRolePermissions('Seller'),
    createdAt: new Date('2025-03-10'),
    lastLogin: new Date('2025-07-13T09:15:00')
  },
  {
    id: '4',
    name: 'Bob Viewer',
    email: 'viewer@ecommercepro.com',
    role: 'Viewer',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100',
    permissions: RBACService.getRolePermissions('Viewer'),
    createdAt: new Date('2025-04-05'),
    lastLogin: new Date('2025-06-12T16:45:00')
  }
];

function UsersPageContent() {
  const [users] = useState<User[]>(mockUsers);
  const { hasPermission } = usePermissionCheck();

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const formatDateTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const roleStats = {
    Admin: users.filter(u => u.role === 'Admin').length,
    Manager: users.filter(u => u.role === 'Manager').length,
    Seller: users.filter(u => u.role === 'Seller').length,
    Viewer: users.filter(u => u.role === 'Viewer').length,
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-500">Manage system users and their permissions</p>
        </div>
        <div className="flex items-center space-x-3">
          <PermissionGate permission={PERMISSIONS.USERS_WRITE}>
            <CreateButton 
              entity="user" 
              onClick={() => alert('Create user functionality would go here')}
            />
          </PermissionGate>
        </div>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <UsersIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{users.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {Object.entries(roleStats).map(([role, count]) => (
          <Card key={role}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <ShieldCheckIcon className="h-6 w-6 text-gray-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{role}s</p>
                  <p className="text-2xl font-bold text-gray-900">{count}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>System Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Permissions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Login</th>
                  <PermissionGate permission={PERMISSIONS.USERS_WRITE}>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </PermissionGate>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                            {user.avatar ? (
                              <img
                                src={user.avatar}
                                alt={user.name}
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            ) : (
                              <span className="text-sm font-medium text-gray-700">
                                {user.name.charAt(0).toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <RoleBadge role={user.role} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {user.permissions.includes('all') ? (
                          <span className="text-green-600 font-medium">All Permissions</span>
                        ) : (
                          <div className="max-w-xs">
                            <div className="text-xs text-gray-500">
                              {user.permissions.length} permissions
                            </div>
                            <div className="text-xs text-gray-400 truncate">
                              {user.permissions.slice(0, 3).join(', ')}
                              {user.permissions.length > 3 && ` +${user.permissions.length - 3} more`}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDateTime(user.lastLogin)}
                    </td>
                    <PermissionGate permission={PERMISSIONS.USERS_WRITE}>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <EditButton 
                            entity="user"
                            onClick={() => alert(`Edit user ${user.name} functionality would go here`)}
                            className="h-8 w-8 p-0"
                          />
                          <PermissionGate permission={PERMISSIONS.USERS_DELETE}>
                            <DeleteButton 
                              entity="user"
                              onClick={() => alert(`Delete user ${user.name} functionality would go here`)}
                              className="h-8 w-8 p-0"
                            />
                          </PermissionGate>
                        </div>
                      </td>
                    </PermissionGate>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Role Management Section - Only for users with users:roles permission */}
      <PermissionGate permission={PERMISSIONS.USERS_ROLES}>
        <Card>
          <CardHeader>
            <CardTitle>Role Management</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(['Admin', 'Manager', 'Seller', 'Viewer'] as const).map((role) => (
                <div key={role} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <RoleBadge role={role} />
                    <span className="text-sm text-gray-500">{roleStats[role]} users</span>
                  </div>
                  <h3 className="font-medium text-gray-900 mb-2">
                    {RBACService.getRoleDisplayName(role)}
                  </h3>
                  <div className="text-xs text-gray-500">
                    {role === 'Admin' ? (
                      'Full system access'
                    ) : (
                      `${RBACService.getRolePermissions(role).length} permissions`
                    )}
                  </div>
                  <button className="mt-3 text-xs text-blue-600 hover:text-blue-700">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </PermissionGate>

      {/* Permission Overview - Admin only */}
      <PermissionGate role="Admin">
        <Card>
          <CardHeader>
            <CardTitle>System Permissions Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-gray-600">
              <p className="mb-2">This system uses a comprehensive Role-Based Access Control (RBAC) system with the following structure:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Admin:</strong> Complete system access with all permissions</li>
                <li><strong>Manager:</strong> Business operations with comprehensive management capabilities</li>
                <li><strong>Seller:</strong> Product and order focused with limited write access</li>
                <li><strong>Viewer:</strong> Read-only access to business data</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </PermissionGate>
    </div>
  );
}

export default function UsersPage() {
  return (
    <PageGuard>
      <UsersPageContent />
    </PageGuard>
  );
}