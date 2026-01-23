import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, ExternalLink, Flag, UserPlus, Copy, ChevronDown, ChevronUp, Network } from 'lucide-react'
import { getProductById, getPopularSearches, LINKS, getLinksByProductId } from '@/data/australia-build-database'
import { getTaxonomyByProductId } from '@/data/taxonomy-structure'
import { TaxonomyVisualization } from '@/components/TaxonomyVisualization'
import { SupplyChainCanvas } from '@/components/SupplyChainCanvas'
import { useState } from 'react'

export const Route = createFileRoute('/projects/what-can-australia-build/product/$id')({
  component: ProductDetailPage,
})

function ProductDetailPage() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showSources, setShowSources] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'canvas' | 'taxonomy'>('overview')
  
  const product = getProductById(id)
  const taxonomy = getTaxonomyByProductId(id)

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">❌</div>
          <h2 className="text-xl font-bold mb-2">Product Not Found</h2>
          <p className="text-muted-foreground mb-4">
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
      case 'Y': return 'bg-green-100 text-green-800'
      case 'N': return 'bg-red-100 text-red-800'
    }
  }

  const getBuildStatusText = () => {
    switch (product.builtInAustralia) {
      case 'Y': return 'YES'
      case 'N': return 'NO'
    }
  }

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    // In a real app, show a toast notification here
  }

  // Get real links for this product
  const productLinks = getLinksByProductId(id)

  return (
    <div className="min-h-screen bg-background">
      {/* Header with search */}
      <div className="bg-card border-b">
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
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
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
              className=""
            >
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg border p-8">
            {/* Product Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{product.icon || '📦'}</div>
                <div>
                  <h1 className="text-3xl font-bold">{product.name}</h1>
                  <p className="text-lg text-muted-foreground">{product.category}</p>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'overview'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Overview
                </button>
                {taxonomy && (
                  <>
                    <button
                      onClick={() => setActiveTab('canvas')}
                      className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                        activeTab === 'canvas'
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <Network className="h-4 w-4" />
                      Interactive Canvas
                    </button>
                    <button
                      onClick={() => setActiveTab('taxonomy')}
                      className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                        activeTab === 'taxonomy'
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      Supply Chain List
                    </button>
                  </>
                )}
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div>
                {/* Build Status */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-lg font-semibold">Built in Australia?</span>
                <Badge className={`${getBuildStatusColor()} text-lg px-3 py-1`}>
                  {getBuildStatusText()}
                </Badge>
              </div>
            </div>

            {/* Context */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3">Context:</h2>
              {product.whyNot && <p className="text-foreground text-lg leading-relaxed">{product.whyNot}</p>}
            </div>

            {/* Manufacturers */}
            {product.manufacturers.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">
                  Manufacturers ({product.manufacturers.length})
                </h2>
                <div className="space-y-4">
                  {product.manufacturers.map((manufacturer) => (
                    <div key={manufacturer.id} className="bg-muted/50 rounded-lg p-6 border">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">
                              • {manufacturer.name}
                            </h3>
                            <a
                              href={manufacturer.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:text-primary/80 transition-colors"
                            >
                              <ExternalLink className="h-5 w-5" />
                            </a>
                          </div>
                          {manufacturer.location && (
                            <p className="text-muted-foreground mb-2">Location: {manufacturer.location}</p>
                          )}
                          {manufacturer.location && (
                            <p className="text-muted-foreground flex items-center gap-1">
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
                className="flex items-center gap-2 text-lg font-semibold hover:text-primary transition-colors"
              >
                <span>Notes / Sources</span>
                {showSources ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </button>
              
              {showSources && (
                <div className="mt-4 bg-muted/50 rounded-lg p-4 border">
                  {productLinks.length > 0 ? (
                    <ul className="space-y-3">
                      {productLinks.map((link) => (
                        <li key={link.id} className="text-foreground">
                          <div className="flex items-start gap-2">
                            <span className="text-muted-foreground text-sm font-medium mt-0.5">
                              {link.type}:
                            </span>
                            <div>
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:text-primary/80 underline transition-colors"
                              >
                                {link.title}
                              </a>
                              {link.note && (
                                <p className="text-sm text-muted-foreground mt-1">
                                  {link.note}
                                </p>
                              )}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">No sources available for this product.</p>
                  )}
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
            <div className="pt-6 border-t">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-lg">🏷️</span>
                <span>Icon/Sticker: [🚌]</span>
              </div>
            </div>

            {/* Last Updated */}
            <div className="mt-4 text-sm text-muted-foreground">
              Last verified: {new Date(product.lastVerified).toLocaleDateString('en-AU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
              </div>
            )}

            {/* Canvas Tab Content */}
            {activeTab === 'canvas' && taxonomy && (
              <div>
                <SupplyChainCanvas taxonomy={taxonomy} />
              </div>
            )}

            {/* Taxonomy Tab Content */}
            {activeTab === 'taxonomy' && taxonomy && (
              <div>
                <TaxonomyVisualization
                  taxonomy={taxonomy}
                  onItemClick={(item) => {
                    // Could navigate to a specific item detail view or open a modal
                    console.log('Clicked taxonomy item:', item.name)
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}