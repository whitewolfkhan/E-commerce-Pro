import {
  CurrencyDollarIcon,
  ShoppingBagIcon,
  UserGroupIcon,
  ClipboardDocumentListIcon,
} from '@heroicons/react/24/outline';
import { StatsCard } from '@/components/dashboard/stats-card';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { RecentOrders } from '@/components/dashboard/recent-orders';
import { TopProducts } from '@/components/dashboard/top-products';
import { LiveStats } from '@/components/dashboard/live-stats';
import {
  mockDashboardStats,
  mockRevenueData,
  mockRecentOrders,
  mockTopProducts,
} from '@/data/mockData';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Revenue',
      value: mockDashboardStats.totalRevenue,
      previousValue: mockDashboardStats.totalRevenue / (1 + mockDashboardStats.revenueGrowth / 100),
      icon: CurrencyDollarIcon,
      format: 'currency' as const,
    },
    {
      title: 'Orders',
      value: mockDashboardStats.totalOrders,
      previousValue: Math.round(mockDashboardStats.totalOrders / (1 + mockDashboardStats.ordersGrowth / 100)),
      icon: ClipboardDocumentListIcon,
      format: 'number' as const,
    },
    {
      title: 'Customers',
      value: mockDashboardStats.totalCustomers,
      previousValue: Math.round(mockDashboardStats.totalCustomers / (1 + mockDashboardStats.customersGrowth / 100)),
      icon: UserGroupIcon,
      format: 'number' as const,
    },
    {
      title: 'Products',
      value: mockDashboardStats.totalProducts,
      previousValue: Math.round(mockDashboardStats.totalProducts / (1 + mockDashboardStats.productsGrowth / 100)),
      icon: ShoppingBagIcon,
      format: 'number' as const,
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Live Stats */}
      <LiveStats />
      
      {/* Stats Cards */}
      <div className="grid gap-3 sm:gap-4 lg:gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            previousValue={stat.previousValue}
            icon={stat.icon}
            format={stat.format}
          />
        ))}
      </div>

      {/* Charts and Analytics */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart data={mockRevenueData} />
        </div>
        <div className="lg:col-span-1">
          <RecentOrders orders={mockRecentOrders} />
        </div>
      </div>

      {/* Top Products */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
        <TopProducts products={mockTopProducts.slice(0, 5)} />
        <div className="space-y-4 sm:space-y-6">
          {/* Additional widgets can be added here */}
          <div className="lg:hidden">
            {/* Mobile-specific content if needed */}
          </div>
        </div>
      </div>
    </div>
  );
}
