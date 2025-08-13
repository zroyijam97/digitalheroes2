'use client';

import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import {
  BanknotesIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  CreditCardIcon,
  CalendarDaysIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';

// Mock data for earnings
const earningsData = {
  totalEarnings: 45280,
  monthlyEarnings: 8450,
  weeklyEarnings: 1950,
  dailyEarnings: 280,
  pendingPayouts: 2340,
  availableBalance: 6110,
  conversionRate: 3.8,
  totalViews: 12450,
};

const recentTransactions = [
  {
    id: 1,
    type: 'Product Sale',
    product: 'Digital Marketing Course',
    amount: 197,
    date: '2024-01-15',
    status: 'completed',
    customer: 'John Smith',
  },
  {
    id: 2,
    type: 'Subscription',
    product: 'Premium Membership',
    amount: 29,
    date: '2024-01-15',
    status: 'completed',
    customer: 'Sarah Johnson',
  },
  {
    id: 3,
    type: 'Coaching Session',
    product: '1:1 Business Coaching',
    amount: 150,
    date: '2024-01-14',
    status: 'pending',
    customer: 'Mike Wilson',
  },
  {
    id: 4,
    type: 'Event Ticket',
    product: 'Entrepreneurship Workshop',
    amount: 89,
    date: '2024-01-14',
    status: 'completed',
    customer: 'Emma Davis',
  },
  {
    id: 5,
    type: 'Product Sale',
    product: 'E-book Bundle',
    amount: 47,
    date: '2024-01-13',
    status: 'completed',
    customer: 'David Brown',
  },
];

const monthlyData = [
  { month: 'Jul', earnings: 3200 },
  { month: 'Aug', earnings: 4100 },
  { month: 'Sep', earnings: 3800 },
  { month: 'Oct', earnings: 5200 },
  { month: 'Nov', earnings: 6800 },
  { month: 'Dec', earnings: 7400 },
  { month: 'Jan', earnings: 8450 },
];

export default function EarnPage() {
  const { user } = useUser();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please sign in</h2>
          <p className="text-gray-600">You need to be signed in to view your earnings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/dashboard" className="text-indigo-600 hover:text-indigo-700 mr-4">
                ← Back to Dashboard
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Earnings & Analytics</h1>
                <p className="text-gray-600">Track your revenue and financial performance</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                Export Data
              </button>
              <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                <PlusIcon className="h-4 w-4 mr-2" />
                Request Payout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Earnings Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BanknotesIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                <p className="text-2xl font-semibold text-gray-900">
                  ${earningsData.totalEarnings.toLocaleString()}
                </p>
                <p className="text-sm text-green-600">All time</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CalendarDaysIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">This Month</p>
                <p className="text-2xl font-semibold text-gray-900">
                  ${earningsData.monthlyEarnings.toLocaleString()}
                </p>
                <p className="text-sm text-green-600">+12% from last month</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CreditCardIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Available Balance</p>
                <p className="text-2xl font-semibold text-gray-900">
                  ${earningsData.availableBalance.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">Ready for payout</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ArrowTrendingUpIcon className="h-8 w-8 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Conversion Rate</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {earningsData.conversionRate}%
                </p>
                <p className="text-sm text-green-600">+0.3% this week</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Earnings Chart */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Monthly Earnings Trend</h3>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-md">6M</button>
                  <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 rounded-md">1Y</button>
                  <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 rounded-md">All</button>
                </div>
              </div>
              
              {/* Simple Bar Chart */}
              <div className="space-y-4">
                {monthlyData.map((data, index) => (
                  <div key={data.month} className="flex items-center">
                    <div className="w-12 text-sm text-gray-600">{data.month}</div>
                    <div className="flex-1 mx-4">
                      <div className="bg-gray-200 rounded-full h-6 relative">
                        <div 
                          className="bg-indigo-600 h-6 rounded-full flex items-center justify-end pr-2"
                          style={{ width: `${(data.earnings / 10000) * 100}%` }}
                        >
                          <span className="text-white text-xs font-medium">
                            ${data.earnings.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Week</span>
                  <span className="font-semibold text-gray-900">${earningsData.weeklyEarnings}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Today</span>
                  <span className="font-semibold text-gray-900">${earningsData.dailyEarnings}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pending</span>
                  <span className="font-semibold text-yellow-600">${earningsData.pendingPayouts}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Views</span>
                  <span className="font-semibold text-gray-900">{earningsData.totalViews.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Payout Schedule</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-green-800">Next Payout</p>
                    <p className="text-sm text-green-600">January 31, 2024</p>
                  </div>
                  <span className="text-green-800 font-semibold">$6,110</span>
                </div>
                <p className="text-sm text-gray-500">
                  Payouts are processed monthly on the last day of each month.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaction
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{transaction.type}</div>
                        <div className="text-sm text-gray-500">{transaction.product}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {transaction.customer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(transaction.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${transaction.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        transaction.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}