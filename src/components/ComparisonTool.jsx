import React from 'react'
import { X, ExternalLink, Star, Check, Minus } from 'lucide-react'
import Button from './ui/Button'
import Card from './ui/Card'

const ComparisonTool = ({ items, onRemoveItem }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="mb-8">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-8 h-8 text-slate-400" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">No Items to Compare</h2>
          <p className="text-slate-600 max-w-md mx-auto">
            Add deals from the deals page to compare their features, pricing, and reviews side by side.
          </p>
        </div>
      </div>
    )
  }

  const getAllFeatures = () => {
    const allFeatures = new Set()
    items.forEach(item => {
      item.features.forEach(feature => allFeatures.add(feature))
    })
    return Array.from(allFeatures)
  }

  const hasFeature = (item, feature) => {
    return item.features.includes(feature)
  }

  const calculateDiscount = (original, discounted) => {
    return Math.round(((original - discounted) / original) * 100)
  }

  const allFeatures = getAllFeatures()

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Compare Deals</h1>
        <p className="text-slate-600">Side-by-side comparison of your selected deals</p>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden space-y-6">
        {items.map((item, index) => (
          <Card key={item.dealId} className="animate-slide-up">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{item.logo}</div>
                  <div>
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-sm text-slate-500">{item.vendor}</p>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveItem(item.dealId)}
                  className="p-1 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-baseline space-x-2 mb-2">
                    <span className="text-2xl font-bold text-primary">${item.discountedPrice}</span>
                    <span className="text-lg text-slate-400 line-through">${item.originalPrice}</span>
                    <span className="bg-accent text-white px-2 py-1 rounded text-sm">
                      {calculateDiscount(item.originalPrice, item.discountedPrice)}% OFF
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex text-yellow-400">
                      {'★'.repeat(Math.floor(item.userReviews))}
                    </div>
                    <span className="text-sm text-slate-500">{item.userReviews}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Features:</h4>
                  <ul className="space-y-1">
                    {item.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  onClick={() => window.open(item.url, '_blank')}
                  className="w-full flex items-center justify-center space-x-2"
                >
                  <span>Get Deal</span>
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Desktop View */}
      <div className="hidden lg:block">
        <Card className="overflow-hidden animate-slide-up">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-6 w-48">Feature</th>
                  {items.map((item) => (
                    <th key={item.dealId} className="text-center p-6 min-w-64 relative">
                      <button
                        onClick={() => onRemoveItem(item.dealId)}
                        className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="flex flex-col items-center space-y-2">
                        <div className="text-2xl">{item.logo}</div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-slate-500">{item.vendor}</p>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border bg-slate-50">
                  <td className="p-6 font-medium">Price</td>
                  {items.map((item) => (
                    <td key={item.dealId} className="p-6 text-center">
                      <div className="flex flex-col items-center">
                        <div className="flex items-baseline space-x-1 mb-1">
                          <span className="text-xl font-bold text-primary">${item.discountedPrice}</span>
                          <span className="text-sm text-slate-400 line-through">${item.originalPrice}</span>
                        </div>
                        <span className="bg-accent text-white px-2 py-1 rounded text-xs">
                          {calculateDiscount(item.originalPrice, item.discountedPrice)}% OFF
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>
                
                <tr className="border-b border-border">
                  <td className="p-6 font-medium">Rating</td>
                  {items.map((item) => (
                    <td key={item.dealId} className="p-6 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="flex text-yellow-400">
                          {'★'.repeat(Math.floor(item.userReviews))}
                        </div>
                        <span className="text-sm">{item.userReviews}</span>
                      </div>
                    </td>
                  ))}
                </tr>

                {allFeatures.map((feature, index) => (
                  <tr key={index} className={`border-b border-border ${index % 2 === 0 ? 'bg-slate-50' : ''}`}>
                    <td className="p-6 font-medium">{feature}</td>
                    {items.map((item) => (
                      <td key={item.dealId} className="p-6 text-center">
                        {hasFeature(item, feature) ? (
                          <Check className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <Minus className="w-5 h-5 text-slate-300 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}

                <tr>
                  <td className="p-6 font-medium">Action</td>
                  {items.map((item) => (
                    <td key={item.dealId} className="p-6 text-center">
                      <Button
                        onClick={() => window.open(item.url, '_blank')}
                        className="flex items-center space-x-2 mx-auto"
                      >
                        <span>Get Deal</span>
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ComparisonTool