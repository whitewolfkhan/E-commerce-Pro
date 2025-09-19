'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatsCard } from '@/components/dashboard/stats-card';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { GeographicAnalytics } from '@/components/dashboard/geographic-analytics';
import { 
  CurrencyDollarIcon,
  ShoppingBagIcon,
  UserGroupIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { mockDashboardStats, mockRevenueData, mockGeographicData } from '@/data/mockData';

export default function AnalyticsPage() {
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
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500">Detailed analytics and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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

      {/* Revenue Chart */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <RevenueChart data={mockRevenueData} />
        </div>
      </div>

      {/* Additional Analytics */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <ChartBarIcon className="h-5 w-5 mr-2" />
              Performance Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Conversion Rate</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">3.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Average Order Value</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">$247.32</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Customer Lifetime Value</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">$1,847.50</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Return Rate</span>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">2.1%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Growth Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Revenue Growth</span>
                <span className="text-sm font-medium text-green-600">+{mockDashboardStats.revenueGrowth.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Customer Growth</span>
                <span className="text-sm font-medium text-green-600">+{mockDashboardStats.customersGrowth.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Order Growth</span>
                <span className="text-sm font-medium text-green-600">+{mockDashboardStats.ordersGrowth.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Product Growth</span>
                <span className="text-sm font-medium text-green-600">+{mockDashboardStats.productsGrowth.toFixed(1)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Geographic Analytics */}
      <GeographicAnalytics data={mockGeographicData} />
    </div>
  );
}