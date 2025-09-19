// User and Authentication Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'Admin' | 'Manager' | 'Seller' | 'Viewer';
  permissions: string[];
  createdAt: Date;
  lastLogin: Date;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  sku: string;
  category: string;
  brand: string;
  images: string[];
  stock: number;
  status: 'active' | 'inactive' | 'draft';
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  shippingAddress: Address;
  billingAddress: Address;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  total: number;
}

// Customer Types
export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  addresses: Address[];
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastOrderDate?: Date;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  id: string;
  type: 'billing' | 'shipping';
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
}

// Analytics Types
export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  revenueGrowth: number;
  ordersGrowth: number;
  customersGrowth: number;
  productsGrowth: number;
}

export interface ChartData {
  name: string;
  value: number;
  date?: string;
}

export interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
}

export interface TopProduct {
  id: string;
  name: string;
  image: string;
  sales: number;
  revenue: number;
  category: string;
}

export interface RecentOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  total: number;
  status: Order['status'];
  createdAt: Date;
}

// UI Component Types
export interface NavItem {
  name: string;
  href: string;
  icon: any;
  current: boolean;
}

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
}

// Form Types
export interface ProductFormData {
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  sku: string;
  category: string;
  brand: string;
  images: string[];
  stock: number;
  status: Product['status'];
  tags: string[];
}

export interface OrderFormData {
  customerId: string;
  items: Omit<OrderItem, 'id'>[];
  shippingAddress: Omit<Address, 'id'>;
  billingAddress: Omit<Address, 'id'>;
  notes?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Filter and Search Types
export interface ProductFilters {
  category?: string;
  brand?: string;
  status?: Product['status'];
  priceMin?: number;
  priceMax?: number;
  search?: string;
}

export interface OrderFilters {
  status?: Order['status'];
  paymentStatus?: Order['paymentStatus'];
  dateFrom?: Date;
  dateTo?: Date;
  customerId?: string;
  search?: string;
}

export interface CustomerFilters {
  status?: Customer['status'];
  totalSpentMin?: number;
  totalSpentMax?: number;
  lastOrderFrom?: Date;
  lastOrderTo?: Date;
  search?: string;
}