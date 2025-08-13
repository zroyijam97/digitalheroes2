'use client'

import { useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { PlusIcon, ShoppingBagIcon, AcademicCapIcon, TrophyIcon, CalendarIcon, UserIcon, UsersIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

const productTypes = [
  {
    id: 'DIGITAL_PRODUCT',
    name: 'Digital Product',
    description: 'Sell digital downloads, templates, guides, and more',
    icon: ShoppingBagIcon,
    color: 'bg-blue-500',
    examples: ['E-books', 'Templates', 'Software', 'Digital Art']
  },
  {
    id: 'ONLINE_COURSE',
    name: 'Online Course',
    description: 'Create comprehensive learning experiences',
    icon: AcademicCapIcon,
    color: 'bg-green-500',
    examples: ['Video Courses', 'Tutorials', 'Masterclasses', 'Workshops']
  },
  {
    id: 'CHALLENGE',
    name: 'Challenge',
    description: 'Engage your audience with time-bound challenges',
    icon: TrophyIcon,
    color: 'bg-yellow-500',
    examples: ['30-Day Challenge', 'Fitness Challenge', 'Skill Building', 'Habits']
  },
  {
    id: 'EVENT',
    name: 'Event',
    description: 'Host live or virtual events and workshops',
    icon: CalendarIcon,
    color: 'bg-purple-500',
    examples: ['Webinars', 'Conferences', 'Meetups', 'Live Sessions']
  },
  {
    id: 'PERSONAL_COACHING',
    name: '1:1 Personal Coaching',
    description: 'Offer personalized one-on-one coaching sessions',
    icon: UserIcon,
    color: 'bg-red-500',
    examples: ['Life Coaching', 'Business Mentoring', 'Skill Training', 'Consultation']
  },
  {
    id: 'MEMBERSHIP',
    name: 'Membership',
    description: 'Create recurring revenue with membership programs',
    icon: UsersIcon,
    color: 'bg-indigo-500',
    examples: ['Community Access', 'Premium Content', 'Monthly Resources', 'VIP Support']
  }
]

export default function ProductsPage() {
  const { user } = useUser()
  const [selectedType, setSelectedType] = useState<string | null>(null)

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please sign in to continue</h1>
          <p className="text-gray-600">You need to be signed in to create products.</p>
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
              <h1 className="text-3xl font-bold text-gray-900">Product Heroes</h1>
              <p className="text-gray-600 mt-1">Create and manage your digital products</p>
            </div>
            <Link
              href="/products/create"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Create Product
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Product Types Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Product Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productTypes.map((type) => {
              const IconComponent = type.icon
              return (
                <Link
                  key={type.id}
                  href={`/products/create?type=${type.id}`}
                  className="group relative bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
                >
                  <div className="flex items-center mb-4">
                    <div className={`${type.color} p-3 rounded-lg`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="ml-4 text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
                      {type.name}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4">{type.description}</p>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-700">Examples:</p>
                    <div className="flex flex-wrap gap-1">
                      {type.examples.map((example, index) => (
                        <span
                          key={index}
                          className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlusIcon className="h-5 w-5 text-indigo-600" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Product Stats</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">0</div>
              <div className="text-sm text-gray-600">Total Products</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">$0</div>
              <div className="text-sm text-gray-600">Total Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">0</div>
              <div className="text-sm text-gray-600">Active Products</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">0</div>
              <div className="text-sm text-gray-600">Total Sales</div>
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg p-6 text-white">
          <h3 className="text-xl font-semibold mb-2">Ready to Start Your Digital Business?</h3>
          <p className="mb-4 opacity-90">
            Create your first product and start earning money online. Our platform handles payments, 
            delivery, and customer management so you can focus on creating amazing content.
          </p>
          <Link
            href="/products/create"
            className="inline-flex items-center px-6 py-3 bg-white text-indigo-600 font-medium rounded-md hover:bg-gray-50 transition-colors"
          >
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
            Create Your First Product
          </Link>
        </div>
      </div>
    </div>
  )
}