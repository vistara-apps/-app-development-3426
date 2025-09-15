import React, { useState } from 'react'
import { Plus, Users, Clock, CheckCircle } from 'lucide-react'
import { useApp } from '../App'
import CollaborationForm from '../components/CollaborationForm'
import CreatorProfile from '../components/CreatorProfile'

const CollaboratePage = () => {
  const { projects, users, setProjects } = useApp()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [activeTab, setActiveTab] = useState('active')

  const handleCreateProject = (formData) => {
    const newProject = {
      projectId: (projects.length + 1).toString(),
      ...formData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      collaborators: formData.collaborators.map((collab, index) => ({
        collaboratorId: (index + 1).toString(),
        projectId: (projects.length + 1).toString(),
        ...collab
      })),
      products: []
    }
    
    setProjects(prev => [...prev, newProject])
    setShowCreateForm(false)
  }

  const getProjectsByStatus = (status) => {
    return projects.filter(project => project.status === status)
  }

  const getCollaboratorsByProject = (project) => {
    return project.collaborators.map(collab => ({
      ...collab,
      user: users.find(u => u.userId === collab.userId)
    }))
  }

  const tabs = [
    { id: 'active', label: 'Active Projects', count: getProjectsByStatus('active').length },
    { id: 'pending', label: 'Pending', count: getProjectsByStatus('pending').length },
    { id: 'completed', label: 'Completed', count: getProjectsByStatus('completed').length }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Collaborations</h1>
          <p className="text-gray-600 mt-1">Team up with other creators to build amazing products together</p>
        </div>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Collaboration</span>
        </button>
      </div>

      {/* Create Form */}
      {showCreateForm && (
        <div className="mb-8 animate-slide-up">
          <CollaborationForm onSubmit={handleCreateProject} />
        </div>
      )}

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-6">
        {getProjectsByStatus(activeTab).length > 0 ? (
          getProjectsByStatus(activeTab).map((project) => {
            const collaborators = getCollaboratorsByProject(project)
            
            return (
              <div key={project.projectId} className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                      <span className={`px-2 py-1 rounded-sm text-xs font-medium ${
                        project.status === 'active' ? 'bg-green-100 text-green-700' :
                        project.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    
                    {/* Collaborators */}
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex -space-x-2">
                        {collaborators.slice(0, 4).map((collab, index) => (
                          <img
                            key={index}
                            src={collab.user?.avatar}
                            alt={collab.user?.username}
                            className="w-8 h-8 rounded-full border-2 border-white"
                            title={`${collab.user?.username} - ${collab.role} (${collab.revenueSplitPercentage}%)`}
                          />
                        ))}
                        {collaborators.length > 4 && (
                          <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                            <span className="text-xs text-gray-600">+{collaborators.length - 4}</span>
                          </div>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">{collaborators.length} collaborators</span>
                    </div>

                    {/* Revenue Split Preview */}
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Revenue Split:</span>
                      {collaborators.slice(0, 3).map((collab, index) => (
                        <span key={index} className="flex items-center space-x-1">
                          <span>{collab.user?.username}</span>
                          <span className="font-medium text-accent">{collab.revenueSplitPercentage}%</span>
                        </span>
                      ))}
                      {collaborators.length > 3 && <span>...</span>}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    {project.status === 'active' && (
                      <div className="flex items-center space-x-1 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm">Active</span>
                      </div>
                    )}
                    {project.status === 'pending' && (
                      <div className="flex items-center space-x-1 text-yellow-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">Pending</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-500">
                    Created {new Date(project.createdAt).toLocaleDateString()}
                  </div>
                  <div className="flex space-x-3">
                    <button className="text-accent hover:text-green-600 font-medium text-sm">
                      View Details
                    </button>
                    {project.status === 'active' && (
                      <button className="bg-accent text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-600 transition-colors">
                        Add Product
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No {activeTab} projects
            </h3>
            <p className="text-gray-600 mb-4">
              {activeTab === 'active' && "Start collaborating with other creators to build amazing products together."}
              {activeTab === 'pending' && "No pending collaboration requests at the moment."}
              {activeTab === 'completed' && "You haven't completed any collaborations yet."}
            </p>
            {activeTab === 'active' && (
              <button
                onClick={() => setShowCreateForm(true)}
                className="bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors"
              >
                Start Your First Collaboration
              </button>
            )}
          </div>
        )}
      </div>

      {/* Suggested Collaborators */}
      {!showCreateForm && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Suggested Collaborators</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.slice(1, 4).map(user => (
              <div key={user.userId} className="relative">
                <CreatorProfile user={user} variant="minimal" />
                <div className="mt-4 flex space-x-2">
                  <button className="flex-1 bg-accent text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-green-600 transition-colors">
                    Invite to Collaborate
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors text-sm">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CollaboratePage