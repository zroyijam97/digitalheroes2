'use client'

import { useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { 
  HeartIcon, 
  ChatBubbleOvalLeftIcon, 
  ShareIcon, 
  EllipsisHorizontalIcon,
  PhotoIcon,
  VideoCameraIcon,
  PlusIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'

const mockPosts = [
  {
    id: '1',
    author: {
      id: 'user1',
      name: 'Sarah Johnson',
      username: 'sarahj',
      avatar: null as string | null,
      verified: true
    },
    content: 'Just launched my new online course on digital marketing! 🚀 It\'s been 6 months in the making and I\'m so excited to share everything I\'ve learned about growing an online business from $0 to $100k.',
    images: [],
    createdAt: '2024-01-15T10:30:00Z',
    likes: 42,
    comments: 8,
    isLiked: false,
    community: {
      name: 'Digital Entrepreneurs',
      id: 'comm1'
    }
  },
  {
    id: '2',
    author: {
      id: 'user2',
      name: 'Mike Chen',
      username: 'mikechen',
      avatar: null as string | null,
      verified: false
    },
    content: 'Pro tip for course creators: Always validate your course idea before spending months creating content. I use a simple landing page with email signup to gauge interest. If I can\'t get at least 100 signups, I pivot.',
    images: [],
    createdAt: '2024-01-15T08:15:00Z',
    likes: 28,
    comments: 12,
    isLiked: true,
    community: {
      name: 'Course Creators Hub',
      id: 'comm2'
    }
  },
  {
    id: '3',
    author: {
      id: 'user3',
      name: 'Emma Rodriguez',
      username: 'emmarodriguez',
      avatar: null as string | null,
      verified: true
    },
    content: 'Celebrating a milestone! 🎉 My membership community just hit 1,000 members. Here\'s what I learned about building an engaged community:\n\n1. Consistency is key\n2. Provide real value daily\n3. Engage with every member\n4. Create exclusive content\n5. Foster member-to-member connections',
    images: [],
    createdAt: '2024-01-14T16:45:00Z',
    likes: 156,
    comments: 23,
    isLiked: true,
    community: null
  }
]

function formatTimeAgo(dateString: string) {
  const date = new Date(dateString)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
  
  if (diffInHours < 1) return 'Just now'
  if (diffInHours < 24) return `${diffInHours}h ago`
  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 7) return `${diffInDays}d ago`
  return date.toLocaleDateString()
}

export default function FeedPage() {
  const { user } = useUser()
  const [posts, setPosts] = useState(mockPosts)
  const [newPost, setNewPost] = useState('')
  const [isPosting, setIsPosting] = useState(false)

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        }
      }
      return post
    }))
  }

  const handlePost = async () => {
    if (!newPost.trim() || !user) return
    
    setIsPosting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const post = {
      id: Date.now().toString(),
      author: {
        id: user.id,
        name: user.fullName || 'Anonymous',
        username: user.username || 'user',
        avatar: user.imageUrl || null,
        verified: false
      },
      content: newPost,
      images: [],
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      isLiked: false,
      community: null
    }
    
    setPosts([post, ...posts])
    setNewPost('')
    setIsPosting(false)
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please sign in to continue</h1>
          <p className="text-gray-600">You need to be signed in to view your feed.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <h1 className="text-3xl font-bold text-gray-900">Your Feed</h1>
            <p className="text-gray-600 mt-1">Stay connected with your network</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Create Post */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex space-x-4">
            <div className="flex-shrink-0">
              {user.imageUrl ? (
                <Image
                  src={user.imageUrl}
                  alt={user.fullName || 'User'}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              ) : (
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 font-medium">
                    {(user.fullName || 'U').charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={3}
              />
              <div className="flex justify-between items-center mt-3">
                <div className="flex space-x-3">
                  <button className="flex items-center text-gray-500 hover:text-indigo-600">
                    <PhotoIcon className="h-5 w-5 mr-1" />
                    Photo
                  </button>
                  <button className="flex items-center text-gray-500 hover:text-indigo-600">
                    <VideoCameraIcon className="h-5 w-5 mr-1" />
                    Video
                  </button>
                </div>
                <button
                  onClick={handlePost}
                  disabled={!newPost.trim() || isPosting}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPosting ? 'Posting...' : 'Post'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      {post.author.avatar ? (
                        <Image
                          src={post.author.avatar}
                          alt={post.author.name}
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-gray-600 font-medium">
                            {post.author.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center space-x-1">
                        <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                        {post.author.verified && (
                          <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>@{post.author.username}</span>
                        <span>•</span>
                        <span>{formatTimeAgo(post.createdAt)}</span>
                        {post.community && (
                          <>
                            <span>•</span>
                            <span className="text-indigo-600">in {post.community.name}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <EllipsisHorizontalIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Post Content */}
              <div className="px-6 pb-4">
                <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>
              </div>

              {/* Post Images */}
              {post.images.length > 0 && (
                <div className="px-6 pb-4">
                  <div className="grid grid-cols-2 gap-2">
                    {post.images.map((image, index) => (
                      <Image
                        key={index}
                        src={image}
                        alt="Post image"
                        width={300}
                        height={200}
                        className="rounded-lg object-cover"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Post Actions */}
              <div className="px-6 py-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-2 ${
                        post.isLiked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
                      }`}
                    >
                      {post.isLiked ? (
                        <HeartSolidIcon className="h-5 w-5" />
                      ) : (
                        <HeartIcon className="h-5 w-5" />
                      )}
                      <span className="text-sm font-medium">{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-indigo-600">
                      <ChatBubbleOvalLeftIcon className="h-5 w-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-green-600">
                      <ShareIcon className="h-5 w-5" />
                      <span className="text-sm font-medium">Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            Load More Posts
          </button>
        </div>
      </div>
    </div>
  )
}