import Cookies from 'js-cookie';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Seller' | 'Viewer';
  avatar?: string;
  permissions: string[];
  createdAt: Date;
  lastLogin: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: User['role'];
}

// Mock users for demonstration
const mockUsers: (Omit<User, 'createdAt' | 'lastLogin'> & { password: string })[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@ecommercepro.com',
    password: 'admin123',
    role: 'Admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    permissions: ['all']
  },
  {
    id: '2',
    name: 'John Manager',
    email: 'manager@ecommercepro.com',
    password: 'manager123',
    role: 'Manager',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    permissions: ['read:products', 'write:products', 'read:orders', 'write:orders', 'read:customers', 'read:analytics']
  },
  {
    id: '3',
    name: 'Jane Seller',
    email: 'seller@ecommercepro.com',
    password: 'seller123',
    role: 'Seller',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
    permissions: ['read:products', 'write:products', 'read:orders']
  },
  {
    id: '4',
    name: 'Bob Viewer',
    email: 'viewer@ecommercepro.com',
    password: 'viewer123',
    role: 'Viewer',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100',
    permissions: ['read:products', 'read:orders', 'read:customers', 'read:analytics']
  }
];

// Import RBAC configuration
import { ROLE_PERMISSIONS } from './rbac';

class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  // Simulate API delay
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Generate a simple JWT-like token (for demo purposes)
  private generateToken(user: User): string {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
    };
    return btoa(JSON.stringify(payload));
  }

  // Decode token
  private decodeToken(token: string): any {
    try {
      return JSON.parse(atob(token));
    } catch {
      return null;
    }
  }

  // Login user
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    await this.delay(1000); // Simulate API call

    const mockUser = mockUsers.find(
      user => user.email === credentials.email && user.password === credentials.password
    );

    if (!mockUser) {
      throw new Error('Invalid email or password');
    }

    const user: User = {
      ...mockUser,
      permissions: ROLE_PERMISSIONS[mockUser.role],
      createdAt: new Date('2023-01-01'),
      lastLogin: new Date()
    };
    delete (user as any).password;

    const token = this.generateToken(user);

    // Store in cookies
    Cookies.set(this.TOKEN_KEY, token, { expires: 1 }); // 1 day
    Cookies.set(this.USER_KEY, JSON.stringify(user), { expires: 1 });

    return { user, token };
  }

  // Register user
  async register(data: RegisterData): Promise<{ user: User; token: string }> {
    await this.delay(1000);

    // Check if user already exists
    const existingUser = mockUsers.find(user => user.email === data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      name: data.name,
      email: data.email,
      role: data.role || 'Viewer',
      permissions: ROLE_PERMISSIONS[data.role || 'Viewer'],
      createdAt: new Date(),
      lastLogin: new Date()
    };

    const token = this.generateToken(newUser);

    // Store in cookies
    Cookies.set(this.TOKEN_KEY, token, { expires: 1 });
    Cookies.set(this.USER_KEY, JSON.stringify(newUser), { expires: 1 });

    return { user: newUser, token };
  }

  // Logout user
  logout(): void {
    Cookies.remove(this.TOKEN_KEY);
    Cookies.remove(this.USER_KEY);
  }

  // Get current user
  getCurrentUser(): User | null {
    try {
      const userStr = Cookies.get(this.USER_KEY);
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }

  // Get token
  getToken(): string | null {
    return Cookies.get(this.TOKEN_KEY) || null;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;

    const decoded = this.decodeToken(token);
    if (!decoded) return false;

    // Check if token is expired
    const now = Math.floor(Date.now() / 1000);
    return decoded.exp > now;
  }

  // Check if user has permission
  hasPermission(permission: string): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;

    // Admin has all permissions
    if (user.role === 'Admin' || user.permissions.includes('all')) {
      return true;
    }

    return user.permissions.includes(permission);
  }

  // Check if user has role
  hasRole(role: User['role']): boolean {
    const user = this.getCurrentUser();
    return user ? user.role === role : false;
  }

  // Check if user has any of the roles
  hasAnyRole(roles: User['role'][]): boolean {
    const user = this.getCurrentUser();
    return user ? roles.includes(user.role) : false;
  }
}

export const authService = new AuthService();
