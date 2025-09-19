import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RecentOrder } from '@/types';
import { formatCurrency, formatRelativeTime, getStatusColor } from '@/lib/utils';

interface RecentOrdersProps {
  orders: RecentOrder[];
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Orders</CardTitle>
        <Button variant="outline" size="sm" asChild>
          <Link href="/orders">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-b-0"
            >
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-gray-900">
                  {order.orderNumber}
                </p>
                <p className="text-sm text-gray-500">{order.customerName}</p>
                <p className="text-xs text-gray-400">
                  {formatRelativeTime(order.createdAt)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {formatCurrency(order.total)}
                </p>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div className="text-center py-8">
              <p className="text-sm text-gray-500">No recent orders found.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}