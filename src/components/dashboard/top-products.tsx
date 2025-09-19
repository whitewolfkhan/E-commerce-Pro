import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TopProduct } from '@/types';
import { formatCurrency, formatNumber } from '@/lib/utils';

interface TopProductsProps {
  products: TopProduct[];
}

export function TopProducts({ products }: TopProductsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Top Products</CardTitle>
        <Button variant="outline" size="sm" asChild>
          <Link href="/products">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="flex items-center space-x-4 border-b border-gray-100 pb-4 last:border-b-0"
            >
              <div className="flex-shrink-0">
                <div className="h-12 w-12 relative rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {product.name}
                </p>
                <p className="text-sm text-gray-500">{product.category}</p>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-xs text-gray-400">
                    {formatNumber(product.sales)} sold
                  </span>
                  <span className="text-xs font-medium text-green-600">
                    {formatCurrency(product.revenue)}
                  </span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="text-right">
                  <span className="text-lg font-bold text-blue-600">
                    #{index + 1}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {products.length === 0 && (
            <div className="text-center py-8">
              <p className="text-sm text-gray-500">No top products found.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}