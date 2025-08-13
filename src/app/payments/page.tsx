'use client'

import { useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { 
  CreditCardIcon, 
  BanknotesIcon, 
  ArrowTrendingUpIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  PlusIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const mockTransactions = [
  {
    id: 'txn_1',
    type: 'SALE',
    amount: 299.00,
    currency: 'USD',
    status: 'COMPLETED',
    customerEmail: 'john.doe@example.com',
    productName: 'Digital Marketing Masterclass',
    date: '2024-01-15T10:30:00Z',
    stripeChargeId: 'ch_1234567890',
    fee: 8.97
  },
  {
    id: 'txn_2',
    type: 'SALE',
    amount: 99.00,
    currency: 'USD',
    status: 'COMPLETED',
    customerEmail: 'sarah.wilson@example.com',
    productName: 'Business Automation Course',
    date: '2024-01-14T16:45:00Z',
    stripeChargeId: 'ch_0987654321',
    fee: 2.97
  },
  {
    id: 'txn_3',
    type: 'REFUND',
    amount: -49.00,
    currency: 'USD',
    status: 'COMPLETED',
    customerEmail: 'mike.chen@example.com',
    productName: 'Startup Challenge',
    date: '2024-01-13T09:20:00Z',
    stripeChargeId: 'ch_1122334455',
    fee: 0
  },
  {
    id: 'txn_4',
    type: 'PAYOUT',
    amount: 850.00,
    currency: 'USD',
    status: 'PENDING',
    customerEmail: null,
    productName: 'Weekly Payout',
    date: '2024-01-12T14:15:00Z',
    stripeChargeId: 'po_9988776655',
    fee: 0
  }
]

const mockPayoutSchedule = {
  frequency: 'WEEKLY',
  nextPayout: '2024-01-19T00:00:00Z',
  minimumAmount: 25.00,
  currency: 'USD'
}

const statusColors = {
  COMPLETED: 'bg-green-100 text-green-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  FAILED: 'bg-red-100 text-red-800',
  PROCESSING: 'bg-blue-100 text-blue-800'
}

const statusIcons = {
  COMPLETED: CheckCircleIcon,
  PENDING: ClockIcon,
  FAILED: XCircleIcon,
  PROCESSING: ClockIcon
}

function formatCurrency(amount: number, currency: string = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount)
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString()
}

export default function PaymentsPage() {
  const { user } = useUser()
  const [transactions, setTransactions] = useState(mockTransactions)
  const [selectedPeriod, setSelectedPeriod] = useState('30')
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false)

  // Calculate metrics
  const totalRevenue = transactions
    .filter(t => t.type === 'SALE' && t.status === 'COMPLETED')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const totalFees = transactions
    .filter(t => t.type === 'SALE' && t.status === 'COMPLETED')
    .reduce((sum, t) => sum + t.fee, 0)
  
  const netRevenue = totalRevenue - totalFees
  
  const pendingPayouts = transactions
    .filter(t => t.type === 'PAYOUT' && t.status === 'PENDING')
    .reduce((sum, t) => sum + t.amount, 0)

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please sign in to continue</h1>
          <p className="text-gray-600">You need to be signed in to access payment management.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Payments & Payouts</h1>
              <p className="text-gray-600 mt-1">Manage your global payments and track earnings</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setIsPayoutModalOpen(true)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <BanknotesIcon className="-ml-1 mr-2 h-5 w-5" />
                Request Payout
              </button>
              <Link
                href="/payments/setup"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                Setup Payments
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Revenue Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ArrowTrendingUpIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatCurrency(totalRevenue)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BanknotesIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Net Revenue</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatCurrency(netRevenue)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CreditCardIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Processing Fees</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatCurrency(totalFees)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ClockIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Pending Payouts</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatCurrency(pendingPayouts)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payout Schedule */}
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg p-6 text-white mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">Next Payout</h3>
              <p className="opacity-90">
                Your next {mockPayoutSchedule.frequency.toLowerCase()} payout of {formatCurrency(netRevenue)} 
                is scheduled for {formatDate(mockPayoutSchedule.nextPayout)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{formatCurrency(netRevenue)}</p>
              <p className="opacity-90">Available for payout</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time Period
                </label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="7">Last 7 days</option>
                  <option value="30">Last 30 days</option>
                  <option value="90">Last 3 months</option>
                  <option value="365">Last year</option>
                </select>
              </div>
            </div>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              <ArrowDownTrayIcon className="-ml-1 mr-2 h-5 w-5" />
              Export
            </button>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Transactions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Transaction
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer/Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {transactions.map((transaction) => {
                  const StatusIcon = statusIcons[transaction.status as keyof typeof statusIcons]
                  return (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            {transaction.type === 'SALE' && (
                              <CreditCardIcon className="h-5 w-5 text-green-500" />
                            )}
                            {transaction.type === 'REFUND' && (
                              <XCircleIcon className="h-5 w-5 text-red-500" />
                            )}
                            {transaction.type === 'PAYOUT' && (
                              <BanknotesIcon className="h-5 w-5 text-blue-500" />
                            )}
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {transaction.type}
                            </div>
                            <div className="text-sm text-gray-500">
                              {transaction.stripeChargeId}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">
                            {transaction.productName}
                          </div>
                          {transaction.customerEmail && (
                            <div className="text-sm text-gray-500">
                              {transaction.customerEmail}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-medium ${
                          transaction.amount >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {formatCurrency(transaction.amount, transaction.currency)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {transaction.fee > 0 ? formatCurrency(transaction.fee) : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <StatusIcon className="h-4 w-4 mr-2" />
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            statusColors[transaction.status as keyof typeof statusColors]
                          }`}>
                            {transaction.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(transaction.date)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-indigo-600 hover:text-indigo-900">
                          <EyeIcon className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-gray-900">Payment Methods</h3>
            <Link
              href="/payments/methods"
              className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
            >
              Manage Methods
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CreditCardIcon className="h-8 w-8 text-blue-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Stripe Connect</p>
                    <p className="text-sm text-gray-500">Global payments</p>
                  </div>
                </div>
                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                  Active
                </span>
              </div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <BanknotesIcon className="h-8 w-8 text-green-600" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Bank Account</p>
                    <p className="text-sm text-gray-500">****1234</p>
                  </div>
                </div>
                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                  Verified
                </span>
              </div>
            </div>
            <div className="border border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center">
              <button className="text-gray-400 hover:text-gray-600">
                <PlusIcon className="h-8 w-8" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payout Request Modal */}
      {isPayoutModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Request Payout</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Available Balance
                  </label>
                  <div className="text-2xl font-bold text-green-600">
                    {formatCurrency(netRevenue)}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payout Amount
                  </label>
                  <input
                    type="number"
                    max={netRevenue}
                    placeholder="Enter amount"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payout Method
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Bank Account (****1234)</option>
                    <option>PayPal</option>
                    <option>Stripe Express</option>
                  </select>
                </div>
                <div className="bg-blue-50 p-3 rounded-md">
                  <p className="text-sm text-blue-800">
                    Payouts typically arrive within 1-3 business days. 
                    A small processing fee may apply.
                  </p>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setIsPayoutModalOpen(false)}
                  className="px-4 py-2 text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setIsPayoutModalOpen(false)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  Request Payout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}