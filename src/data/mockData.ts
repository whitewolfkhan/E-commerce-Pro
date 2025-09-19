import { 
  Product, 
  Order, 
  Customer, 
  DashboardStats, 
  RevenueData, 
  TopProduct, 
  RecentOrder 
} from '@/types';
import { generateId, generateOrderNumber } from '@/lib/utils';

// Mock Products
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
    price: 299.99,
    originalPrice: 399.99,
    sku: 'WH-001',
    category: 'Electronics',
    brand: 'AudioTech',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500'
    ],
    stock: 45,
    status: 'active',
    tags: ['wireless', 'bluetooth', 'noise-cancelling'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking watch with heart rate monitoring and GPS.',
    price: 199.99,
    sku: 'SW-002',
    category: 'Wearables',
    brand: 'FitTech',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      'https://images.unsplash.com/photo-1579586337278-3f436f25d4d6?w=500'
    ],
    stock: 23,
    status: 'active',
    tags: ['fitness', 'smart', 'GPS', 'heart-rate'],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '3',
    name: 'Eco-Friendly Water Bottle',
    description: 'Sustainable stainless steel water bottle with temperature control.',
    price: 34.99,
    originalPrice: 49.99,
    sku: 'WB-003',
    category: 'Lifestyle',
    brand: 'EcoLife',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500'
    ],
    stock: 156,
    status: 'active',
    tags: ['eco-friendly', 'sustainable', 'stainless-steel'],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '4',
    name: 'Professional Camera Lens',
    description: 'High-performance camera lens for professional photography.',
    price: 899.99,
    sku: 'CL-004',
    category: 'Photography',
    brand: 'LensMaster',
    images: [
      'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500'
    ],
    stock: 8,
    status: 'active',
    tags: ['photography', 'professional', 'camera'],
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-22')
  },
  {
    id: '5',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt.',
    price: 24.99,
    sku: 'TS-005',
    category: 'Clothing',
    brand: 'GreenWear',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
    ],
    stock: 0,
    status: 'inactive',
    tags: ['organic', 'cotton', 'sustainable', 'clothing'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-30')
  }
];

