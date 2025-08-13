'use client'

import { useUser } from '@clerk/nextjs';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { 
  ShoppingBagIcon,
  UsersIcon,
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  CreditCardIcon,
  MegaphoneIcon,
  ChartBarIcon,
  BanknotesIcon,
  EyeIcon,
  ArrowTrendingUpIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function Dashboard() {
  const { user, isLoaded } = useUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please sign in to continue</h1>
          <p className="text-gray-600">You need to be signed in to access the dashboard.</p>
        </div>
      </div>
    );
  }

  const navigationItems = [
    { name: 'Products', href: '/products', icon: ShoppingBagIcon, description: 'Create & manage products' },
    { name: 'Community', href: '/community', icon: UsersIcon, description: 'Build your community' },
    { name: 'Feed', href: '/feed', icon: ChatBubbleLeftRightIcon, description: 'Social engagement' },
    { name: 'Find Customers', href: '/leads', icon: MagnifyingGlassIcon, description: 'Lead generation' },
    { name: 'Payments', href: '/payments', icon: CreditCardIcon, description: 'Revenue & payouts' },
    { name: 'Marketing', href: '/marketing', icon: MegaphoneIcon, description: 'Ads & campaigns' },
    { name: 'Earnings', href: '/earn', icon: BanknotesIcon, description: 'View detailed earnings analytics and request payouts' },
  ];

  // Mock analytics data
  const analytics = {
    totalSubscribers: 1247,
    newSubscribersToday: 23,
    totalEarnings: 15420.50,
    earningsToday: 342.75,
    conversionRate: 3.2,
    activeProducts: 8
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between p-4 bg-white shadow-sm">
          <Link href="/" className="text-xl font-bold text-gray-900">
            Digital Heroes
          </Link>
          <div className="flex items-center space-x-4">
            <UserButton afterSignOutUrl="/" />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center px-3 py-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.description}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center justify-between p-6 bg-white shadow-sm">
        <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-indigo-600 transition-colors">
          Digital Heroes
        </Link>
        <div className="flex items-center space-x-6">
          {navigationItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              {item.name}
            </Link>
          ))}
          <UserButton afterSignOutUrl="/" />
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.firstName || 'Digital Hero'}!
          </h1>
          <p className="text-gray-600">Here's your business overview and quick access to all features.</p>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UsersIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Subscribers</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {analytics.totalSubscribers.toLocaleString()}
                </p>
                <p className="text-sm text-green-600">+{analytics.newSubscribersToday} today</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BanknotesIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                <p className="text-2xl font-semibold text-gray-900">
                  ${analytics.totalEarnings.toLocaleString()}
                </p>
                <p className="text-sm text-green-600">+${analytics.earningsToday} today</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ArrowTrendingUpIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Conversion Rate</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {analytics.conversionRate}%
                </p>
                <p className="text-sm text-gray-500">Last 30 days</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ShoppingBagIcon className="h-8 w-8 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Active Products</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {analytics.activeProducts}
                </p>
                <p className="text-sm text-gray-500">Products live</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-indigo-300 transition-all duration-200 group"
              >
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0">
                    <Icon className="h-8 w-8 text-indigo-600 group-hover:text-indigo-700" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-700">
                      {item.name}
                    </h3>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">{item.description}</p>
                <div className="mt-4 flex items-center text-indigo-600 group-hover:text-indigo-700">
                  <span className="text-sm font-medium">Get started</span>
                  <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Earnings Chart Placeholder */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Earnings Overview</h3>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-md">7D</button>
              <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 rounded-md">30D</button>
              <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 rounded-md">90D</button>
            </div>
          </div>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Earnings chart will be displayed here</p>
              <p className="text-sm text-gray-400 mt-2">Connect your analytics to see detailed insights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}