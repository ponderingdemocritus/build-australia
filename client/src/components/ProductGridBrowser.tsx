import { useState, useMemo } from 'react'
import { PRODUCTS, PRODUCT_CATEGORIES } from '@/data/australia-build-database'
import { getTaxonomyByProductId } from '@/data/taxonomy-structure'
import type { Product } from '@/data/australia-build-database'
import { Search, ArrowRight } from 'lucide-react'

interface ProductGridBrowserProps {
  onProductSelect: (product: Product) => void
}

// Category descriptions mapping
const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'Space': 'FROM LAUNCH FACILITIES TO ORBITAL HARDWARE.',
  'Transport': 'VEHICLES, TRAINS, AND MOBILITY SOLUTIONS.',
  'Energy': 'POWER GENERATION AND STORAGE TECHNOLOGIES.',
  'Materials': 'RAW AND PROCESSED MATERIALS FOR INDUSTRY.',
  'Electronics': 'SEMICONDUCTORS, CHIPS, AND DEVICES.',
  'Medical & Biotech': 'PHARMACEUTICALS AND HEALTH TECHNOLOGY.',
  'Defense': 'SECURITY AND DEFENSE CAPABILITIES.',
  'Food & Beverage': 'PROCESSED FOODS AND AGRICULTURAL PRODUCTS.',
  'Machinery & Robotics': 'AUTOMATION AND INDUSTRIAL EQUIPMENT.',
  'Consumer Goods': 'EVERYDAY PRODUCTS FOR CONSUMERS.',
  'Shipbuilding & Marine': 'VESSELS AND MARITIME EQUIPMENT.',
  'Aerospace & Aviation': 'AIRCRAFT AND AVIATION SYSTEMS.',
  'Chemicals': 'CHEMICAL PRODUCTS AND COMPOUNDS.',
  'Textiles & Apparel': 'FABRICS AND CLOTHING MANUFACTURING.',
  'Agriculture': 'FARMING EQUIPMENT AND AGRICULTURAL GOODS.',
}

