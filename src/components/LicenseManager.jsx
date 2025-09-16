import React, { useState, useEffect } from 'react'
import { Calendar, Key, ExternalLink, Plus, AlertCircle } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'

const LicenseManager = ({ user }) => {
  const [licenses, setLicenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    // Mock data for user licenses
    setTimeout(() => {
      const mockLicenses = [
        {
          licenseId: 1,
          userId: user.userId,
          softwareId: 1,
          softwareName: 'Notion Pro',
          vendor: 'Notion',
          purchaseDate: '2024-01-15',
          expiryDate: '2025-01-15',
          licenseKey: 'NTN-XXXX-XXXX-XXXX',
          status: 'active',
          logo: '📝'
        },
        {
          licenseId: 2,
          userId: user.userId,
          softwareId: 2,
          softwareName: 'Figma Professional',
          vendor: 'Figma',
          purchaseDate: '2024-02-01',
          expiryDate: '2024-12-01',
          licenseKey: 'FIG-XXXX-XXXX-XXXX',
          status: 'expiring',
          logo: '🎨'
        },
        {
          licenseId: 3,
          userId: user.userId,
          softwareId: 3,
          softwareName: 'GitHub Copilot',
          vendor: 'GitHub',
          purchaseDate: '2024-03-10',
          expiryDate: '2024-11-20',
          licenseKey: 'GH-XXXX-XXXX-XXXX',
          status: 'expiring',
          logo: '🤖'
        }
      ]
      setLicenses(mockLicenses)
      setLoading(false)
    }, 800)
  }, [user])

  const getDaysUntilExpiry = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = expiry - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100'
      case 'expiring':
        return 'text-yellow-600 bg-yellow-100'
      case 'expired':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-slate-600 bg-slate-100'
    }
  }

  const handleAddLicense = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newLicense = {
      licenseId: Date.now(),
      userId: user.userId,
      softwareId: Date.now(),
      softwareName: formData.get('softwareName'),
      vendor: formData.get('vendor'),
      purchaseDate: formData.get('purchaseDate'),
      expiryDate: formData.get('expiryDate'),
      licenseKey: formData.get('licenseKey'),
      status: 'active',
      logo: '⚙️'
    }
    setLicenses([...licenses, newLicense])
    setShowAddModal(false)
  }

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-8 bg-slate-200 rounded w-64 mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-64 bg-slate-200 rounded-xl"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Licenses</h1>
            <p className="text-slate-600">Manage your software licenses and subscriptions</p>
          </div>
          <Button onClick={() => setShowAddModal(true)} className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add License</span>
          </Button>
        </div>

        {licenses.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Key className="w-8 h-8 text-slate-400" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">No Licenses Found</h2>
            <p className="text-slate-600 mb-6">You haven't added any software licenses yet.</p>
            <Button onClick={() => setShowAddModal(true)}>Add Your First License</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {licenses.map((license) => {
              const daysLeft = getDaysUntilExpiry(license.expiryDate)
              return (
                <Card key={license.licenseId} className="animate-slide-up">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{license.logo}</div>
                        <div>
                          <h3 className="font-semibold">{license.softwareName}</h3>
                          <p className="text-sm text-slate-500">{license.vendor}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(license.status)}`}>
                        {license.status}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-sm">
                        <Key className="w-4 h-4 text-slate-400" />
                        <span className="font-mono text-slate-600">{license.licenseKey}</span>
                      </div>

                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-600">
                          Expires {new Date(license.expiryDate).toLocaleDateString()}
                        </span>
                      </div>

                      {daysLeft <= 30 && daysLeft > 0 && (
                        <div className="flex items-center space-x-2 text-sm text-yellow-600 bg-yellow-50 p-2 rounded">
                          <AlertCircle className="w-4 h-4" />
                          <span>Expires in {daysLeft} days</span>
                        </div>
                      )}

                      {daysLeft <= 0 && (
                        <div className="flex items-center space-x-2 text-sm text-red-600 bg-red-50 p-2 rounded">
                          <AlertCircle className="w-4 h-4" />
                          <span>Expired {Math.abs(daysLeft)} days ago</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="text-xs text-slate-500 mb-2">
                        Purchased {new Date(license.purchaseDate).toLocaleDateString()}
                      </div>
                      <Button
                        variant="outline"
                        className="w-full flex items-center justify-center space-x-2"
                        onClick={() => window.open(`https://${license.vendor.toLowerCase()}.com`, '_blank')}
                      >
                        <span>Manage License</span>
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* Add License Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 w-full max-w-md animate-fade-in">
            <h2 className="text-xl font-semibold mb-4">Add New License</h2>
            <form onSubmit={handleAddLicense} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Software Name</label>
                <input
                  name="softwareName"
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Notion Pro"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Vendor</label>
                <input
                  name="vendor"
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Notion"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">License Key</label>
                <input
                  name="licenseKey"
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Purchase Date</label>
                  <input
                    name="purchaseDate"
                    type="date"
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Expiry Date</label>
                  <input
                    name="expiryDate"
                    type="date"
                    required
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="flex space-x-3 pt-4">
                <Button type="submit" className="flex-1">
                  Add License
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

export default LicenseManager