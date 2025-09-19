'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { webSocketService, RealTimeUpdate } from '@/lib/realtime';
import { 
  ShoppingCartIcon,
  UserIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';

interface LiveStats {
  totalOrders: number;
  newCustomers: number;
  revenue: number;
  avgOrderValue: number;
  recentUpdates: number;
}

export function LiveStats() {
  const [stats, setStats] = useState<LiveStats>({
    totalOrders: 1247,
    newCustomers: 89,
    revenue: 42750,
    avgOrderValue: 156.50,
    recentUpdates: 0
  });
  
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting'>('connecting');

  useEffect(() => {
    const handleNewOrder = (update: RealTimeUpdate) => {
      if (update.type === 'new_order') {
        setStats(prev => ({
          ...prev,
          totalOrders: prev.totalOrders + 1,
          revenue: prev.revenue + update.data.total,
          avgOrderValue: (prev.revenue + update.data.total) / (prev.totalOrders + 1),
          recentUpdates: prev.recentUpdates + 1
        }));
        setLastUpdate(update.timestamp);
      }
    };

    const handleNewCustomer = (update: RealTimeUpdate) => {
      if (update.type === 'new_customer') {
        setStats(prev => ({
          ...prev,
          newCustomers: prev.newCustomers + 1,
          recentUpdates: prev.recentUpdates + 1
        }));
        setLastUpdate(update.timestamp);
      }
    };

    const handleRevenueUpdate = (update: RealTimeUpdate) => {
      if (update.type === 'revenue_update') {
        setStats(prev => ({
          ...prev,
          revenue: prev.revenue + update.data.amount,
          recentUpdates: prev.recentUpdates + 1
        }));
        setLastUpdate(update.timestamp);
      }
    };

    const handleConnection = () => {
      setConnectionStatus('connected');
    };

    const handleDisconnection = () => {
      setConnectionStatus('disconnected');
    };

    // Subscribe to updates
    webSocketService.on('new_order', handleNewOrder);
    webSocketService.on('new_customer', handleNewCustomer);
    webSocketService.on('revenue_update', handleRevenueUpdate);
    webSocketService.on('connection', handleConnection);
    webSocketService.on('disconnect', handleDisconnection);

    // Check initial connection status
    if (webSocketService.isConnected()) {
      setConnectionStatus('connected');
    }

    return () => {
      webSocketService.off('new_order', handleNewOrder);
      webSocketService.off('new_customer', handleNewCustomer);
      webSocketService.off('revenue_update', handleRevenueUpdate);
      webSocketService.off('connection', handleConnection);
      webSocketService.off('disconnect', handleDisconnection);
    };
  }, []);

  const getStatusIndicator = () => {
    const statusClasses = {
      connected: 'bg-green-500 animate-pulse',
      connecting: 'bg-yellow-500 animate-pulse',
      disconnected: 'bg-red-500'
    };
    
    return (
      <div className={`w-2 h-2 rounded-full ${statusClasses[connectionStatus]}`}></div>
    );
  };

  const statCards = [
    {
      title: 'Total Orders',
      value: formatNumber(stats.totalOrders),
      icon: ShoppingCartIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      change: '+12.5%'
    },
    {
      title: 'New Customers',
      value: formatNumber(stats.newCustomers),
      icon: UserIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      change: '+8.2%'
    },
    {
      title: 'Revenue',
      value: formatCurrency(stats.revenue),
      icon: CurrencyDollarIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      change: '+15.3%'
    },
    {
      title: 'Avg Order Value',
      value: formatCurrency(stats.avgOrderValue),
      icon: ArrowTrendingUpIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      change: '+3.7%'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Live Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
        <div className="flex items-center space-x-2">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Live Dashboard</h2>
          {getStatusIndicator()}
          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            {connectionStatus === 'connected' ? 'Live' : connectionStatus === 'connecting' ? 'Connecting...' : 'Offline'}
          </span>
        </div>
        {lastUpdate && (
          <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Last update: {lastUpdate.toLocaleTimeString()}
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {statCards.map((stat, index) => {
          const IconComponent = stat.icon;
          
          return (
            <Card key={stat.title} className={`p-4 sm:p-5 lg:p-6 hover:shadow-lg transition-all duration-200 ${stat.bgColor} border-0`}>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <IconComponent className={`h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 ${stat.color}`} />
                </div>
                <div className="ml-3 sm:ml-4 lg:ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                      {stat.title}
                    </dt>
                    <dd className="flex flex-col sm:flex-row sm:items-baseline">
                      <div className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-gray-100">
                        {stat.value}
                      </div>
                      <div className="sm:ml-2 flex items-baseline text-xs sm:text-sm font-semibold text-green-600">
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity Summary */}
      <Card className="p-4 sm:p-5 lg:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-100">Real-Time Activity</h3>
          <div className="flex items-center space-x-2">
            {getStatusIndicator()}
            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {stats.recentUpdates} updates received
            </span>
          </div>
        </div>
        
        <div className="space-y-2 sm:space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Orders processing</span>
            </div>
            <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-gray-100">
              {connectionStatus === 'connected' ? 'Active' : 'Inactive'}
            </span>
          </div>
          
          <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Customer tracking</span>
            </div>
            <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-gray-100">
              {connectionStatus === 'connected' ? 'Active' : 'Inactive'}
            </span>
          </div>
          
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Revenue streaming</span>
            </div>
            <span className="text-xs sm:text-sm font-medium text-gray-900 dark:text-gray-100">
              {connectionStatus === 'connected' ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}