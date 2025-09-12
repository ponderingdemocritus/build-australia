import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Search, Eye, Filter, X } from 'lucide-react'
import { 
  PRODUCTS, 
  PRODUCT_CATEGORIES, 
  type Product 
} from '@/data/australia-build-database'

interface DatabaseFilters {
  category: string
  builtInAustralia: string
  searchTerm: string
}

export const Route = createFileRoute('/projects/what-can-australia-build/database')({
  component: DatabasePage,
})

function DatabasePage() {
  const navigate = useNavigate()
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)
  const [filters, setFilters] = useState<DatabaseFilters>({
    category: 'all',
    builtInAustralia: 'all',
    searchTerm: ''
  })

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    let filtered = [...PRODUCTS]

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category)
    }

    // Build status filter
    if (filters.builtInAustralia !== 'all') {
      filtered = filtered.filter(p => p.builtInAustralia === filters.builtInAustralia)
    }

    // Search filter
    if (filters.searchTerm.trim()) {
      const searchTerm = filters.searchTerm.toLowerCase().trim()
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.context.toLowerCase().includes(searchTerm) ||
        p.searchTerms.some(term => term.toLowerCase().includes(searchTerm)) ||
        p.manufacturers.some(m => m.name.toLowerCase().includes(searchTerm))
      )
    }

    return filtered
  }, [filters])

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getBuildStatusColor = (status: Product['builtInAustralia']) => {
    switch (status) {
      case 'YES': return 'bg-green-100 text-green-800'
      case 'NO': return 'bg-red-100 text-red-800'
      case 'MIXED': return 'bg-yellow-100 text-yellow-800'
    }
  }

  const getBuildStatusText = (status: Product['builtInAustralia']) => {
    switch (status) {
      case 'YES': return 'YES'
      case 'NO': return 'NO'
      case 'MIXED': return 'MIXED'
    }
  }

  const clearFilters = () => {
    setFilters({
      category: 'all',
      builtInAustralia: 'all',
      searchTerm: ''
    })
    setCurrentPage(1)
  }

  const hasActiveFilters = filters.category !== 'all' || 
                          filters.builtInAustralia !== 'all' || 
                          filters.searchTerm.trim() !== ''

  const handleProductView = (productId: string) => {
    navigate({ 
      to: '/projects/what-can-australia-build/product/$id',
      params: { id: productId }
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link to="/projects/what-can-australia-build">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Home
              </Button>
            </Link>
            
            <div>
              <h1 className="text-xl font-bold text-gray-900">Browse Database</h1>
              <p className="text-sm text-gray-600">
                {filteredProducts.length} of {PRODUCTS.length} products
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="h-5 w-5 text-gray-600" />
            <span className="font-medium text-gray-900">Filters:</span>
            
            <div className="flex-1 flex items-center gap-4">
              {/* Category Filter */}
              <Select
                value={filters.category}
                onValueChange={(value) => {
                  setFilters(prev => ({ ...prev, category: value }))
                  setCurrentPage(1)
                }}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {PRODUCT_CATEGORIES.map(category => (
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
                  setFilters(prev => ({ ...prev, builtInAustralia: value }))
                  setCurrentPage(1)
                }}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Built in AU" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Yes/No/Mixed</SelectItem>
                  <SelectItem value="YES">Yes</SelectItem>
                  <SelectItem value="NO">No</SelectItem>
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
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Type to filter..."
              value={filters.searchTerm}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, searchTerm: e.target.value }))
                setCurrentPage(1)
              }}
              className="pl-10 pr-4 py-2"
            />
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Product</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Built in AU</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Manufacturers</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Details</th>
                </tr>
              </thead>
              <tbody>
                {paginatedProducts.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{product.icon || '📦'}</span>
                        <div>
                          <div className="font-medium text-gray-900">{product.name}</div>
                          <div className="text-sm text-gray-600">{product.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className={getBuildStatusColor(product.builtInAustralia)}>
                        {getBuildStatusText(product.builtInAustralia)}
                      </Badge>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-gray-900 font-medium">
                        {product.manufacturers.length}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <Button
                        onClick={() => handleProductView(product.id)}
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
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters or search term.</p>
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
              <span className="text-sm text-gray-600">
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
                  const pageNum = i + 1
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
                  )
                })}
                
                {totalPages > 5 && currentPage < totalPages - 2 && (
                  <span className="px-2 py-1 text-gray-600">...</span>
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
              <span className="text-sm text-gray-600">Rows per page:</span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setItemsPerPage(parseInt(value))
                  setCurrentPage(1)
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
    </div>
  )
}