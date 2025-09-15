import React from 'react'
import { Star, Download, DollarSign } from 'lucide-react'
import { useApp } from '../App'

const ProductCard = ({ product, variant = 'default' }) => {
  const { users } = useApp()
  const creator = users.find(u => u.userId === product.creatorId)

  const isCompact = variant === 'compact'

  return (
    <div className={`bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-all duration-250 animate-fade-in ${
      isCompact ? 'p-4' : ''
    }`}>
      {!isCompact && (
        <div className="aspect-video bg-gray-100 overflow-hidden">
          <img
            src={product.thumbnailUrl}
            alt={product.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-250"
          />
        </div>
      )}
      
      <div className={isCompact ? '' : 'p-6'}>
        <div className="flex items-start justify-between mb-3">
          <h3 className={`font-semibold text-gray-900 line-clamp-2 ${
            isCompact ? 'text-sm' : 'text-lg'
          }`}>
            {product.title}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-500 ml-2">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm text-gray-600">{product.rating}</span>
          </div>
        </div>
        
        <p className={`text-gray-600 mb-4 line-clamp-2 ${
          isCompact ? 'text-xs' : 'text-sm'
        }`}>
          {product.description}
        </p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {product.tags.slice(0, isCompact ? 2 : 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-primary text-gray-700 text-xs rounded-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <img
              src={creator?.avatar}
              alt={creator?.username}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm text-gray-600">{creator?.username}</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-500">
            <Download className="w-4 h-4" />
            <span className="text-sm">{product.downloads}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4 text-accent" />
            <span className="font-semibold text-gray-900">
              ${product.price}
              {product.pricingModel === 'subscription' && (
                <span className="text-sm text-gray-500">/mo</span>
              )}
            </span>
          </div>
          <button className="bg-accent text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-600 transition-colors">
            {product.pricingModel === 'subscription' ? 'Subscribe' : 'Purchase'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard