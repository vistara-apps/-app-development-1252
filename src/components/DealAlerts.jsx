import React, { useState, useEffect } from 'react'
import { Bell, Clock, TrendingDown, Settings, Plus, X } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'

const DealAlerts = ({ user }) => {
  const [alerts, setAlerts] = useState([])
  const [preferences, setPreferences] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data for alerts and preferences
    setTimeout(() => {
      const mockAlerts = [
        {
          id: 1,
          type: 'price_drop',
          title: 'Slack Pro - Price Drop Alert',
          message: 'Slack Pro is now 30% off - down from $8/month to $5.60/month',
          category: 'productivity',
          timestamp: '2024-01-20T10:30:00Z',
          isRead: false,
          actionUrl: 'https://slack.com/pricing'
        },
        {
          id: 2,
          type: 'expiring',
          title: 'Figma Deal Expiring Soon',
          message: 'Your saved Figma Professional deal expires in 2 days',
          category: 'design',
          timestamp: '2024-01-19T14:20:00Z',
          isRead: false,
          actionUrl: 'https://figma.com/pricing'
        },
        {
          id: 3,
          type: 'new_deal',
          title: 'New Development Tool Deal',
          message: 'Vercel Pro is offering 3 months free for new users',
          category: 'development',
          timestamp: '2024-01-18T09:15:00Z',
          isRead: true,
          actionUrl: 'https://vercel.com/pricing'
        },
        {
          id: 4,
          type: 'spending_insight',
          title: 'Monthly Spending Summary',
          message: 'You saved $120 this month compared to regular pricing',
          category: 'insights',
          timestamp: '2024-01-17T08:00:00Z',
          isRead: true,
          actionUrl: null
        }
      ]

      const mockPreferences = [
        { id: 1, category: 'development', enabled: true, priceThreshold: 50 },
        { id: 2, category: 'design', enabled: true, priceThreshold: 30 },
        { id: 3, category: 'productivity', enabled: true, priceThreshold: 40 },
        { id: 4, category: 'marketing', enabled: false, priceThreshold: 25 }
      ]

      setAlerts(mockAlerts)
      setPreferences(mockPreferences)
      setLoading(false)
    }, 800)
  }, [user])

  const getAlertIcon = (type) => {
    switch (type) {
      case 'price_drop':
        return <TrendingDown className="w-5 h-5 text-green-500" />
      case 'expiring':
        return <Clock className="w-5 h-5 text-yellow-500" />
      case 'new_deal':
        return <Bell className="w-5 h-5 text-blue-500" />
      case 'spending_insight':
        return <Settings className="w-5 h-5 text-purple-500" />
      default:
        return <Bell className="w-5 h-5 text-slate-500" />
    }
  }

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffHours < 1) return 'Just now'
    if (diffHours < 24) return `${diffHours}h ago`
    return date.toLocaleDateString()
  }

  const markAsRead = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ))
  }

  const deleteAlert = (alertId) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId))
  }

  const togglePreference = (prefId) => {
    setPreferences(preferences.map(pref =>
      pref.id === prefId ? { ...pref, enabled: !pref.enabled } : pref
    ))
  }

  const updatePriceThreshold = (prefId, threshold) => {
    setPreferences(preferences.map(pref =>
      pref.id === prefId ? { ...pref, priceThreshold: threshold } : pref
    ))
  }

  const handleAddPreference = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newPreference = {
      id: Date.now(),
      category: formData.get('category'),
      enabled: true,
      priceThreshold: parseInt(formData.get('priceThreshold'))
    }
    setPreferences([...preferences, newPreference])
    setShowAddModal(false)
  }

  const unreadCount = alerts.filter(alert => !alert.isRead).length

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-slate-200 rounded w-64 mb-8"></div>
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-20 bg-slate-200 rounded-xl"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="animate-fade-in">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-4xl font-bold mb-2">Deal Alerts & Insights</h1>
            <p className="text-slate-600">Stay updated on price drops and new deals</p>
          </div>
          <div className="flex items-center space-x-3">
            {unreadCount > 0 && (
              <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                {unreadCount} new
              </div>
            )}
            <Button onClick={() => setShowAddModal(true)} className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Alert</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Alerts Feed */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-semibold mb-4">Recent Alerts</h2>
            
            {alerts.length === 0 ? (
              <Card className="p-8 text-center">
                <Bell className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No alerts yet</h3>
                <p className="text-slate-600">We'll notify you when deals match your preferences.</p>
              </Card>
            ) : (
              alerts.map((alert) => (
                <Card 
                  key={alert.id} 
                  className={`p-4 transition-all hover:shadow-md animate-slide-up ${
                    !alert.isRead ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      {getAlertIcon(alert.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className={`font-medium ${!alert.isRead ? 'text-blue-900' : 'text-slate-900'}`}>
                            {alert.title}
                          </h3>
                          <p className="text-slate-600 mt-1">{alert.message}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <span className="text-sm text-slate-500">
                              {formatTimestamp(alert.timestamp)}
                            </span>
                            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                              {alert.category}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          {alert.actionUrl && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                window.open(alert.actionUrl, '_blank')
                                markAsRead(alert.id)
                              }}
                            >
                              View Deal
                            </Button>
                          )}
                          <button
                            onClick={() => deleteAlert(alert.id)}
                            className="p-1 text-slate-400 hover:text-slate-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>

          {/* Alert Preferences */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Alert Preferences</h2>
            
            <Card className="p-6 animate-slide-up">
              <h3 className="font-medium mb-4">Category Alerts</h3>
              <div className="space-y-4">
                {preferences.map((pref) => (
                  <div key={pref.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={pref.enabled}
                          onChange={() => togglePreference(pref.id)}
                          className="rounded text-primary focus:ring-primary"
                        />
                        <span className="font-medium capitalize">{pref.category}</span>
                      </label>
                    </div>
                    
                    {pref.enabled && (
                      <div className="ml-7">
                        <label className="block text-sm text-slate-600 mb-2">
                          Alert when discount is over ${pref.priceThreshold}
                        </label>
                        <input
                          type="range"
                          min="10"
                          max="100"
                          step="5"
                          value={pref.priceThreshold}
                          onChange={(e) => updatePriceThreshold(pref.id, parseInt(e.target.value))}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-slate-500 mt-1">
                          <span>$10</span>
                          <span>${pref.priceThreshold}</span>
                          <span>$100</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 animate-slide-up">
              <h3 className="font-medium mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-600">Active alerts</span>
                  <span className="font-medium">{preferences.filter(p => p.enabled).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Unread notifications</span>
                  <span className="font-medium">{unreadCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Total savings this month</span>
                  <span className="font-medium text-green-600">$120</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Add Alert Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 w-full max-w-md animate-fade-in">
            <h2 className="text-xl font-semibold mb-4">Add Alert Preference</h2>
            <form onSubmit={handleAddPreference} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  name="category"
                  required
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select a category</option>
                  <option value="development">Development</option>
                  <option value="design">Design</option>
                  <option value="productivity">Productivity</option>
                  <option value="marketing">Marketing</option>
                  <option value="analytics">Analytics</option>
                  <option value="security">Security</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Minimum Discount Threshold ($)</label>
                <input
                  name="priceThreshold"
                  type="number"
                  min="10"
                  max="100"
                  step="5"
                  defaultValue="25"
                  required
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <Button type="submit" className="flex-1">
                  Add Alert
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowAddModal(false)}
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

export default DealAlerts