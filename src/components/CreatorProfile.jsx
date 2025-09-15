import React from 'react'
import { Calendar, Star, Package } from 'lucide-react'

const CreatorProfile = ({ user, variant = 'minimal' }) => {
  const isDetailed = variant === 'detailed'

  return (
    <div className={`bg-surface rounded-lg p-6 shadow-card ${
      isDetailed ? 'space-y-6' : 'space-y-4'
    }`}>
      <div className="flex items-center space-x-4">
        <img
          src={user.avatar}
          alt={user.username}
          className={`rounded-full ${isDetailed ? 'w-16 h-16' : 'w-12 h-12'}`}
        />
        <div className="flex-1">
          <h3 className={`font-semibold text-gray-900 ${
            isDetailed ? 'text-xl' : 'text-lg'
          }`}>
            {user.username}
          </h3>
          <p className="text-gray-600 text-sm">{user.bio}</p>
          {isDetailed && (
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
              <span className={`px-2 py-1 rounded-sm text-xs ${
                user.subscriptionTier === 'Pro' ? 'bg-blue-100 text-blue-700' :
                user.subscriptionTier === 'Team' ? 'bg-purple-100 text-purple-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {user.subscriptionTier}
              </span>
            </div>
          )}
        </div>
      </div>

      {isDetailed && (
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-full mx-auto mb-2">
              <Package className="w-4 h-4 text-accent" />
            </div>
            <p className="text-2xl font-semibold text-gray-900">12</p>
            <p className="text-sm text-gray-600">Products</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-yellow-100 rounded-full mx-auto mb-2">
              <Star className="w-4 h-4 text-yellow-600" />
            </div>
            <p className="text-2xl font-semibold text-gray-900">4.8</p>
            <p className="text-sm text-gray-600">Rating</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full mx-auto mb-2">
              <span className="text-blue-600 font-semibold text-sm">$</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">2.4K</p>
            <p className="text-sm text-gray-600">Revenue</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default CreatorProfile