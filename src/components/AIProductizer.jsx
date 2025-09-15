import React, { useState } from 'react'
import { Sparkles, Loader, Wand2, Tag, FileText } from 'lucide-react'

const AIProductizer = ({ 
  onGenerate, 
  variant = 'descriptionGenerator',
  initialData = {} 
}) => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [generatedContent, setGeneratedContent] = useState(null)

  const variants = {
    descriptionGenerator: {
      title: 'AI Description Generator',
      icon: FileText,
      placeholder: 'Briefly describe your product (e.g., "React component library with modern UI elements")',
      buttonText: 'Generate Description'
    },
    bundleSuggester: {
      title: 'AI Bundle Suggester',
      icon: Tag,
      placeholder: 'Describe your main product to get bundle suggestions...',
      buttonText: 'Suggest Bundles'
    }
  }

  const currentVariant = variants[variant]
  const Icon = currentVariant.icon

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    
    try {
      // Simulate AI generation (in real app, this would call OpenAI API)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      let content
      if (variant === 'descriptionGenerator') {
        content = {
          title: `Professional ${prompt.split(' ').slice(0, 3).join(' ')} Suite`,
          description: `This comprehensive ${prompt} provides everything you need to create stunning, professional-quality results. Built with industry best practices and designed for both beginners and professionals, this product offers exceptional value and ease of use. Perfect for streamlining your workflow and achieving outstanding results quickly.`,
          tags: ['Professional', 'High-Quality', 'Easy-to-Use', 'Best-Practices', 'Streamlined'],
          suggestedPrice: Math.floor(Math.random() * 100) + 20
        }
      } else {
        content = {
          bundles: [
            {
              name: 'Starter Bundle',
              items: [prompt, 'Basic Templates', 'Quick Start Guide'],
              discount: 15,
              price: 49
            },
            {
              name: 'Professional Bundle',
              items: [prompt, 'Premium Templates', 'Video Tutorials', 'Email Support'],
              discount: 25,
              price: 89
            },
            {
              name: 'Complete Bundle',
              items: [prompt, 'All Templates', 'Video Course', 'Priority Support', 'License Extensions'],
              discount: 35,
              price: 149
            }
          ]
        }
      }
      
      setGeneratedContent(content)
      onGenerate?.(content)
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-accent/10 rounded-lg">
          <Icon className="w-5 h-5 text-accent" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{currentVariant.title}</h3>
        <Sparkles className="w-5 h-5 text-yellow-500" />
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Information
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            placeholder={currentVariant.placeholder}
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="w-full bg-accent text-white py-2 px-4 rounded-md font-medium hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isGenerating ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              <span>{currentVariant.buttonText}</span>
            </>
          )}
        </button>
      </div>

      {generatedContent && (
        <div className="mt-6 p-4 bg-accent/5 rounded-lg border border-accent/20 animate-slide-up">
          <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>AI Generated Content</span>
          </h4>
          
          {variant === 'descriptionGenerator' ? (
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-gray-700">Suggested Title:</span>
                <p className="text-gray-900">{generatedContent.title}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">Description:</span>
                <p className="text-gray-900 text-sm">{generatedContent.description}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">Suggested Tags:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {generatedContent.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-accent/10 text-accent text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">Suggested Price:</span>
                <p className="text-accent font-semibold">${generatedContent.suggestedPrice}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {generatedContent.bundles.map((bundle, index) => (
                <div key={index} className="p-3 bg-surface rounded border">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-medium text-gray-900">{bundle.name}</h5>
                    <div className="text-right">
                      <span className="text-accent font-semibold">${bundle.price}</span>
                      <span className="text-xs text-green-600 ml-2">{bundle.discount}% off</span>
                    </div>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {bundle.items.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          
          <div className="flex space-x-2 mt-4">
            <button className="px-3 py-1 bg-accent text-white text-sm rounded hover:bg-green-600 transition-colors">
              Apply All
            </button>
            <button className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-50 transition-colors">
              Regenerate
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AIProductizer