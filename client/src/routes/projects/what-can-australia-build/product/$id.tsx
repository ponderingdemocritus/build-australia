import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, ExternalLink, Flag, UserPlus, Copy, ChevronDown, ChevronUp } from 'lucide-react'
import { getProductById, getPopularSearches } from '@/data/australia-build-database'
import { useState } from 'react'

export const Route = createFileRoute('/projects/what-can-australia-build/product/$id')({
  component: ProductDetailPage,
})

function ProductDetailPage() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showSources, setShowSources] = useState(false)
  
  const product = getProductById(id)

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">❌</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-4">
            The product you're looking for doesn't exist in our database.
          </p>
          <Link to="/projects/what-can-australia-build">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleSearch = () => {
    if (!searchQuery.trim()) return
    
    navigate({ 
      to: '/projects/what-can-australia-build/search',
      search: { q: searchQuery.trim() }
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const getBuildStatusColor = () => {
    switch (product.builtInAustralia) {
      case 'YES': return 'bg-green-100 text-green-800'
      case 'NO': return 'bg-red-100 text-red-800'
      case 'MIXED': return 'bg-yellow-100 text-yellow-800'
    }
  }

  const getBuildStatusText = () => {
    switch (product.builtInAustralia) {
      case 'YES': return 'YES'
      case 'NO': return 'NO'
      case 'MIXED': return 'MIXED'
    }
  }

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    // In a real app, show a toast notification here
  }

  // Mock sources/notes for demonstration
  const mockSources = [
    'Industry reports 2023-2025',
    'Gov grants: Vehicle modernisation program'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with search */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link to="/projects/what-can-australia-build/database">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Database
              </Button>
            </Link>
            
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Search for another product..."
                  className="pl-10 pr-4 py-2"
                />
              </div>
            </div>
            
            <Button
              onClick={handleSearch}
              disabled={!searchQuery.trim()}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            {/* Product Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{product.icon || '📦'}</div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                  <p className="text-lg text-gray-600">{product.category}</p>
                </div>
              </div>
            </div>

            {/* Build Status */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-lg font-semibold text-gray-900">Built in Australia?</span>
                <Badge className={`${getBuildStatusColor()} text-lg px-3 py-1`}>
                  {getBuildStatusText()}
                </Badge>
              </div>
            </div>

            {/* Context */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Context:</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{product.context}</p>
            </div>

            {/* Manufacturers */}
            {product.manufacturers.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Manufacturers ({product.manufacturers.length})
                </h2>
                <div className="space-y-4">
                  {product.manufacturers.map((manufacturer) => (
                    <div key={manufacturer.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              • {manufacturer.name}
                            </h3>
                            <a
                              href={manufacturer.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-orange-600 hover:text-orange-700 transition-colors"
                            >
                              <ExternalLink className="h-5 w-5" />
                            </a>
                          </div>
                          {manufacturer.notes && (
                            <p className="text-gray-600 mb-2">Notes: {manufacturer.notes}</p>
                          )}
                          {manufacturer.location && (
                            <p className="text-gray-500 flex items-center gap-1">
                              📍 {manufacturer.location}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notes/Sources Section */}
            <div className="mb-8">
              <button
                onClick={() => setShowSources(!showSources)}
                className="flex items-center gap-2 text-lg font-semibold text-gray-900 hover:text-orange-600 transition-colors"
              >
                <span>Notes / Sources</span>
                {showSources ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </button>
              
              {showSources && (
                <div className="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <ul className="space-y-2">
                    {mockSources.map((source, index) => (
                      <li key={index} className="text-gray-700">
                        - {source}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              <Button variant="outline" className="flex items-center gap-2">
                <Flag className="h-4 w-4" />
                Report issue
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Suggest edits
              </Button>
              <Button
                onClick={copyLink}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Copy className="h-4 w-4" />
                Copy link
              </Button>
            </div>

            {/* Icon/Sticker */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 text-gray-500">
                <span className="text-lg">🏷️</span>
                <span>Icon/Sticker: [🚌]</span>
              </div>
            </div>

            {/* Last Updated */}
            <div className="mt-4 text-sm text-gray-500">
              Last updated: {new Date(product.lastUpdated).toLocaleDateString('en-AU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}