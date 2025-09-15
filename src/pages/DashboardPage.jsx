import React from 'react'
import { 
  TrendingUp, 
  DollarSign, 
  Download, 
  Users, 
  Package, 
  Plus,
  Eye,
  Star
} from 'lucide-react'
import { useApp } from '../App'
import ProductCard from '../components/ProductCard'
import CreatorProfile from '../components/CreatorProfile'

const DashboardPage = () => {
  const { currentUser, products } = useApp()
  const userProducts = products.filter(p => p.creatorId === currentUser.userId)

  const stats = [
    {
      name: 'Total Revenue',
      value: '$2,847',
      change: '+12%',
      changeType: 'positive',
      icon: DollarSign
    },
    {
      name: 'Total Downloads',
      value: '1,234',
      change: '+8%',
      changeType: 'positive',
      icon: Download
    },
    {
      name: 'Products',
      value: userProducts.length.toString(),
      change: '+2',
      changeType: 'positive',
      icon: Package
    },
    {
      name: 'Collaborations',
      value: '5',
      change: '+1',
      changeType: 'positive',
      icon: Users
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'sale',
      description: 'Modern UI Component Library purchased',
      amount: '$49',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'collaboration',
      description: 'New collaboration request from sarahdeveloper',
      time: '5 hours ago'
    },
    {
      id: 3,
      type: 'review',
      description: 'New 5-star review on Modern UI Component Library',
      time: '1 day ago'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, {currentUser.username}!</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-accent text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>New Product</span>
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            View Analytics
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-surface p-6 rounded-lg shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-2">from last month</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Your Products */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Your Products</h2>
              <button className="text-accent hover:text-green-600 font-medium text-sm">
                Manage All
              </button>
            </div>
            
            {userProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {userProducts.map(product => (
                  <div key={product.productId} className="relative">
                    <ProductCard product={product} variant="compact" />
                    <div className="absolute top-2 right-2 flex space-x-1">
                      <button className="p-1 bg-white/80 rounded text-gray-600 hover:text-gray-900">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-surface p-8 rounded-lg shadow-card text-center">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products yet</h3>
                <p className="text-gray-600 mb-4">Start creating your first digital product</p>
                <button className="bg-accent text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
                  Create Product
                </button>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
            <div className="bg-surface rounded-lg shadow-card divide-y divide-gray-200">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                    {activity.amount && (
                      <span className="text-sm font-semibold text-accent">{activity.amount}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Card */}
          <CreatorProfile user={currentUser} variant="detailed" />

          {/* Quick Actions */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3">
                <Plus className="w-5 h-5 text-accent" />
                <span className="font-medium text-gray-900">Create New Product</span>
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-900">Start Collaboration</span>
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-3">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-gray-900">View Analytics</span>
              </button>
            </div>
          </div>

          {/* Performance Summary */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">This Month</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Revenue</span>
                <span className="font-semibold text-gray-900">$847</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Downloads</span>
                <span className="font-semibold text-gray-900">234</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Avg. Rating</span>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-semibold text-gray-900">4.8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage