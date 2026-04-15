import { useEffect, useMemo, useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ArrowLeft, Search, Eye, Filter, X } from 'lucide-react';
import { fetchProducts, type ProductSummary } from '../../api/whatAustraliaBuilds';

interface DatabaseFilters {
  category: string;
  builtInAustralia: string;
  searchTerm: string;
}

export function DatabaseBrowser() {
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [filters, setFilters] = useState<DatabaseFilters>({
    category: 'all',
    builtInAustralia: 'all',
    searchTerm: ''
  });

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    fetchProducts({ limit: 500 })
      .then((response) => {
        if (!isMounted) return;
        setProducts(response.items);
        setCategories(response.categories);
        setError('');
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err instanceof Error ? err.message : 'Could not load products');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    // Build status filter
    if (filters.builtInAustralia !== 'all') {
      filtered = filtered.filter(p => p.builtInAustralia === filters.builtInAustralia);
    }

    // Search filter
    if (filters.searchTerm.trim()) {
      const searchTerm = filters.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        (p.whyNot && p.whyNot.toLowerCase().includes(searchTerm)) ||
        p.category.toLowerCase().includes(searchTerm) ||
        p.searchTerms.some(term => term.toLowerCase().includes(searchTerm))
      );
    }

    return filtered;
  }, [filters, products]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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

  const clearFilters = () => {
    setFilters({
      category: 'all',
      builtInAustralia: 'all',
      searchTerm: ''
    });
    setCurrentPage(1);
  };

  const hasActiveFilters = filters.category !== 'all' ||
                          filters.builtInAustralia !== 'all' ||
                          filters.searchTerm.trim() !== '';

  const handleProductView = (productSlug: string) => {
    window.location.href = `/projects/what-can-australia-build/product/${productSlug}`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <a href="/projects/what-can-australia-build">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Home
              </Button>
            </a>

            <div>
              <h1 className="text-xl font-bold">Browse Database</h1>
              <p className="text-sm text-muted-foreground">
                {filteredProducts.length} of {products.length} products
              </p>
            </div>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="container mx-auto px-6 py-12 text-center text-muted-foreground">
          Loading products...
        </div>
      )}

      {!isLoading && error && (
        <div className="container mx-auto px-6 py-12 text-center">
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => window.location.reload()} variant="outline">
            Retry
          </Button>
        </div>
      )}

      {!isLoading && !error && (
      <div className="container mx-auto px-6 py-8">
        {/* Filters */}
        <div className="bg-card rounded-lg border p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <span className="font-medium">Filters:</span>

            <div className="flex-1 flex items-center gap-4">
              {/* Category Filter */}
              <Select
                value={filters.category}
                onValueChange={(value) => {
                  setFilters(prev => ({ ...prev, category: value }));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Build Status Filter */}
              <Select
                value={filters.builtInAustralia}
                onValueChange={(value) => {
                  setFilters(prev => ({ ...prev, builtInAustralia: value }));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Built in AU" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Yes/No/Mixed</SelectItem>
                  <SelectItem value="Y">Yes</SelectItem>
                  <SelectItem value="N">No</SelectItem>
                  <SelectItem value="MIXED">Mixed</SelectItem>
                </SelectContent>
              </Select>

              {hasActiveFilters && (
                <Button
                  onClick={clearFilters}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <X className="h-4 w-4" />
                  Clear
                </Button>
              )}
            </div>
          </div>

          {/* Search within DB */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Type to filter..."
              value={filters.searchTerm}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, searchTerm: e.target.value }));
                setCurrentPage(1);
              }}
              className="pl-10 pr-4 py-2"
            />
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-card rounded-lg border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="text-left py-3 px-6 font-semibold">Product</th>
                  <th className="text-left py-3 px-6 font-semibold">Built in AU</th>
                  <th className="text-left py-3 px-6 font-semibold">Manufacturers</th>
                  <th className="text-left py-3 px-6 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {paginatedProducts.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-muted/30">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{product.icon || '📦'}</span>
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-muted-foreground">{product.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className={getBuildStatusColor(product.builtInAustralia)}>
                        {getBuildStatusText(product.builtInAustralia)}
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium">
                        {product.manufacturerCount}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <Button
                        onClick={() => handleProductView(product.slug)}
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-2"
                      >
                        <Eye className="h-4 w-4" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or search term.</p>
              <Button onClick={clearFilters} variant="outline">
                Clear all filters
              </Button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Page:
              </span>
              <div className="flex gap-1">
                {currentPage > 1 && (
                  <Button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    variant="outline"
                    size="sm"
                  >
                    ← Prev
                  </Button>
                )}

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = i + 1;
                  return (
                    <Button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      className="w-10"
                    >
                      {pageNum}
                    </Button>
                  );
                })}

                {totalPages > 5 && currentPage < totalPages - 2 && (
                  <span className="px-2 py-1 text-muted-foreground">...</span>
                )}

                {currentPage < totalPages && (
                  <Button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    variant="outline"
                    size="sm"
                  >
                    Next →
                  </Button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Rows per page:</span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setItemsPerPage(parseInt(value));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>
      )}
    </div>
  );
}
