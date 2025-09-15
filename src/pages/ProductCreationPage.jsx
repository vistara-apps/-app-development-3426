import React, { useState } from 'react'
import { 
  ArrowLeft, 
  Upload, 
  Image, 
  FileText, 
  DollarSign, 
  Settings,
  Eye,
  Save,
  Sparkles
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../App'
import LicensingOptions from '../components/LicensingOptions'
import AIProductizer from '../components/AIProductizer'

const ProductCreationPage = () => {
  const { currentUser, setProducts } = useApp()
  const [activeStep, setActiveStep] = useState(1)
  const [productData, setProductData] = useState({
    title: '',
    description: '',
    tags: [],
    pricingModel: 'one-time',
    price: 0,
    thumbnailUrl: '/api/placeholder/300/200',
    category: '',
    files: []
  })
  
  const [tagInput, setTagInput] = useState('')

  const steps = [
    { id: 1, name: 'Basic Info', icon: FileText },
    { id: 2, name: 'AI Enhancement', icon: Sparkles },
    { id: 3, name: 'Media & Files', icon: Upload },
    { id: 4, name: 'Pricing', icon: DollarSign },
    { id: 5, name: 'Review', icon: Eye }
  ]

  const addTag = (tag) => {
    if (tag && !productData.tags.includes(tag)) {
      setProductData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }))
    }
    setTagInput('')
  }

  const removeTag = (tagToRemove) => {
    setProductData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleAIGeneration = (generatedContent) => {
    if (generatedContent.title) {
      setProductData(prev => ({
        ...prev,
        title: generatedContent.title,
        description: generatedContent.description,
        tags: [...new Set([...prev.tags, ...generatedContent.tags])],
        price: generatedContent.suggestedPrice || prev.price
      }))
    }
  }

  const handleSubmit = () => {
    const newProduct = {
      productId: (Date.now()).toString(),
      creatorId: currentUser.userId,
      ...productData,
      status: 'published',
      createdAt: new Date().toISOString(),
      downloads: 0,
      rating: 0
    }
    
    setProducts(prev => [...prev, newProduct])
    // In a real app, you would navigate to the product page or dashboard
  }

  const isStepComplete = (step) => {
    switch (step) {
      case 1:
        return productData.title && productData.description
      case 2:
        return true // AI step is optional
      case 3:
        return true // Files are optional for demo
      case 4:
        return productData.price >= 0
      case 5:
        return true
      default:
        return false
    }
  }

  const canProceed = () => {
    return isStepComplete(activeStep)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <Link
          to="/dashboard"
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Product</h1>
          <p className="text-gray-600 mt-1">Launch your digital product to the marketplace</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = activeStep === step.id
            const isCompleted = isStepComplete(step.id)
            const isAccessible = index === 0 || isStepComplete(steps[index - 1].id)
            
            return (
              <div key={step.id} className="flex items-center">
                <button
                  onClick={() => isAccessible && setActiveStep(step.id)}
                  disabled={!isAccessible}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-accent text-white' 
                      : isCompleted 
                        ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                        : isAccessible 
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                          : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium hidden sm:inline">{step.name}</span>
                </button>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 mx-2 ${
                    isCompleted ? 'bg-green-300' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
        {/* Step 1: Basic Info */}
        {activeStep === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Basic Information</h2>
              <p className="text-gray-600 mb-6">Start with the basics of your product</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Title *
              </label>
              <input
                type="text"
                value={productData.title}
                onChange={(e) => setProductData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="Enter a compelling product title..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={productData.description}
                onChange={(e) => setProductData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="Describe what your product does and why customers will love it..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={productData.category}
                onChange={(e) => setProductData(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">Select a category...</option>
                <option value="ui-ux">UI/UX Design</option>
                <option value="development">Code & Development</option>
                <option value="photography">Photography</option>
                <option value="education">Education & Courses</option>
                <option value="templates">Templates</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {productData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
                  >
                    {tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="ml-2 text-accent/60 hover:text-accent"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(tagInput))}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Add tags to help customers find your product..."
                />
                <button
                  type="button"
                  onClick={() => addTag(tagInput)}
                  className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: AI Enhancement */}
        {activeStep === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">AI Enhancement</h2>
              <p className="text-gray-600 mb-6">Let AI help improve your product listing</p>
            </div>

            <AIProductizer 
              variant="descriptionGenerator"
              onGenerate={handleAIGeneration}
              initialData={productData}
            />

            {productData.title && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Product Info</h3>
                <div className="bg-primary p-4 rounded-lg">
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Title:</span>
                      <p className="text-gray-900">{productData.title}</p>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Description:</span>
                      <p className="text-gray-900 text-sm">{productData.description}</p>
                    </div>
                    {productData.tags.length > 0 && (
                      <div>
                        <span className="text-sm font-medium text-gray-700">Tags:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {productData.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-accent/10 text-accent text-xs rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Media & Files */}
        {activeStep === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Media & Files</h2>
              <p className="text-gray-600 mb-6">Upload your product files and preview images</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Thumbnail Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Thumbnail
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-accent transition-colors cursor-pointer">
                  <Image className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-2">Drop your thumbnail here or click to browse</p>
                  <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                </div>
              </div>

              {/* Product Files */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Files
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-accent transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-2">Upload your digital product files</p>
                  <p className="text-xs text-gray-500">ZIP, PDF, AI, PSD, etc.</p>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="bg-primary p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-3">Preview</h4>
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Image className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Thumbnail preview will appear here</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Pricing */}
        {activeStep === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Pricing & Licensing</h2>
              <p className="text-gray-600 mb-6">Set your pricing model and license terms</p>
            </div>

            <LicensingOptions
              selectedModel={productData.pricingModel}
              onModelChange={(model) => setProductData(prev => ({ ...prev, pricingModel: model }))}
              price={productData.price}
              onPriceChange={(price) => setProductData(prev => ({ ...prev, price }))}
              variant={productData.pricingModel}
            />
          </div>
        )}

        {/* Step 5: Review */}
        {activeStep === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Review & Publish</h2>
              <p className="text-gray-600 mb-6">Review your product details before publishing</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Preview */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Product Preview</h3>
                <div className="bg-primary p-6 rounded-lg">
                  <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                    <Image className="w-16 h-16 text-gray-400" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{productData.title || 'Product Title'}</h4>
                  <p className="text-sm text-gray-600 mb-3">{productData.description || 'Product description...'}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {productData.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-accent/10 text-accent text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-accent">${productData.price}</span>
                    <span className="text-xs text-gray-500">{productData.pricingModel}</span>
                  </div>
                </div>
              </div>

              {/* Details Summary */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Summary</h3>
                <div className="space-y-4">
                  <div className="bg-surface p-4 rounded-lg border">
                    <h4 className="font-medium text-gray-900 mb-2">Basic Information</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><strong>Title:</strong> {productData.title}</p>
                      <p><strong>Category:</strong> {productData.category || 'Not specified'}</p>
                      <p><strong>Tags:</strong> {productData.tags.join(', ') || 'None'}</p>
                    </div>
                  </div>
                  
                  <div className="bg-surface p-4 rounded-lg border">
                    <h4 className="font-medium text-gray-900 mb-2">Pricing</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><strong>Model:</strong> {productData.pricingModel}</p>
                      <p><strong>Price:</strong> ${productData.price}</p>
                      <p><strong>Your earnings:</strong> ${(productData.price * 0.921).toFixed(2)} per sale</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Ready to publish!</h4>
                  <p className="text-sm text-green-700">Your product will be available in the marketplace immediately after publishing.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
          disabled={activeStep === 1}
          className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <div className="flex space-x-3">
          <button className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Save className="w-4 h-4" />
            <span>Save Draft</span>
          </button>
          
          {activeStep < 5 ? (
            <button
              onClick={() => canProceed() && setActiveStep(activeStep + 1)}
              disabled={!canProceed()}
              className="px-6 py-3 bg-accent text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-3 bg-accent text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
            >
              Publish Product
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCreationPage