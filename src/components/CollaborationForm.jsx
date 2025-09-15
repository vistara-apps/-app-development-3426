import React, { useState } from 'react'
import { Plus, X, Users } from 'lucide-react'
import { useApp } from '../App'

const CollaborationForm = ({ onSubmit }) => {
  const { users, currentUser } = useApp()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    collaborators: [
      {
        userId: currentUser.userId,
        role: 'Project Lead',
        revenueSplitPercentage: 50
      }
    ]
  })

  const addCollaborator = () => {
    setFormData(prev => ({
      ...prev,
      collaborators: [
        ...prev.collaborators,
        {
          userId: '',
          role: '',
          revenueSplitPercentage: 0
        }
      ]
    }))
  }

  const removeCollaborator = (index) => {
    if (index === 0) return // Don't remove project lead
    setFormData(prev => ({
      ...prev,
      collaborators: prev.collaborators.filter((_, i) => i !== index)
    }))
  }

  const updateCollaborator = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      collaborators: prev.collaborators.map((collab, i) => 
        i === index ? { ...collab, [field]: value } : collab
      )
    }))
  }

  const totalSplit = formData.collaborators.reduce((sum, collab) => 
    sum + (parseInt(collab.revenueSplitPercentage) || 0), 0)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (totalSplit !== 100) {
      alert('Revenue split must total 100%')
      return
    }
    onSubmit(formData)
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center space-x-2 mb-6">
        <Users className="w-5 h-5 text-accent" />
        <h2 className="text-xl font-semibold text-gray-900">Create Collaboration</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            placeholder="Enter project title..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            placeholder="Describe your collaboration project..."
            required
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Collaborators & Revenue Split
            </label>
            <span className={`text-sm ${totalSplit === 100 ? 'text-green-600' : 'text-red-600'}`}>
              Total: {totalSplit}%
            </span>
          </div>

          {formData.collaborators.map((collaborator, index) => (
            <div key={index} className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mb-3 p-3 bg-primary rounded-md">
              <div className="flex-1">
                <select
                  value={collaborator.userId}
                  onChange={(e) => updateCollaborator(index, 'userId', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                  disabled={index === 0}
                  required
                >
                  {index === 0 ? (
                    <option value={currentUser.userId}>{currentUser.username} (You)</option>
                  ) : (
                    <>
                      <option value="">Select collaborator...</option>
                      {users.filter(u => u.userId !== currentUser.userId).map(user => (
                        <option key={user.userId} value={user.userId}>
                          {user.username}
                        </option>
                      ))}
                    </>
                  )}
                </select>
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  value={collaborator.role}
                  onChange={(e) => updateCollaborator(index, 'role', e.target.value)}
                  placeholder="Role..."
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>
              <div className="w-24">
                <input
                  type="number"
                  value={collaborator.revenueSplitPercentage}
                  onChange={(e) => updateCollaborator(index, 'revenueSplitPercentage', e.target.value)}
                  placeholder="%"
                  min="0"
                  max="100"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>
              {index > 0 && (
                <button
                  type="button"
                  onClick={() => removeCollaborator(index)}
                  className="p-2 text-red-500 hover:text-red-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addCollaborator}
            className="flex items-center space-x-2 text-accent hover:text-green-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Add Collaborator</span>
          </button>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-accent text-white py-2 px-4 rounded-md font-medium hover:bg-green-600 transition-colors"
          >
            Create Project
          </button>
          <button
            type="button"
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default CollaborationForm