// Mock Customers
export const mockCustomers: Customer[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    dateOfBirth: new Date('1990-05-15'),
    gender: 'male',
    addresses: [
      {
        id: '1',
        type: 'shipping',
        firstName: 'John',
        lastName: 'Doe',
        address1: '123 Main St',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'US',
        phone: '+1 (555) 123-4567',
        isDefault: true
      }
    ],
    totalOrders: 12,
    totalSpent: 2847.88,
    averageOrderValue: 237.32,
    lastOrderDate: new Date('2024-01-28'),
    status: 'active',
    createdAt: new Date('2023-06-15'),
    updatedAt: new Date('2024-01-28')
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@example.com',
    phone: '+1 (555) 987-6543',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
    dateOfBirth: new Date('1985-09-22'),
    gender: 'female',
    addresses: [
      {
        id: '2',
        type: 'shipping',
        firstName: 'Sarah',
        lastName: 'Johnson',
        address1: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        postalCode: '90210',
        country: 'US',
        phone: '+1 (555) 987-6543',
        isDefault: true
      }
    ],
    totalOrders: 8,
    totalSpent: 1456.32,
    averageOrderValue: 182.04,
    lastOrderDate: new Date('2024-01-25'),
    status: 'active',
    createdAt: new Date('2023-08-20'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '3',
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael.brown@example.com',
    phone: '+1 (555) 456-7890',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    addresses: [
      {
        id: '3',
        type: 'shipping',
        firstName: 'Michael',
        lastName: 'Brown',
        address1: '789 Pine St',
        city: 'Chicago',
        state: 'IL',
        postalCode: '60601',
        country: 'US',
        phone: '+1 (555) 456-7890',
        isDefault: true
      }
    ],
    totalOrders: 15,
    totalSpent: 3234.56,
    averageOrderValue: 215.64,
    lastOrderDate: new Date('2024-01-20'),
    status: 'active',
    createdAt: new Date('2023-04-10'),
    updatedAt: new Date('2024-01-20')
  }
];

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-1704067200-001',
    customerId: '1',
    customerName: 'John Doe',
    customerEmail: 'john.doe@example.com',
    items: [
      {
        id: '1',
        productId: '1',
        productName: 'Premium Wireless Headphones',
        productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100',
        price: 299.99,
        quantity: 1,
        total: 299.99
      },
      {
        id: '2',
        productId: '3',
        productName: 'Eco-Friendly Water Bottle',
        productImage: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=100',
        price: 34.99,
        quantity: 2,
        total: 69.98
      }
    ],
    subtotal: 369.97,
    tax: 29.60,
    shipping: 15.00,
    total: 414.57,
    status: 'delivered',
    paymentStatus: 'paid',
    shippingAddress: {
      id: '1',
      type: 'shipping',
      firstName: 'John',
      lastName: 'Doe',
      address1: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      phone: '+1 (555) 123-4567',
      isDefault: true
    },
    billingAddress: {
      id: '1',
      type: 'billing',
      firstName: 'John',
      lastName: 'Doe',
      address1: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      phone: '+1 (555) 123-4567',
      isDefault: true
    },
    createdAt: new Date('2024-01-28'),
    updatedAt: new Date('2024-01-30')
  },
  {
    id: '2',
    orderNumber: 'ORD-1704153600-002',
    customerId: '2',
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah.johnson@example.com',
    items: [
      {
        id: '3',
        productId: '2',
        productName: 'Smart Fitness Watch',
        productImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100',
        price: 199.99,
        quantity: 1,
        total: 199.99
      }
    ],
    subtotal: 199.99,
    tax: 16.00,
    shipping: 10.00,
    total: 225.99,
    status: 'processing',
    paymentStatus: 'paid',
    shippingAddress: {
      id: '2',
      type: 'shipping',
      firstName: 'Sarah',
      lastName: 'Johnson',
      address1: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      postalCode: '90210',
      country: 'US',
      phone: '+1 (555) 987-6543',
      isDefault: true
    },
    billingAddress: {
      id: '2',
      type: 'billing',
      firstName: 'Sarah',
      lastName: 'Johnson',
      address1: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      postalCode: '90210',
      country: 'US',
      phone: '+1 (555) 987-6543',
      isDefault: true
    },
    createdAt: new Date('2024-01-27'),
    updatedAt: new Date('2024-01-27')
  },
  {
    id: '3',
    orderNumber: 'ORD-1704240000-003',
    customerId: '3',
    customerName: 'Michael Brown',
    customerEmail: 'michael.brown@example.com',
    items: [
      {
        id: '4',
        productId: '4',
        productName: 'Professional Camera Lens',
        productImage: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=100',
        price: 899.99,
        quantity: 1,
        total: 899.99
      }
    ],
    subtotal: 899.99,
    tax: 72.00,
    shipping: 25.00,
    total: 996.99,
    status: 'pending',
    paymentStatus: 'pending',
    shippingAddress: {
      id: '3',
      type: 'shipping',
      firstName: 'Michael',
      lastName: 'Brown',
      address1: '789 Pine St',
      city: 'Chicago',
      state: 'IL',
      postalCode: '60601',
      country: 'US',
      phone: '+1 (555) 456-7890',
      isDefault: true
    },
    billingAddress: {
      id: '3',
      type: 'billing',
      firstName: 'Michael',
      lastName: 'Brown',
      address1: '789 Pine St',
      city: 'Chicago',
      state: 'IL',
      postalCode: '60601',
      country: 'US',
      phone: '+1 (555) 456-7890',
      isDefault: true
    },
    createdAt: new Date('2024-01-26'),
    updatedAt: new Date('2024-01-26')
  }
];

// Dashboard Statistics
export const mockDashboardStats: DashboardStats = {
  totalRevenue: 47582.35,
  totalOrders: 1247,
  totalCustomers: 892,
  totalProducts: 156,
  revenueGrowth: 12.5,
  ordersGrowth: 8.3,
  customersGrowth: 15.7,
  productsGrowth: 5.2
};

