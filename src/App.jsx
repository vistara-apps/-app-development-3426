import React, { useState, createContext, useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import MarketplacePage from './pages/MarketplacePage'
import CollaboratePage from './pages/CollaboratePage'
import ProductCreationPage from './pages/ProductCreationPage'
import { mockUsers, mockProducts, mockProjects } from './data/mockData'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

function App() {
  const [currentUser, setCurrentUser] = useState(mockUsers[0])
  const [products, setProducts] = useState(mockProducts)
  const [projects, setProjects] = useState(mockProjects)
  const [users, setUsers] = useState(mockUsers)

  const value = {
    currentUser,
    setCurrentUser,
    products,
    setProducts,
    projects,
    setProjects,
    users,
    setUsers
  }

  return (
    <AppContext.Provider value={value}>
      <div className="min-h-screen bg-bg">
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/collaborate" element={<CollaboratePage />} />
            <Route path="/create-product" element={<ProductCreationPage />} />
          </Routes>
        </AppShell>
      </div>
    </AppContext.Provider>
  )
}

export default App