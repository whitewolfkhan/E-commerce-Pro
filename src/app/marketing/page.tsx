'use client';

import { useState } from 'react';
import { PageGuard } from '@/components/route-guard';
import { PermissionGate, usePermissionCheck } from '@/components/permission-gate';
import { CreateButton, EditButton, DeleteButton, PermissionFormSection } from '@/components/permission-ui';
import { CreateCampaignModal } from '@/components/modals';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PERMISSIONS } from '@/lib/rbac';
import { 
  MegaphoneIcon, 
  EnvelopeIcon, 
  ChartBarIcon, 
  UserGroupIcon,
  PlayIcon,
  PauseIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

interface Campaign {
  id: string;
  name: string;
  type: 'email' | 'social' | 'display' | 'search';
  status: 'active' | 'paused' | 'completed' | 'draft';
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  startDate: string;
  endDate: string;
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Summer Sale 2024',
    type: 'email',
    status: 'active',
    budget: 5000,
    spent: 3200,
    impressions: 45000,
    clicks: 1200,
    conversions: 89,
    startDate: '2024-01-01',
    endDate: '2024-01-31'
  },
  {
    id: '2',
    name: 'New Product Launch',
    type: 'social',
    status: 'active',
    budget: 8000,
    spent: 5600,
    impressions: 78000,
    clicks: 2400,
    conversions: 156,
    startDate: '2024-01-10',
    endDate: '2024-02-10'
  },
  {
    id: '3',
    name: 'Brand Awareness',
    type: 'display',
    status: 'paused',
    budget: 3000,
    spent: 1800,
    impressions: 32000,
    clicks: 800,
    conversions: 42,
    startDate: '2023-12-15',
    endDate: '2024-01-15'
  }
];

function MarketingPageContent() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { hasPermission } = usePermissionCheck();

  const handleCreateCampaign = (newCampaign: Campaign) => {
    setCampaigns(prev => [...prev, newCampaign]);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email':
        return <EnvelopeIcon className="h-4 w-4" />;
      case 'social':
        return <UserGroupIcon className="h-4 w-4" />;
      case 'display':
        return <EyeIcon className="h-4 w-4" />;
      case 'search':
        return <MegaphoneIcon className="h-4 w-4" />;
      default:
        return <MegaphoneIcon className="h-4 w-4" />;
    }
  };

  const totalBudget = campaigns.reduce((sum, campaign) => sum + campaign.budget, 0);
  const totalSpent = campaigns.reduce((sum, campaign) => sum + campaign.spent, 0);
  const totalImpressions = campaigns.reduce((sum, campaign) => sum + campaign.impressions, 0);
  const totalClicks = campaigns.reduce((sum, campaign) => sum + campaign.clicks, 0);
  const totalConversions = campaigns.reduce((sum, campaign) => sum + campaign.conversions, 0);

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Marketing Dashboard</h1>
          <p className="text-gray-500">Manage campaigns and track marketing performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <PermissionGate permission={PERMISSIONS.MARKETING_CAMPAIGNS}>
            <CreateButton 
              entity="campaign" 
              onClick={() => setShowCreateModal(true)}
            />
          </PermissionGate>
        </div>
      </div>

      {/* Marketing Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <MegaphoneIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
                <p className="text-2xl font-bold text-gray-900">
                  {campaigns.filter(c => c.status === 'active').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <ChartBarIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Budget</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalBudget)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <EyeIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Impressions</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(totalImpressions)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <UserGroupIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Clicks</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(totalClicks)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <ChartBarIcon className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Conversions</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(totalConversions)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Campaigns Table */}
      <Card>
        <CardHeader>
          <CardTitle>Marketing Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Campaign</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Budget</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Performance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                  <PermissionGate permission={PERMISSIONS.MARKETING_WRITE}>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </PermissionGate>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {campaigns.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="p-2 bg-gray-100 rounded-lg mr-3">
                          {getTypeIcon(campaign.type)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                          <div className="text-sm text-gray-500 capitalize">{campaign.type} Campaign</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800 capitalize">
                        {campaign.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)} capitalize`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{formatCurrency(campaign.budget)}</div>
                      <div className="text-sm text-gray-500">Spent: {formatCurrency(campaign.spent)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div>Impressions: {formatNumber(campaign.impressions)}</div>
                        <div>Clicks: {formatNumber(campaign.clicks)} | Conversions: {formatNumber(campaign.conversions)}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div>{new Date(campaign.startDate).toLocaleDateString()}</div>
                      <div>to {new Date(campaign.endDate).toLocaleDateString()}</div>
                    </td>
                    <PermissionGate permission={PERMISSIONS.MARKETING_WRITE}>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          {campaign.status === 'active' ? (
                            <button className="p-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 rounded">
                              <PauseIcon className="h-4 w-4" />
                            </button>
                          ) : (
                            <button className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded">
                              <PlayIcon className="h-4 w-4" />
                            </button>
                          )}
                          <EditButton 
                            entity="campaign"
                            onClick={() => alert(`Edit campaign ${campaign.name} functionality would go here`)}
                            className="h-8 w-8 p-0"
                          />
                          <DeleteButton 
                            entity="campaign"
                            onClick={() => alert(`Delete campaign ${campaign.name} functionality would go here`)}
                            className="h-8 w-8 p-0"
                          />
                        </div>
                      </td>
                    </PermissionGate>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Marketing Tools - Only for users with marketing:campaigns permission */}
      <PermissionFormSection
        title="Marketing Tools"
        description="Advanced marketing and campaign management tools"
        uiElement="marketing-campaigns"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <EnvelopeIcon className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900">Email Builder</h3>
              <p className="text-sm text-gray-500 mt-1">Create and send email campaigns</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <UserGroupIcon className="h-12 w-12 text-purple-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900">Audience Segments</h3>
              <p className="text-sm text-gray-500 mt-1">Manage customer segments</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <ChartBarIcon className="h-12 w-12 text-green-600 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900">Analytics</h3>
              <p className="text-sm text-gray-500 mt-1">Campaign performance insights</p>
            </CardContent>
          </Card>
        </div>
      </PermissionFormSection>

      {/* Campaign Templates - Read-only for non-writers */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Templates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Welcome Series', 'Product Launch', 'Seasonal Sale', 'Re-engagement'].map((template) => (
              <div key={template} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <h3 className="font-medium text-gray-900 mb-2">{template}</h3>
                <p className="text-sm text-gray-500 mb-3">Pre-built campaign template</p>
                <PermissionGate 
                  permission={PERMISSIONS.MARKETING_WRITE}
                  fallback={
                    <button className="text-sm text-gray-400 cursor-not-allowed">View Only</button>
                  }
                >
                  <button className="text-sm text-blue-600 hover:text-blue-700">
                    Use Template
                  </button>
                </PermissionGate>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create Campaign Modal */}
      <CreateCampaignModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateCampaign}
      />
    </div>
  );
}

export default function MarketingPage() {
  return (
    <PageGuard>
      <MarketingPageContent />
    </PageGuard>
  );
}