// Revenue Data for Charts
export const mockRevenueData: RevenueData[] = [
  { date: '2024-01-01', revenue: 3245.67, orders: 23 },
  { date: '2024-01-02', revenue: 4123.45, orders: 31 },
  { date: '2024-01-03', revenue: 2987.23, orders: 18 },
  { date: '2024-01-04', revenue: 5634.12, orders: 42 },
  { date: '2024-01-05', revenue: 3876.54, orders: 28 },
  { date: '2024-01-06', revenue: 4567.89, orders: 35 },
  { date: '2024-01-07', revenue: 6234.56, orders: 48 },
  { date: '2024-01-08', revenue: 3456.78, orders: 26 },
  { date: '2024-01-09', revenue: 4789.01, orders: 37 },
  { date: '2024-01-10', revenue: 5123.45, orders: 39 },
  { date: '2024-01-11', revenue: 3789.23, orders: 29 },
  { date: '2024-01-12', revenue: 4456.78, orders: 34 },
  { date: '2024-01-13', revenue: 5678.90, orders: 43 },
  { date: '2024-01-14', revenue: 4234.56, orders: 32 }
];

// Top Products
export const mockTopProducts: TopProduct[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100',
    sales: 234,
    revenue: 70146.66,
    category: 'Electronics'
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100',
    sales: 189,
    revenue: 37797.11,
    category: 'Wearables'
  },
  {
    id: '3',
    name: 'Eco-Friendly Water Bottle',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=100',
    sales: 345,
    revenue: 12071.55,
    category: 'Lifestyle'
  },
  {
    id: '4',
    name: 'Professional Camera Lens',
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=100',
    sales: 67,
    revenue: 60299.33,
    category: 'Photography'
  },
  {
    id: '5',
    name: 'Organic Cotton T-Shirt',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100',
    sales: 123,
    revenue: 3073.77,
    category: 'Clothing'
  }
];

// Recent Orders
export const mockRecentOrders: RecentOrder[] = [
  {
    id: '1',
    orderNumber: 'ORD-1704067200-001',
    customerName: 'John Doe',
    total: 414.57,
    status: 'delivered',
    createdAt: new Date('2024-01-28')
  },
  {
    id: '2',
    orderNumber: 'ORD-1704153600-002',
    customerName: 'Sarah Johnson',
    total: 225.99,
    status: 'processing',
    createdAt: new Date('2024-01-27')
  },
  {
    id: '3',
    orderNumber: 'ORD-1704240000-003',
    customerName: 'Michael Brown',
    total: 996.99,
    status: 'pending',
    createdAt: new Date('2024-01-26')
  },
  {
    id: '4',
    orderNumber: 'ORD-1704326400-004',
    customerName: 'Emily Davis',
    total: 156.78,
    status: 'shipped',
    createdAt: new Date('2024-01-25')
  },
  {
    id: '5',
    orderNumber: 'ORD-1704412800-005',
    customerName: 'David Wilson',
    total: 89.99,
    status: 'delivered',
    createdAt: new Date('2024-01-24')
  }
];

// Categories for dropdown menus
export const mockCategories = [
  'Electronics',
  'Wearables',
  'Lifestyle',
  'Photography',
  'Clothing',
  'Home & Garden',
  'Sports & Fitness',
  'Books & Media'
];

// Brands for dropdown menus
export const mockBrands = [
  'AudioTech',
  'FitTech',
  'EcoLife',
  'LensMaster',
  'GreenWear',
  'TechPro',
  'StyleCo',
  'ActiveWear'
];

// Geographic data
export interface GeographicData {
  country: string;
  countryCode: string;
  coordinates: [number, number]; // [lat, lng]
  revenue: number;
  orders: number;
  customers: number;
  growth: number;
  cities: CityData[];
}

export interface CityData {
  name: string;
  coordinates: [number, number];
  revenue: number;
  orders: number;
  customers: number;
}

