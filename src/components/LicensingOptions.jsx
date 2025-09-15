import React from 'react'
import { Check, Calendar, Infinity } from 'lucide-react'

const LicensingOptions = ({ 
  selectedModel, 
  onModelChange, 
  price, 
  onPriceChange,
  variant = 'one-time' 
}) => {
  const licenseTypes = [
    {
      id: 'one-time',
      name: 'One-time Purchase',
      description: 'Single payment for lifetime access',
      icon: Check,
      recommended: variant === 'one-time'
    },
    {
      id: 'subscription',
      name: 'Subscription',
      description: 'Recurring monthly or yearly payments',
      icon: Calendar,
      recommended: variant === 'subscription'
    },
    {
      id: 'usage-based',
      name: 'Usage-based',
      description: 'Pay per use or download',
      icon: Infinity,
      recommended: false
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Licensing Model</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {licenseTypes.map((type) => {
            const Icon = type.icon
            const isSelected = selectedModel === type.id
            
            return (
              <div
                key={type.id}
                onClick={() => onModelChange(type.id)}
                className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-accent bg-accent/5' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {type.recommended && (
                  <span className="absolute -top-2 left-4 bg-accent text-white text-xs px-2 py-1 rounded">
                    Recommended
                  </span>
                )}
                
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`p-2 rounded-lg ${
                    isSelected ? 'bg-accent text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className={`font-medium ${
                    isSelected ? 'text-accent' : 'text-gray-900'
                  }`}>
                    {type.name}
                  </h4>
                </div>
                
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Pricing</h3>
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price ({selectedModel === 'subscription' ? 'per month' : 'one-time'})
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={price}
                onChange={(e) => onPriceChange(parseFloat(e.target.value) || 0)}
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
          </div>
          
          {selectedModel === 'subscription' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Billing Period
              </label>
              <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent">
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          )}
        </div>
        
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Platform Fees</h4>
          <div className="text-sm text-blue-800 space-y-1">
            <p>• Platform fee: 5% of sale price</p>
            <p>• Payment processing: 2.9% + $0.30</p>
            <p className="font-medium">Your earnings: ${((price || 0) * 0.921).toFixed(2)} per sale</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LicensingOptions