export function ProductGridBrowser({ onProductSelect }: ProductGridBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'Y' | 'N'>('all')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  // Filter products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // Category filter
      if (selectedCategory && product.category !== selectedCategory) return false

      // Status filter
      if (statusFilter !== 'all' && product.builtInAustralia !== statusFilter) return false

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesName = product.name.toLowerCase().includes(query)
        const matchesCategory = product.category.toLowerCase().includes(query)
        const matchesTerms = product.searchTerms?.some(t => t.toLowerCase().includes(query))
        if (!matchesName && !matchesCategory && !matchesTerms) return false
      }

      return true
    })
  }, [selectedCategory, statusFilter, searchQuery])

  // Group by category
  const productsByCategory = useMemo(() => {
    const grouped: Record<string, Product[]> = {}
    PRODUCT_CATEGORIES.forEach(cat => {
      grouped[cat] = filteredProducts.filter(p => p.category === cat)
    })
    return grouped
  }, [filteredProducts])

  // Get stats
  const stats = useMemo(() => {
    const yes = filteredProducts.filter(p => p.builtInAustralia === 'Y').length
    const no = filteredProducts.filter(p => p.builtInAustralia === 'N').length
    return { yes, no, total: filteredProducts.length }
  }, [filteredProducts])

  // Get category counts
  const categoryStats = useMemo(() => {
    const counts: Record<string, { total: number; yes: number; no: number }> = {}
    PRODUCT_CATEGORIES.forEach(cat => {
      const products = PRODUCTS.filter(p => p.category === cat)
      counts[cat] = {
        total: products.length,
        yes: products.filter(p => p.builtInAustralia === 'Y').length,
        no: products.filter(p => p.builtInAustralia === 'N').length,
      }
    })
    return counts
  }, [])

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3]">
      {/* Hero Section - Matching mockup exactly */}
      <div className="border-b border-[#E5E1D8] bg-[#FAF8F3]">
        <div className="max-w-[1400px] mx-auto px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <h1 className="text-5xl font-bold text-[#4A3F35] leading-[1.1] tracking-tight">
                What is Build<br />Australia?
              </h1>
            </div>
            <div className="pt-2">
              <p className="text-lg text-[#5C5248] leading-relaxed">
                While many believe the days of our manufacturing prowess are in the rear view, this interactive guide helps you explore the connections between our abundant resources, inventiveness, and production capability.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="border-b border-[#E5E1D8] bg-[#FAF8F3]">
        <div className="max-w-[1400px] mx-auto px-8 py-3">
          <div className="flex items-center gap-6">
            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#8B8075] tracking-wider">STATUS</span>
              <div className="flex">
                <button
                  onClick={() => setStatusFilter('all')}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    statusFilter === 'all'
                      ? 'bg-[#E5E1D8] text-[#4A3F35]'
                      : 'text-[#8B8075] hover:text-[#4A3F35]'
                  }`}
                >
                  ALL
                </button>
                <button
                  onClick={() => setStatusFilter('Y')}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    statusFilter === 'Y'
                      ? 'bg-[#E5E1D8] text-[#4A3F35]'
                      : 'text-[#8B8075] hover:text-[#4A3F35]'
                  }`}
                >
                  BUILT
                </button>
                <button
                  onClick={() => setStatusFilter('N')}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                    statusFilter === 'N'
                      ? 'bg-[#E5E1D8] text-[#4A3F35]'
                      : 'text-[#8B8075] hover:text-[#4A3F35]'
                  }`}
                >
                  NOT BUILT
                </button>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#8B8075] tracking-wider">CATEGORY</span>
              <select
                value={selectedCategory || 'all'}
                onChange={(e) => setSelectedCategory(e.target.value === 'all' ? null : e.target.value)}
                className="px-3 py-1.5 text-sm bg-white border border-[#D4CFC4] text-[#4A3F35] focus:outline-none focus:border-[#8B8075] cursor-pointer"
              >
                <option value="all">ALL CATEGORIES</option>
                {PRODUCT_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat.toUpperCase()}</option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 flex-1 max-w-xs">
              <Search className="w-4 h-4 text-[#8B8075]" />
              <input
                type="text"
                placeholder="SEARCH PRODUCTS"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm bg-transparent border-none focus:outline-none placeholder:text-[#B8A99A] text-[#4A3F35] uppercase"
              />
            </div>

            {/* Stats - Right aligned */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="px-3 py-1.5 bg-[#7CB69D] text-white text-sm font-medium">
                {stats.yes} BUILT
              </span>
              <span className="px-3 py-1.5 bg-[#D67B7B] text-white text-sm font-medium">
                {stats.no} NOT BUILT
              </span>
              <span className="text-sm text-[#8B8075] ml-1">
                {stats.total} TOTAL
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto bg-[#FAF8F3]">
        <div className="max-w-[1400px] mx-auto px-8 py-6 space-y-8">
          {PRODUCT_CATEGORIES.map(category => {
            const products = productsByCategory[category]
            if (products.length === 0) return null

            const counts = categoryStats[category]

            return (
              <section key={category}>
                {/* Category Header */}
                <div className="flex items-center justify-between mb-3 border-b border-[#E5E1D8] pb-2">
                  <div>
                    <h2 className="text-lg font-semibold text-[#4A3F35]">{category}</h2>
                    <p className="text-xs text-[#8B8075] tracking-wider mt-0.5">
                      {CATEGORY_DESCRIPTIONS[category] || 'PRODUCTS IN THIS CATEGORY.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {counts.yes > 0 && (
                      <span className="px-2 py-1 bg-[#7CB69D] text-white text-xs font-medium">
                        {counts.yes}
                      </span>
                    )}
                    {counts.no > 0 && (
                      <span className="px-2 py-1 bg-[#D67B7B] text-white text-xs font-medium">
                        {counts.no} NOT BUILT
                      </span>
                    )}
                    <span className="text-xs text-[#8B8075]">
                      {counts.total} TOTAL
                    </span>
                  </div>
                </div>

                {/* Product Cards - 5 per row */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {products.map(product => {
                    const isBuilt = product.builtInAustralia === 'Y'

                    return (
                      <button
                        key={product.id}
                        onClick={() => onProductSelect(product)}
                        className="group bg-[#E8E4DA] border border-[#D4CFC4] p-3 text-left transition-all duration-200 hover:border-[#4A8BDF] hover:shadow-sm w-full"
                      >
                        {/* Product Image/Icon */}
                        <div className="w-full aspect-square bg-[#D4CFC4] mb-3 flex items-center justify-center overflow-hidden">
                          {product.icon ? (
                            <span className="text-5xl">{product.icon}</span>
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#C4B8A8] to-[#B8A99A]" />
                          )}
                        </div>

                        {/* Product Name - uppercase, bold */}
                        <h3 className="text-xs font-bold text-[#4A3F35] tracking-wider uppercase leading-tight">
                          {product.name}
                        </h3>

                        {/* Status */}
                        <p className="text-[10px] text-[#8B8075] mt-1 tracking-wider uppercase">
                          {isBuilt ? 'BUILT IN AUSTRALIA' : 'NOT BUILT'}
                        </p>

                        {/* CTA Button */}
                        <div className="mt-3">
                          <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#4A8BDF] text-white text-[10px] font-medium tracking-wider group-hover:bg-[#3A7BCF] transition-colors">
                            SEE MORE
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>
            )
          })}

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[#8B8075]">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
