import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Search, ExternalLink, Flag, UserPlus, HelpCircle } from 'lucide-react'
import { searchProducts, logSearch, getPopularSearches, getLinksByProductId, type Product } from '@/data/australia-build-database'

interface SearchParams {
  q?: string
}

export const Route = createFileRoute('/projects/what-can-australia-build/search')({
  component: SearchResultsPage,
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    q: typeof search.q === 'string' ? search.q : undefined,
  }),
})

function SearchResultsPage() {
  const { q } = Route.useSearch()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState(q || '')
  const [results, setResults] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (q) {
      performSearch(q)
    }
  }, [q])

  const performSearch = async (query: string) => {
    setIsLoading(true)
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const searchResults = searchProducts(query)
    setResults(searchResults)
    
    // Log the search
    logSearch(query, searchResults.length > 0)
    
    setIsLoading(false)
  }

  const handleNewSearch = () => {
    if (!searchQuery.trim() || searchQuery === q) return
    
    navigate({ 
      to: '/projects/what-can-australia-build/search',
      search: { q: searchQuery.trim() }
    })
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleNewSearch()
    }
  }

  const getBuildStatusColor = (status: Product['builtInAustralia']) => {
    switch (status) {
      case 'Y': return 'bg-green-100 text-green-800'
      case 'N': return 'bg-red-100 text-red-800'
    }
  }

  const getBuildStatusText = (status: Product['builtInAustralia']) => {
    switch (status) {
      case 'Y': return 'YES'
      case 'N': return 'NO'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Searching...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with search */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link to="/projects/what-can-australia-build">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Home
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
                  placeholder="Search for a product..."
                  className="pl-10 pr-4 py-2"
                />
              </div>
            </div>
            
            <Button
              onClick={handleNewSearch}
              disabled={!searchQuery.trim() || searchQuery === q}
            >
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {results.length > 0 ? (
          /* Results Found */
          <div className="space-y-6">
            {results.map((product) => (
              <div key={product.id} className="bg-card rounded-lg border p-6">
                {/* Product Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{product.icon || '📦'}</div>
                    <div>
                      <h2 className="text-xl font-bold">{product.name}</h2>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-1">Built in Australia?</p>
                    <Badge className={getBuildStatusColor(product.builtInAustralia)}>
                      {getBuildStatusText(product.builtInAustralia)}
                    </Badge>
                  </div>
                </div>

                {/* Context */}
                <div className="mb-4">
                  {product.whyNot && <p className="text-foreground leading-relaxed">{product.whyNot}</p>}
                </div>

                {/* Manufacturers */}
                {product.manufacturers.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">
                      Manufacturers ({product.manufacturers.length})
                    </h3>
                    <div className="grid gap-3">
                      {product.manufacturers.map((manufacturer, index) => (
                        <div key={manufacturer.id} className="bg-muted/50 rounded-lg p-4 border">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium">
                                  {index + 1}. {manufacturer.name}
                                </span>
                                <a
                                  href={manufacturer.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-primary hover:text-primary/80 transition-colors"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </a>
                              </div>
                              {manufacturer.location && (
                                <p className="text-sm text-muted-foreground mb-1">Location: {manufacturer.location}</p>
                              )}
                              {manufacturer.location && (
                                <p className="text-sm text-muted-foreground">📍 {manufacturer.location}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Links */}
                {(() => {
                  const productLinks = getLinksByProductId(product.id);
                  return productLinks.length > 0 && (
                    <div className="mb-4">
                      <h3 className="font-semibold mb-2">Sources ({productLinks.length})</h3>
                      <div className="space-y-2">
                        {productLinks.slice(0, 2).map((link) => (
                          <div key={link.id} className="text-sm">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:text-primary/80 underline transition-colors"
                            >
                              {link.title}
                            </a>
                            {link.note && (
                              <p className="text-xs text-muted-foreground mt-1">
                                {link.note}
                              </p>
                            )}
                          </div>
                        ))}
                        {productLinks.length > 2 && (
                          <p className="text-xs text-muted-foreground">
                            +{productLinks.length - 2} more sources (view product page for all)
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Flag className="h-4 w-4" />
                    Report issue
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4" />
                    Suggest another manufacturer
                  </Button>
                </div>

                {/* Icon/Sticker placeholder */}
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>🏷️</span>
                    <span>(GPT-generated sticker/icon 💾 placeholder)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No Results - "Not Yet Listed" */
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-lg border p-8 text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h2 className="text-xl font-bold mb-2">Not Yet Listed</h2>
              <p className="text-muted-foreground mb-6">
                We don't have this product in the database (yet).
              </p>
              
              <div className="bg-muted/50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-semibold mb-2">What we did:</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Logged your search <span className="font-medium">for review/enrichment</span>.</li>
                  <li>• Will attempt automatic research (v2) <span className="font-medium">to populate this item</span>.</li>
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-3">Want to help?</h3>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Button variant="outline" className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4" />
                    Suggest a manufacturer
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4" />
                    Tell us more
                  </Button>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold mb-3">Keep exploring:</h3>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Button
                    onClick={() => navigate({ to: '/projects/what-can-australia-build/database' })}
                    variant="outline"
                  >
                    Browse Database
                  </Button>
                  <Button
                    onClick={() => {
                      const popular = getPopularSearches()
                      const randomSearch = popular[Math.floor(Math.random() * popular.length)]
                      navigate({ 
                        to: '/projects/what-can-australia-build/search',
                        search: { q: randomSearch }
                      })
                    }}
                    variant="outline"
                  >
                    Popular searches →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}