'use client'

import { useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { PlusIcon, UsersIcon, ChatBubbleLeftRightIcon, GlobeAltIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

const mockCommunities = [
  {
    id: '1',
    name: 'Digital Entrepreneurs',
    description: 'A community for digital entrepreneurs to share insights and grow together.',
    memberCount: 1247,
    isPrivate: false,
    avatar: null,
    banner: null,
    isOwner: true,
    isMember: true
  },
  {
    id: '2',
    name: 'Course Creators Hub',
    description: 'Connect with fellow course creators and learn best practices.',
    memberCount: 892,
    isPrivate: true,
    avatar: null,
    banner: null,
    isOwner: false,
    isMember: true
  },
  {
    id: '3',
    name: 'Marketing Masters',
    description: 'Advanced marketing strategies and tactics for online businesses.',
    memberCount: 2156,
    isPrivate: false,
    avatar: null,
    banner: null,
    isOwner: false,
    isMember: false
  }
]

export default function CommunityPage() {
  const { user } = useUser()
  const [activeTab, setActiveTab] = useState<'my-communities' | 'discover'>('my-communities')

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please sign in to continue</h1>
          <p className="text-gray-600">You need to be signed in to access communities.</p>
        </div>
      </div>
    )
  }

  const myCommunities = mockCommunities.filter(c => c.isMember)
  const discoverCommunities = mockCommunities.filter(c => !c.isMember)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Communities</h1>
              <p className="text-gray-600 mt-1">Connect with like-minded entrepreneurs and creators</p>
            </div>
            <Link
              href="/community/create"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Create Community
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('my-communities')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'my-communities'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Communities ({myCommunities.length})
              </button>
              <button
                onClick={() => setActiveTab('discover')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'discover'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Discover ({discoverCommunities.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Community Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(activeTab === 'my-communities' ? myCommunities : discoverCommunities).map((community) => (
            <div
              key={community.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200"
            >
              {/* Banner */}
              <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center -mt-8 border-4 border-white">
                      <UsersIcon className="h-6 w-6 text-gray-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-lg font-semibold text-gray-900">{community.name}</h3>
                      <div className="flex items-center text-sm text-gray-500">
                        {community.isPrivate ? (
                          <LockClosedIcon className="h-4 w-4 mr-1" />
                        ) : (
                          <GlobeAltIcon className="h-4 w-4 mr-1" />
                        )}
                        {community.isPrivate ? 'Private' : 'Public'}
                      </div>
                    </div>
                  </div>
                  {community.isOwner && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      Owner
                    </span>
                  )}
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {community.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <UsersIcon className="h-4 w-4 mr-1" />
                    {community.memberCount.toLocaleString()} members
                  </div>
                  
                  {community.isMember ? (
                    <Link
                      href={`/community/${community.id}`}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <ChatBubbleLeftRightIcon className="h-4 w-4 mr-1" />
                      View
                    </Link>
                  ) : (
                    <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                      Join
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {((activeTab === 'my-communities' && myCommunities.length === 0) ||
          (activeTab === 'discover' && discoverCommunities.length === 0)) && (
          <div className="text-center py-12">
            <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              {activeTab === 'my-communities' ? 'No communities yet' : 'No communities to discover'}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {activeTab === 'my-communities'
                ? 'Create your first community or join existing ones.'
                : 'Check back later for new communities to join.'}
            </p>
            {activeTab === 'my-communities' && (
              <div className="mt-6">
                <Link
                  href="/community/create"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                  Create Community
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Community Stats */}
        <div className="mt-12 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Community Stats</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">{myCommunities.length}</div>
              <div className="text-sm text-gray-600">Communities Joined</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {myCommunities.filter(c => c.isOwner).length}
              </div>
              <div className="text-sm text-gray-600">Communities Owned</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {myCommunities.reduce((sum, c) => sum + c.memberCount, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Reach</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">0</div>
              <div className="text-sm text-gray-600">Posts This Week</div>
            </div>
          </div>
        </div>

        {/* Getting Started */}
        <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg p-6 text-white">
          <h3 className="text-xl font-semibold mb-2">Build Your Community</h3>
          <p className="mb-4 opacity-90">
            Communities are the heart of successful online businesses. Create a space where your 
            audience can connect, learn, and grow together while building lasting relationships.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/community/create"
              className="inline-flex items-center px-6 py-3 bg-white text-green-600 font-medium rounded-md hover:bg-gray-50 transition-colors"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Create Community
            </Link>
            <button className="inline-flex items-center px-6 py-3 border border-white text-white font-medium rounded-md hover:bg-white hover:text-green-600 transition-colors">
              Learn Best Practices
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}