'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { GeographicData } from '@/data/mockData';

interface GeographicAnalyticsProps {
  data: GeographicData[];
}

export function GeographicAnalytics({ data }: GeographicAnalyticsProps) {
  const [selectedCountry, setSelectedCountry] = useState<GeographicData | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; data: GeographicData } | null>(null);

  const getMarkerSize = (revenue: number) => {
    const maxRevenue = Math.max(...data.map(d => d.revenue));
    const minSize = 8;
    const maxSize = 30;
    return minSize + (revenue / maxRevenue) * (maxSize - minSize);
  };

  const getMarkerColor = (growth: number) => {
    if (growth > 15) return '#10b981'; // green
    if (growth > 10) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const handleMouseMove = (e: React.MouseEvent, countryData: GeographicData) => {
    setTooltip({
      x: e.clientX,
      y: e.clientY,
      data: countryData
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  return (
    <div className="space-y-6">
      {/* World Map Visualization */}
      <Card>
        <CardHeader>
          <CardTitle>Global Sales Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-96 bg-blue-50 dark:bg-gray-800 rounded-lg overflow-hidden">
            {/* Simple world map representation with positioned markers */}
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 800 400"
              className="absolute inset-0"
            >
              {/* Simple world map outline */}
              <path
                d="M100 50 L700 50 L700 350 L100 350 Z M150 100 Q200 80 250 100 T350 120 L400 140 Q450 130 500 140 L550 150 Q600 140 650 160 L150 100 Z M200 180 Q250 170 300 180 T400 190 L450 200 Q500 190 550 200 L600 210 L200 180 Z M120 250 Q170 240 220 250 T320 270 L370 280 Q420 270 470 280 L520 290 Q570 280 620 300 L120 250 Z"
                fill="#e5e7eb"
                stroke="#9ca3af"
                strokeWidth="1"
                className="dark:fill-gray-700 dark:stroke-gray-600"
              />
              
              {/* Country markers */}
              {data.map((country) => {
                // Convert lat/lng to SVG coordinates (simplified)
                const x = ((country.coordinates[1] + 180) / 360) * 800;
                const y = ((90 - country.coordinates[0]) / 180) * 400;
                const size = getMarkerSize(country.revenue);
                const color = getMarkerColor(country.growth);
                
                return (
                  <g key={country.countryCode}>
                    <circle
                      cx={x}
                      cy={y}
                      r={size}
                      fill={color}
                      opacity={0.8}
                      className="cursor-pointer hover:opacity-100 transition-opacity"
                      onMouseEnter={(e) => handleMouseMove(e as any, country)}
                      onMouseLeave={handleMouseLeave}
                      onClick={() => setSelectedCountry(country)}
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r={size + 2}
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      className="pointer-events-none"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Tooltip */}
            {tooltip && (
              <div
                className="fixed z-50 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg p-3 pointer-events-none"
                style={{
                  left: tooltip.x + 10,
                  top: tooltip.y - 10,
                  transform: 'translate(-50%, -100%)'
                }}
              >
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                  {tooltip.data.country}
                </h4>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <p>Revenue: {formatCurrency(tooltip.data.revenue)}</p>
                  <p>Orders: {formatNumber(tooltip.data.orders)}</p>
                  <p>Customers: {formatNumber(tooltip.data.customers)}</p>
                  <p className={`font-semibold ${
                    tooltip.data.growth > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    Growth: {tooltip.data.growth > 0 ? '+' : ''}{tooltip.data.growth}%
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="mt-4 flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-600 dark:text-gray-400">Growth &gt; 15%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-gray-600 dark:text-gray-400">Growth 10-15%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-gray-600 dark:text-gray-400">Growth &lt; 10%</span>
              </div>
            </div>
            <p className="text-gray-500 dark:text-gray-400">
              Circle size represents revenue volume
            </p>
          </div>

          {/* Selected Country Details */}
          {selectedCountry && (
            <div className="mt-6 p-4 bg-blue-50 dark:bg-gray-700/50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                {selectedCountry.country} Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Revenue</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {formatCurrency(selectedCountry.revenue)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Orders</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {formatNumber(selectedCountry.orders)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Customers</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {formatNumber(selectedCountry.customers)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Growth</p>
                  <p className={`text-lg font-semibold ${
                    selectedCountry.growth > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {selectedCountry.growth > 0 ? '+' : ''}{selectedCountry.growth}%
                  </p>
                </div>
              </div>

              {/* Top Cities */}
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Top Cities
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {selectedCountry.cities.slice(0, 3).map((city) => (
                    <div key={city.name} className="bg-white dark:bg-gray-800 p-3 rounded-md">
                      <p className="font-medium text-gray-900 dark:text-gray-100">{city.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {formatCurrency(city.revenue)}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        {formatNumber(city.orders)} orders
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Country Rankings */}
      <Card>
        <CardHeader>
          <CardTitle>Top Countries by Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data
              .sort((a, b) => b.revenue - a.revenue)
              .map((country, index) => (
                <div 
                  key={country.countryCode}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                  onClick={() => setSelectedCountry(country)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-semibold">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {country.country}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {formatNumber(country.customers)} customers • {formatNumber(country.orders)} orders
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {formatCurrency(country.revenue)}
                    </p>
                    <p className={`text-sm ${
                      country.growth > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {country.growth > 0 ? '+' : ''}{country.growth}%
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}