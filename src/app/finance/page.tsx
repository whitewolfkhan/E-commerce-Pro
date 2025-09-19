'use client';

import { useState } from 'react';
import { PageGuard } from '@/components/route-guard';
import { PermissionGate, usePermissionCheck } from '@/components/permission-gate';
import { ExportButton, PermissionFormSection } from '@/components/permission-ui';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PERMISSIONS } from '@/lib/rbac';
import { CurrencyDollarIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

interface FinanceData {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  revenueGrowth: number;
  expenseGrowth: number;
  profitMargin: number;
}

const mockFinanceData: FinanceData = {
  totalRevenue: 125840.50,
  totalExpenses: 78920.30,
  netProfit: 46920.20,
  revenueGrowth: 12.5,
  expenseGrowth: -3.2,
  profitMargin: 37.2
};

const monthlyData = [
  { month: 'Jan', revenue: 10500, expenses: 6800, profit: 3700 },
  { month: 'Feb', revenue: 11200, expenses: 7100, profit: 4100 },
  { month: 'Mar', revenue: 12800, expenses: 7900, profit: 4900 },
  { month: 'Apr', revenue: 10900, expenses: 6600, profit: 4300 },
  { month: 'May', revenue: 13400, expenses: 8200, profit: 5200 },
  { month: 'Jun', revenue: 12600, expenses: 7800, profit: 4800 },
];

function FinancePageContent() {
  const [financeData] = useState<FinanceData>(mockFinanceData);
  const { hasPermission } = usePermissionCheck();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Finance Dashboard</h1>
          <p className="text-gray-500">Monitor financial performance and reports</p>
        </div>
        <div className="flex items-center space-x-3">
          <PermissionGate permission={PERMISSIONS.FINANCE_REPORTS}>
            <ExportButton entity="financial reports" />
          </PermissionGate>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">{formatCurrency(financeData.totalRevenue)}</p>
                <div className="flex items-center mt-2">
                  <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">{formatPercentage(financeData.revenueGrowth)}</span>
                  <span className="text-sm text-gray-500 ml-1">vs last month</span>
                </div>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <CurrencyDollarIcon className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Expenses</p>
                <p className="text-3xl font-bold text-gray-900">{formatCurrency(financeData.totalExpenses)}</p>
                <div className="flex items-center mt-2">
                  <ArrowTrendingDownIcon className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">{formatPercentage(financeData.expenseGrowth)}</span>
                  <span className="text-sm text-gray-500 ml-1">vs last month</span>
                </div>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <ArrowTrendingDownIcon className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Net Profit</p>
                <p className="text-3xl font-bold text-gray-900">{formatCurrency(financeData.netProfit)}</p>
                <div className="flex items-center mt-2">
                  <span className="text-sm text-gray-500">Profit Margin: </span>
                  <span className="text-sm font-medium text-gray-900 ml-1">{financeData.profitMargin}%</span>
                </div>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <ArrowTrendingUpIcon className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Month</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expenses</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Profit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Margin</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {monthlyData.map((data, index) => {
                  const margin = ((data.profit / data.revenue) * 100).toFixed(1);
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {data.month}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(data.revenue)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(data.expenses)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(data.profit)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {margin}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Financial Reports Section - Only for users with finance:reports permission */}
      <PermissionFormSection
        title="Financial Reports"
        description="Generate detailed financial reports and analysis"
        uiElement="financial-reports"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <DocumentTextIcon className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900">P&L Report</h3>
              <p className="text-sm text-gray-500 mt-1">Profit & Loss Statement</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <DocumentTextIcon className="h-12 w-12 text-green-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900">Cash Flow</h3>
              <p className="text-sm text-gray-500 mt-1">Cash Flow Statement</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <DocumentTextIcon className="h-12 w-12 text-purple-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900">Balance Sheet</h3>
              <p className="text-sm text-gray-500 mt-1">Assets & Liabilities</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <DocumentTextIcon className="h-12 w-12 text-orange-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900">Tax Report</h3>
              <p className="text-sm text-gray-500 mt-1">Tax Documentation</p>
            </CardContent>
          </Card>
        </div>
      </PermissionFormSection>

      {/* Financial Controls - Only for users with finance:write permission */}
      <PermissionGate permission={PERMISSIONS.FINANCE_WRITE}>
        <Card>
          <CardHeader>
            <CardTitle>Financial Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                <h3 className="font-medium text-gray-900">Budget Management</h3>
                <p className="text-sm text-gray-500 mt-1">Set and manage budgets</p>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                <h3 className="font-medium text-gray-900">Expense Tracking</h3>
                <p className="text-sm text-gray-500 mt-1">Track and categorize expenses</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </PermissionGate>
    </div>
  );
}

export default function FinancePage() {
  return (
    <PageGuard>
      <FinancePageContent />
    </PageGuard>
  );
}