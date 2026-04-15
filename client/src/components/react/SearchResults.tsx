import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { ArrowLeft, Search, Flag, UserPlus, HelpCircle } from 'lucide-react';
import {
  searchManufacturingProducts,
  type ProductSummary,
} from '../../api/whatAustraliaBuilds';

const POPULAR_SEARCHES = ['rockets', 'cars', 'solar panels', 'steel', 'batteries', 'chips'];

export function SearchResults() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<ProductSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');

  // Get query from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
      setSearchQuery(q);
      performSearch(q);
    }
  }, []);

  const performSearch = async (query: string) => {
    setIsLoading(true);
    setHasSearched(true);
    setError('');

    try {
      const searchResults = await searchManufacturingProducts(query);
      setResults(searchResults.items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSearch = () => {
    if (!searchQuery.trim()) return;

    // Update URL
    const url = new URL(window.location.href);
    url.searchParams.set('q', searchQuery.trim());
    window.history.pushState({}, '', url.toString());

    performSearch(searchQuery.trim());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleNewSearch();
    }
  };

  const getBuildStatusColor = (status: ProductSummary['builtInAustralia']) => {
    switch (status) {
      case 'Y': return 'bg-green-100 text-green-800';
      case 'N': return 'bg-red-100 text-red-800';
      case 'MIXED': return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getBuildStatusText = (status: ProductSummary['builtInAustralia']) => {
    switch (status) {
      case 'Y': return 'YES';
      case 'N': return 'NO';
      case 'MIXED': return 'MIXED';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Searching...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with search */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <a href="/projects/what-can-australia-build">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Home
              </Button>
            </a>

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
              disabled={!searchQuery.trim()}
            >
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {error ? (
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={handleNewSearch} variant="outline">
              Retry
            </Button>
          </div>
        ) : results.length > 0 ? (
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
                {product.manufacturerCount > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">
                      Manufacturers ({product.manufacturerCount})
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Open the product page to view manufacturer details and sources.
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t">
                  <a href={`/projects/what-can-australia-build/product/${product.slug}`}>
                    <Button variant="outline" size="sm">
                      View product
                    </Button>
                  </a>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Flag className="h-4 w-4" />
                    Report issue
                  </Button>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4" />
                    Suggest another manufacturer
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : hasSearched ? (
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
                  <a href="/projects/what-can-australia-build/database">
                    <Button variant="outline">
                      Browse Database
                    </Button>
                  </a>
                  <Button
                    onClick={() => {
                      const randomSearch = POPULAR_SEARCHES[Math.floor(Math.random() * POPULAR_SEARCHES.length)];
                      setSearchQuery(randomSearch);
                      performSearch(randomSearch);
                    }}
                    variant="outline"
                  >
                    Popular searches →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Initial state - no search yet */
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h2 className="text-xl font-bold mb-2">Search for a product</h2>
            <p className="text-muted-foreground">
              Enter a product name above to see if it's made in Australia.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