export const mockGeographicData: GeographicData[] = [
  {
    country: 'United States',
    countryCode: 'US',
    coordinates: [39.8283, -98.5795],
    revenue: 28456.78,
    orders: 847,
    customers: 423,
    growth: 12.5,
    cities: [
      {
        name: 'New York',
        coordinates: [40.7128, -74.0060],
        revenue: 8932.45,
        orders: 234,
        customers: 156
      },
      {
        name: 'Los Angeles',
        coordinates: [34.0522, -118.2437],
        revenue: 7234.12,
        orders: 189,
        customers: 98
      },
      {
        name: 'Chicago',
        coordinates: [41.8781, -87.6298],
        revenue: 6123.89,
        orders: 167,
        customers: 87
      },
      {
        name: 'Houston',
        coordinates: [29.7604, -95.3698],
        revenue: 4567.23,
        orders: 134,
        customers: 76
      },
      {
        name: 'Miami',
        coordinates: [25.7617, -80.1918],
        revenue: 1599.09,
        orders: 123,
        customers: 6
      }
    ]
  },
  {
    country: 'Canada',
    countryCode: 'CA',
    coordinates: [56.1304, -106.3468],
    revenue: 8734.56,
    orders: 267,
    customers: 145,
    growth: 18.3,
    cities: [
      {
        name: 'Toronto',
        coordinates: [43.6532, -79.3832],
        revenue: 4234.78,
        orders: 134,
        customers: 78
      },
      {
        name: 'Vancouver',
        coordinates: [49.2827, -123.1207],
        revenue: 2876.43,
        orders: 89,
        customers: 45
      },
      {
        name: 'Montreal',
        coordinates: [45.5017, -73.5673],
        revenue: 1623.35,
        orders: 44,
        customers: 22
      }
    ]
  },
  {
    country: 'United Kingdom',
    countryCode: 'GB',
    coordinates: [55.3781, -3.4360],
    revenue: 6892.34,
    orders: 198,
    customers: 112,
    growth: 8.7,
    cities: [
      {
        name: 'London',
        coordinates: [51.5074, -0.1278],
        revenue: 4123.67,
        orders: 123,
        customers: 67
      },
      {
        name: 'Manchester',
        coordinates: [53.4808, -2.2426],
        revenue: 1534.23,
        orders: 45,
        customers: 28
      },
      {
        name: 'Birmingham',
        coordinates: [52.4862, -1.8904],
        revenue: 1234.44,
        orders: 30,
        customers: 17
      }
    ]
  },
  {
    country: 'Germany',
    countryCode: 'DE',
    coordinates: [51.1657, 10.4515],
    revenue: 5234.78,
    orders: 156,
    customers: 89,
    growth: 15.2,
    cities: [
      {
        name: 'Berlin',
        coordinates: [52.5200, 13.4050],
        revenue: 2345.67,
        orders: 67,
        customers: 34
      },
      {
        name: 'Munich',
        coordinates: [48.1351, 11.5820],
        revenue: 1678.43,
        orders: 48,
        customers: 29
      },
      {
        name: 'Hamburg',
        coordinates: [53.5511, 9.9937],
        revenue: 1210.68,
        orders: 41,
        customers: 26
      }
    ]
  },
  {
    country: 'France',
    countryCode: 'FR',
    coordinates: [46.6034, 1.8883],
    revenue: 4567.89,
    orders: 134,
    customers: 78,
    growth: 11.8,
    cities: [
      {
        name: 'Paris',
        coordinates: [48.8566, 2.3522],
        revenue: 2876.54,
        orders: 87,
        customers: 48
      },
      {
        name: 'Lyon',
        coordinates: [45.7640, 4.8357],
        revenue: 1123.45,
        orders: 32,
        customers: 19
      },
      {
        name: 'Marseille',
        coordinates: [43.2965, 5.3698],
        revenue: 567.90,
        orders: 15,
        customers: 11
      }
    ]
  },
  {
    country: 'Australia',
    countryCode: 'AU',
    coordinates: [-25.2744, 133.7751],
    revenue: 3456.78,
    orders: 98,
    customers: 56,
    growth: 22.1,
    cities: [
      {
        name: 'Sydney',
        coordinates: [-33.8688, 151.2093],
        revenue: 1876.45,
        orders: 54,
        customers: 32
      },
      {
        name: 'Melbourne',
        coordinates: [-37.8136, 144.9631],
        revenue: 1234.67,
        orders: 34,
        customers: 18
      },
      {
        name: 'Brisbane',
        coordinates: [-27.4698, 153.0251],
        revenue: 345.66,
        orders: 10,
        customers: 6
      }
    ]
  }
];
