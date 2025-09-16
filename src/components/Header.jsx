import React, { useState } from 'react'
import { Search, Bell, User, ShoppingCart, Star } from 'lucide-react'
import Button from './ui/Button'

const Header = ({ activeTab, setActiveTab, user, onLogin, onLogout, comparisonCount }) => {
  const [showLoginModal, setShowLoginModal] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const userData = {
      userId: Date.now(),
      email: formData.get('email'),
      preferences: ['development', 'design'],
      savedDeals: [],
      purchasedLicenses: []
    }
    onLogin(userData)
    setShowLoginModal(false)
  }

  const tabs = [
    { id: 'deals', label: 'Deals', icon: Star },
    { id: 'compare', label: `Compare ${comparisonCount ? `(${comparisonCount})` : ''}`, icon: ShoppingCart },
    { id: 'licenses', label: 'My Licenses', icon: User },
    { id: 'alerts', label: 'Alerts', icon: Bell }
  ]

  return (
    <>
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-foreground">DealSavvy</h1>
              </div>
              
              <nav className="hidden md:flex items-center space-x-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search deals..."
                  className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>
              
              {user ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-600 hidden sm:inline">
                    {user.email}
                  </span>
                  <Button variant="outline" onClick={onLogout}>
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button onClick={() => setShowLoginModal(true)}>
                  Sign In
                </Button>
              )}
            </div>
          </div>
          
          {/* Mobile Navigation */}
          <div className="md:hidden border-t border-border">
            <nav className="flex space-x-1 py-2 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-2 rounded-md text-xs font-medium transition-colors flex items-center space-x-1 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 w-full max-w-md animate-fade-in">
            <h2 className="text-xl font-semibold mb-4">Sign In to DealSavvy</h2>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  name="password"
                  type="password"
                  required
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="••••••••"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <Button type="submit" className="flex-1">
                  Sign In
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowLoginModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default Header