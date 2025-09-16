import React, { useState } from 'react'
import Header from './components/Header'
import DealFeed from './components/DealFeed'
import ComparisonTool from './components/ComparisonTool'
import LicenseManager from './components/LicenseManager'
import DealAlerts from './components/DealAlerts'

function App() {
  const [activeTab, setActiveTab] = useState('deals')
  const [comparisonItems, setComparisonItems] = useState([])
  const [user, setUser] = useState(null)

  const addToComparison = (deal) => {
    if (comparisonItems.length < 3 && !comparisonItems.find(item => item.dealId === deal.dealId)) {
      setComparisonItems([...comparisonItems, deal])
    }
  }

  const removeFromComparison = (dealId) => {
    setComparisonItems(comparisonItems.filter(item => item.dealId !== dealId))
  }

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
        comparisonCount={comparisonItems.length}
      />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'deals' && (
          <DealFeed 
            onAddToComparison={addToComparison}
            comparisonItems={comparisonItems}
          />
        )}
        
        {activeTab === 'compare' && (
          <ComparisonTool 
            items={comparisonItems}
            onRemoveItem={removeFromComparison}
          />
        )}
        
        {activeTab === 'licenses' && user && (
          <LicenseManager user={user} />
        )}
        
        {activeTab === 'alerts' && user && (
          <DealAlerts user={user} />
        )}
        
        {(activeTab === 'licenses' || activeTab === 'alerts') && !user && (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold mb-4">Sign in Required</h2>
            <p className="text-slate-600">Please sign in to access this feature.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App