'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';
import { webSocketService, RealTimeUpdate } from '@/lib/realtime';
import { 
  ShoppingCartIcon,
  UserIcon,
  CubeIcon,
  CurrencyDollarIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface NotificationProps {
  update: RealTimeUpdate;
  onClose: () => void;
}

function NotificationCard({ update, onClose }: NotificationProps) {
  const getIcon = (type: RealTimeUpdate['type']) => {
    switch (type) {
      case 'new_order':
        return <ShoppingCartIcon className="h-5 w-5 text-blue-600" />;
      case 'order_update':
        return <ShoppingCartIcon className="h-5 w-5 text-purple-600" />;
      case 'new_customer':
        return <UserIcon className="h-5 w-5 text-green-600" />;
      case 'product_update':
        return <CubeIcon className="h-5 w-5 text-orange-600" />;
      case 'revenue_update':
        return <CurrencyDollarIcon className="h-5 w-5 text-emerald-600" />;
      default:
        return <ShoppingCartIcon className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTitle = (type: RealTimeUpdate['type']) => {
    switch (type) {
      case 'new_order':
        return 'New Order';
      case 'order_update':
        return 'Order Updated';
      case 'new_customer':
        return 'New Customer';
      case 'product_update':
        return 'Product Update';
      case 'revenue_update':
        return 'Revenue Update';
      default:
        return 'Update';
    }
  };

  const getDescription = (update: RealTimeUpdate) => {
    const { type, data } = update;
    switch (type) {
      case 'new_order':
        return `${data.customerName} placed an order for ${formatCurrency(data.total)} from ${data.country}`;
      case 'order_update':
        return `Order ${data.orderNumber} status changed to "${data.newStatus}" for ${data.customerName}`;
      case 'new_customer':
        return `${data.name} signed up from ${data.country}`;
      case 'product_update':
        return data.action === 'stock_low' 
          ? `${data.name} is running low (${data.stock} left)` 
          : `${data.name} stock updated to ${data.stock}`;
      case 'revenue_update':
        return `Generated ${formatCurrency(data.amount)} in ${data.country} in the ${data.period}`;
      default:
        return 'Something happened';
    }
  };

  const getBgColor = (type: RealTimeUpdate['type']) => {
    switch (type) {
      case 'new_order':
        return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      case 'order_update':
        return 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800';
      case 'new_customer':
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'product_update':
        return 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800';
      case 'revenue_update':
        return 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800';
      default:
        return 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
    }
  };

  return (
    <Card className={`p-3 sm:p-4 mb-2 sm:mb-3 transition-all duration-300 hover:shadow-md ${getBgColor(update.type)}`}>
      <div className="flex items-start space-x-2 sm:space-x-3">
        <div className="flex-shrink-0">
          {getIcon(update.type)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-xs sm:text-sm font-medium text-gray-900 dark:text-gray-100">
              {getTitle(update.type)}
            </p>
            <div className="flex items-center space-x-1 sm:space-x-2">
              <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
                {formatRelativeTime(update.timestamp)}
              </p>
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors touch-manipulation"
              >
                <XMarkIcon className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
              </button>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
            {getDescription(update)}
          </p>
        </div>
      </div>
    </Card>
  );
}

export function RealTimeNotifications() {
  const [notifications, setNotifications] = useState<RealTimeUpdate[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'connecting'>('connecting');

  useEffect(() => {
    const handleUpdate = (update: RealTimeUpdate) => {
      setNotifications(prev => [update, ...prev.slice(0, 4)]); // Keep only 5 most recent
      
      // Auto-remove notification after 10 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n !== update));
      }, 10000);
    };

    const handleConnection = () => {
      setConnectionStatus('connected');
    };

    const handleDisconnection = () => {
      setConnectionStatus('disconnected');
    };

    // Subscribe to all update types
    webSocketService.on('new_order', handleUpdate);
    webSocketService.on('order_update', handleUpdate);
    webSocketService.on('new_customer', handleUpdate);
    webSocketService.on('product_update', handleUpdate);
    webSocketService.on('revenue_update', handleUpdate);
    webSocketService.on('connection', handleConnection);
    webSocketService.on('disconnect', handleDisconnection);

    // Check initial connection status
    if (webSocketService.isConnected()) {
      setConnectionStatus('connected');
    }

    return () => {
      // Cleanup event listeners
      webSocketService.off('new_order', handleUpdate);
      webSocketService.off('order_update', handleUpdate);
      webSocketService.off('new_customer', handleUpdate);
      webSocketService.off('product_update', handleUpdate);
      webSocketService.off('revenue_update', handleUpdate);
      webSocketService.off('connection', handleConnection);
      webSocketService.off('disconnect', handleDisconnection);
    };
  }, []);

  const removeNotification = (notification: RealTimeUpdate) => {
    setNotifications(prev => prev.filter(n => n !== notification));
  };

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'bg-green-500';
      case 'connecting': return 'bg-yellow-500';
      case 'disconnected': return 'bg-red-500';
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'connected': return 'Live';
      case 'connecting': return 'Connecting...';
      case 'disconnected': return 'Offline';
    }
  };

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-2 sm:right-4 z-50">
        <button
          onClick={toggleVisibility}
          className="bg-white dark:bg-gray-800 shadow-lg rounded-full p-2 sm:p-3 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-200"
        >
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className={`w-2 h-2 rounded-full ${getStatusColor()}`}></div>
            <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">Live</span>
            {notifications.length > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center">
                {notifications.length}
              </span>
            )}
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-2 sm:right-4 z-50 w-72 sm:w-80">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-t-lg border border-gray-200 dark:border-gray-700 p-2 sm:p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${getStatusColor()}`}></div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">Live Updates</h3>
            <span className="text-xs text-gray-500 dark:text-gray-400">({getStatusText()})</span>
          </div>
          <button
            onClick={toggleVisibility}
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <XMarkIcon className="h-4 w-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white dark:bg-gray-800 border-x border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto">
        <div className="p-3">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p className="text-sm">No recent updates</p>
              <p className="text-xs mt-1">Waiting for live data...</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification, index) => (
                <NotificationCard
                  key={`${notification.timestamp.getTime()}-${index}`}
                  update={notification}
                  onClose={() => removeNotification(notification)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-b-lg border border-gray-200 dark:border-gray-700 border-t-0 p-2">
        <p className="text-xs text-center text-gray-500 dark:text-gray-400">
          Updates refresh automatically
        </p>
      </div>
    </div>
  );
}