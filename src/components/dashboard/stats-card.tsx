import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency, formatNumber, calculatePercentageChange } from '@/lib/utils';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

interface StatsCardProps {
  title: string;
  value: number | string;
  previousValue?: number;
  icon?: React.ComponentType<any>;
  format?: 'currency' | 'number' | 'string';
  className?: string;
}

export function StatsCard({
  title,
  value,
  previousValue,
  icon: Icon,
  format = 'string',
  className,
}: StatsCardProps) {
  const formatValue = (val: number | string) => {
    if (typeof val === 'string') return val;
    
    switch (format) {
      case 'currency':
        return formatCurrency(val);
      case 'number':
        return formatNumber(val);
      default:
        return val.toString();
    }
  };

  const percentageChange = 
    previousValue !== undefined && typeof value === 'number'
      ? calculatePercentageChange(value, previousValue)
      : null;

  const isPositive = percentageChange !== null && percentageChange > 0;
  const isNegative = percentageChange !== null && percentageChange < 0;

  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="flex items-center">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatValue(value)}
            </p>
            {percentageChange !== null && (
              <div className="mt-2 flex items-center text-sm">
                {isPositive && (
                  <>
                    <ArrowUpIcon className="h-4 w-4 text-green-500" />
                    <span className="ml-1 text-green-600">
                      +{Math.abs(percentageChange).toFixed(1)}%
                    </span>
                  </>
                )}
                {isNegative && (
                  <>
                    <ArrowDownIcon className="h-4 w-4 text-red-500" />
                    <span className="ml-1 text-red-600">
                      -{Math.abs(percentageChange).toFixed(1)}%
                    </span>
                  </>
                )}
                {percentageChange === 0 && (
                  <span className="text-gray-500">No change</span>
                )}
                <span className="ml-1 text-gray-500">from last month</span>
              </div>
            )}
          </div>
          {Icon && (
            <div className="ml-4">
              <Icon className="h-8 w-8 text-gray-400" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}