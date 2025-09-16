import React, { useState, useEffect } from 'react'
import { Clock, ExternalLink, Plus, Check, Filter, Grid, List } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'

const DealFeed = ({ onAddToComparison, comparisonItems }) => {
  const [deals, setDeals] = useState([])
  const [filteredDeals, setFilteredDeals] = useState([])
  const [filter, setFilter] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [loading, setLoading] = useState(true)

  // Mock data for deals
  useEffect(() => {
    setTimeout(() => {
      const mockDeals = [
        {
          dealId: 1,
          title: 'Notion Pro - 50% Off First Year',
          description: 'All-in-one workspace for notes, docs, and project management',
          originalPrice: 96,
          discountedPrice: 48,
          vendor: 'Notion',
          url: 'https://notion.so/deals',
          expiryDate: '2024-12-31',
          category: 'productivity',
          features: ['Unlimited blocks', 'Team collaboration', 'Advanced permissions', 'Priority support'],
          userReviews: 4.8,
          logo: '📝'
        },
        {
          dealId: 2,
          title: 'Figma Professional - 6 Months Free',
          description: 'Design tool for teams with unlimited projects and version history',
          originalPrice: 180,
          discountedPrice: 90,
          vendor: 'Figma',
          url: 'https://figma.com/pricing',
          expiryDate: '2024-11-30',
          category: 'design',
          features: ['Unlimited files', 'Team libraries', 'Advanced prototyping', 'Design system'],
          userReviews: 4.9,
          logo: '🎨'
        },
        {
          dealId: 3,
          title: 'Vercel Pro - 3 Months Free',
          description: 'Frontend cloud platform for developers',
          originalPrice: 60,
          discountedPrice: 30,
          vendor: 'Vercel',
          url: 'https://vercel.com/pricing',
          expiryDate: '2024-12-15',
          category: 'development',
          features: ['Unlimited deployments', 'Edge functions', 'Analytics', 'Team collaboration'],
          userReviews: 4.7,
          logo: '⚡'
        },
        {
          dealId: 4,
          title: 'Linear Pro - 40% Off Annual Plan',
          description: 'Issue tracking and project management for modern teams',
          originalPrice: 240,
          discountedPrice: 144,
          vendor: 'Linear',
          url: 'https://linear.app/pricing',
          expiryDate: '2024-12-20',
          category: 'productivity',
          features: ['Unlimited issues', 'Custom workflows', 'API access', 'Advanced integrations'],
          userReviews: 4.6,
          logo: '📊'
        },
        {
          dealId: 5,
          title: 'GitHub Copilot - 2 Months Free',
          description: 'AI pair programmer that helps you write better code',
          originalPrice: 20,
          discountedPrice: 10,
          vendor: 'GitHub',
          url: 'https://github.com/features/copilot',
          expiryDate: '2024-11-25',
          category: 'development',
          features: ['AI code suggestions', 'Multiple language support', 'IDE integration', 'Context-aware'],
          userReviews: 4.5,
          logo: '🤖'
        },
        {
          dealId: 6,
          title: 'Canva Pro - 45 Days Free Trial',
          description: 'Design platform with premium templates and features',
          originalPrice: 120,
          discountedPrice: 60,
          vendor: 'Canva',
          url: 'https://canva.com/pro',
          expiryDate: '2024-12-10',
          category: 'design',
          features: ['Premium templates', 'Brand kit', 'Background remover', 'Team collaboration'],
          userReviews: 4.4,
          logo: '🎭'
        }
      ]
      setDeals(mockDeals)
      setFilteredDeals(mockDeals)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    if (filter === 'all') {
      setFilteredDeals(deals)
    } else {
      setFilteredDeals(deals.filter(deal => deal.category === filter))
    }
  }, [filter, deals])

  const calculateDiscount = (original, discounted) => {
    return Math.round(((original - discounted) / original) * 100)
  }

  const getDaysLeft = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = expiry - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const isInComparison = (dealId) => {
    return comparisonItems.some(item => item.dealId === dealId)
  }

  const categories = [
    { id: 'all', label: 'All Deals' },
    { id: 'development', label: 'Development' },
    { id: 'design', label: 'Design' },
    { id: 'productivity', label: 'Productivity' }
  ]

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 space-y-4 sm:space-y-0">
          <div className="h-8 bg-slate-200 rounded w-48"></div>
          <div className="h-10 bg-slate-200 rounded w-32"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-80 bg-slate-200 rounded-xl"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-4xl font-bold mb-2">Curated SaaS Deals</h1>
          <p className="text-slate-600">Discover the best software discounts tailored for you</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-border rounded-lg px-3 py-2 bg-card focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center space-x-1 border border-border rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-slate-500'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary text-white' : 'text-slate-500'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
        {filteredDeals.map((deal) => (
          <Card key={deal.dealId} className="group hover:shadow-lg transition-all duration-300 animate-slide-up">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{deal.logo}</div>
                  <div>
                    <h3 className="font-semibold text-lg leading-tight">{deal.title}</h3>
                    <p className="text-sm text-slate-500">{deal.vendor}</p>
                  </div>
                </div>
                <div className="bg-accent text-white px-2 py-1 rounded-md text-sm font-medium">
                  {calculateDiscount(deal.originalPrice, deal.discountedPrice)}% OFF
                </div>
              </div>

              <p className="text-slate-600 mb-4 line-clamp-2">{deal.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl font-bold text-primary">${deal.discountedPrice}</span>
                    <span className="text-lg text-slate-400 line-through">${deal.originalPrice}</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex text-yellow-400">
                      {'★'.repeat(Math.floor(deal.userReviews))}
                    </div>
                    <span className="text-sm text-slate-500">{deal.userReviews}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center text-sm text-slate-500 mb-1">
                    <Clock className="w-4 h-4 mr-1" />
                    {getDaysLeft(deal.expiryDate)} days left
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <p className="text-sm font-medium text-slate-700">Key Features:</p>
                <ul className="text-sm text-slate-600 space-y-1">
                  {deal.features.slice(0, 3).map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex space-x-2">
                <Button
                  onClick={() => window.open(deal.url, '_blank')}
                  className="flex-1 flex items-center justify-center space-x-2"
                >
                  <span>Get Deal</span>
                  <ExternalLink className="w-4 h-4" />
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => onAddToComparison(deal)}
                  disabled={isInComparison(deal.dealId) || comparisonItems.length >= 3}
                  className="flex items-center justify-center px-3"
                >
                  {isInComparison(deal.dealId) ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredDeals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500">No deals found for the selected category.</p>
        </div>
      )}
    </div>
  )
}

export default DealFeed