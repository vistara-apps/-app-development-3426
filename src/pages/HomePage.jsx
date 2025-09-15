import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Users, DollarSign, TrendingUp, Star } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useApp } from '../App'

const HomePage = () => {
  const { products } = useApp()
  const featuredProducts = products.slice(0, 3)

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent/10 via-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-surface px-4 py-2 rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-gray-900">Empowering Creators Worldwide</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Co-create, Monetize,
              <br />
              <span className="text-accent">and Discover</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The ultimate platform for independent creators to collaboratively build, 
              license, and sell digital products with AI assistance, smart revenue splits, 
              and marketplace discovery.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/create-product"
                className="bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center space-x-2 shadow-lg"
              >
                <span>Start Creating</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/marketplace"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Explore Marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful tools and features designed to help creators thrive in the digital economy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Sparkles,
              title: 'AI-Assisted Creation',
              description: 'Automate product listings with AI-generated descriptions, tags, and pricing suggestions.',
              color: 'bg-yellow-100 text-yellow-600'
            },
            {
              icon: Users,
              title: 'Seamless Collaboration',
              description: 'Team up with other creators and automatically split revenue based on contributions.',
              color: 'bg-blue-100 text-blue-600'
            },
            {
              icon: DollarSign,
              title: 'Flexible Monetization',
              description: 'Multiple pricing models including subscriptions, one-time purchases, and usage-based licensing.',
              color: 'bg-green-100 text-green-600'
            },
            {
              icon: TrendingUp,
              title: 'Marketplace Discovery',
              description: 'Built-in storefronts and discovery feeds to reach new customers and collaborators.',
              color: 'bg-purple-100 text-purple-600'
            }
          ].map((feature, index) => (
            <div key={index} className="bg-surface p-6 rounded-lg shadow-card hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
              <p className="text-gray-600">Discover trending digital products from our creator community</p>
            </div>
            <Link
              to="/marketplace"
              className="text-accent hover:text-green-600 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.productId} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-surface rounded-2xl p-8 md:p-12 shadow-card">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Growing Community</h2>
            <p className="text-gray-600">Creators around the world are already building their success</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '10K+', label: 'Active Creators', icon: Users },
              { number: '$2.5M+', label: 'Creator Earnings', icon: DollarSign },
              { number: '50K+', label: 'Products Sold', icon: TrendingUp },
              { number: '4.9', label: 'Average Rating', icon: Star }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-accent" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Creator Journey?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of creators who are already building successful digital businesses
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/create-product"
              className="bg-white text-accent px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Create Your First Product
            </Link>
            <Link
              to="/collaborate"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Find Collaborators
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage