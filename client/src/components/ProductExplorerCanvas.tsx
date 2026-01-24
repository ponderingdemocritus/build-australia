import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { PRODUCTS, MANUFACTURERS, LINKS, PRODUCT_CATEGORIES } from '@/data/australia-build-database'
import { getTaxonomyByProductId } from '@/data/taxonomy-structure'
import { getCrossProductUsage } from '@/data/cross-product-relationships'
import type { Product } from '@/data/australia-build-database'
import type { TaxonomyItem } from '@/data/taxonomy-structure'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  ExternalLink, X, ZoomIn, ZoomOut, Maximize2, ChevronLeft, Network, Map,
  ChevronDown, ChevronRight, Search, Filter, HelpCircle, RotateCcw, Grid3X3, Layers
} from 'lucide-react'

interface NodePosition {
  id: string
  x: number
  y: number
  type: 'product' | 'taxonomy'
  data: Product | TaxonomyItem
  animationIndex: number
}

type StatusFilter = 'all' | 'Y' | 'N' | 'MIXED'
type LevelFilter = 'all' | 'raw_material' | 'component' | 'finished_product'

// Category icons mapping
const CATEGORY_ICONS: Record<string, string> = {
  'Space': '🚀',
  'Transport': '🚗',
  'Energy': '⚡',
  'Materials': '🔧',
  'Electronics': '💻',
  'Medical & Biotech': '🏥',
  'Defense': '🛡️',
  'Food & Beverage': '🍎',
  'Machinery & Robotics': '🤖',
  'Consumer Goods': '🛒',
  'Shipbuilding & Marine': '🚢',
  'Aerospace & Aviation': '✈️',
  'Chemicals': '🧪',
  'Textiles & Apparel': '👕',
  'Agriculture': '🌾',
}

export function ProductExplorerCanvas() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [selectedItem, setSelectedItem] = useState<TaxonomyItem | null>(null)
  const [highlightedPath, setHighlightedPath] = useState<Set<string>>(new Set())
  const [highlightedEdges, setHighlightedEdges] = useState<Set<string>>(new Set())
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [showMinimap, setShowMinimap] = useState(false)
  const [showShortcutsModal, setShowShortcutsModal] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [showControlPanel, setShowControlPanel] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const config = {
    nodeWidth: 140,
    nodeHeight: 90,
    horizontalSpacing: 200,
    verticalSpacing: 120,
    padding: 40,
  }

  // Trigger entrance animation on view change
  useEffect(() => {
    setIsAnimating(true)
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current)
    }
    animationTimeoutRef.current = setTimeout(() => {
      setIsAnimating(false)
    }, 800)
    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current)
      }
    }
  }, [selectedProduct])

  // Group products by category
  const productsByCategory = useMemo(() => {
    const grouped: Record<string, Product[]> = {}
    PRODUCT_CATEGORIES.forEach(cat => {
      grouped[cat] = []
    })
    PRODUCTS.forEach(product => {
      if (grouped[product.category]) {
        grouped[product.category].push(product)
      }
    })
    return grouped
  }, [])

  // Calculate category stats
  const categoryStats = useMemo(() => {
    const stats: Record<string, { yes: number; no: number; mixed: number; total: number }> = {}
    PRODUCT_CATEGORIES.forEach(cat => {
      const products = productsByCategory[cat] || []
      stats[cat] = {
        yes: products.filter(p => p.builtInAustralia === 'Y').length,
        no: products.filter(p => p.builtInAustralia === 'N').length,
        mixed: 0, // Products don't have MIXED, only taxonomy items
        total: products.length,
      }
    })
    return stats
  }, [productsByCategory])

  // Filter products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // Status filter
      if (statusFilter !== 'all' && product.builtInAustralia !== statusFilter) return false

      // Category filter
      if (categoryFilter !== 'all' && product.category !== categoryFilter) return false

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
  }, [statusFilter, categoryFilter, searchQuery])

  // Group filtered products by category
  const filteredProductsByCategory = useMemo(() => {
    const grouped: Record<string, Product[]> = {}
    PRODUCT_CATEGORIES.forEach(cat => {
      grouped[cat] = filteredProducts.filter(p => p.category === cat)
    })
    return grouped
  }, [filteredProducts])

  // Calculate positions for taxonomy view
  const nodePositions = useMemo((): NodePosition[] => {
    const positions: NodePosition[] = []
    let animIndex = 0

    if (selectedProduct) {
      const taxonomy = getTaxonomyByProductId(selectedProduct.id)

      if (taxonomy) {
        const rawMaterials = taxonomy.items.filter(i => i.level === 'raw_material')
        const components = taxonomy.items.filter(i => i.level === 'component')
        const finishedProducts = taxonomy.items.filter(i => i.level === 'finished_product')

        rawMaterials.forEach((item, index) => {
          positions.push({
            id: item.id,
            x: config.padding,
            y: config.padding + index * config.verticalSpacing,
            type: 'taxonomy',
            data: item,
            animationIndex: animIndex++,
          })
        })

        components.forEach((item, index) => {
          positions.push({
            id: item.id,
            x: config.padding + config.horizontalSpacing,
            y: config.padding + index * config.verticalSpacing,
            type: 'taxonomy',
            data: item,
            animationIndex: animIndex++,
          })
        })

        finishedProducts.forEach((item, index) => {
          positions.push({
            id: item.id,
            x: config.padding + config.horizontalSpacing * 2,
            y: config.padding + index * config.verticalSpacing,
            type: 'taxonomy',
            data: item,
            animationIndex: animIndex++,
          })
        })
      } else {
        positions.push({
          id: selectedProduct.id,
          x: config.padding + config.horizontalSpacing,
          y: config.padding + config.verticalSpacing,
          type: 'product',
          data: selectedProduct,
          animationIndex: 0,
        })
      }
    }

    return positions
  }, [selectedProduct])

  // Apply filters to taxonomy nodes
  const filteredNodePositions = useMemo(() => {
    if (!selectedProduct) return []

    return nodePositions.filter(node => {
      if (node.type !== 'taxonomy') return true

      const item = node.data as TaxonomyItem
      const status = item.builtInAustralia

      if (statusFilter !== 'all' && status !== statusFilter) return false
      if (levelFilter !== 'all' && item.level !== levelFilter) return false

      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesName = item.name.toLowerCase().includes(query)
        const matchesTerms = item.searchTerms?.some(t => t.toLowerCase().includes(query))
        if (!matchesName && !matchesTerms) return false
      }

      return true
    })
  }, [nodePositions, statusFilter, levelFilter, searchQuery, selectedProduct])

  // Calculate metrics
  const metrics = useMemo(() => {
    if (selectedProduct) {
      const taxonomy = getTaxonomyByProductId(selectedProduct.id)
      const items = taxonomy?.items || []
      return {
        yes: items.filter(i => i.builtInAustralia === 'Y').length,
        no: items.filter(i => i.builtInAustralia === 'N').length,
        mixed: items.filter(i => i.builtInAustralia === 'MIXED').length,
        total: items.length,
      }
    }
    return {
      yes: filteredProducts.filter(p => p.builtInAustralia === 'Y').length,
      no: filteredProducts.filter(p => p.builtInAustralia === 'N').length,
      mixed: 0,
      total: filteredProducts.length,
    }
  }, [selectedProduct, filteredProducts])

  const taxonomy = selectedProduct ? getTaxonomyByProductId(selectedProduct.id) : null

  // Path highlighting logic
  const calculateHighlightedPath = useCallback((nodeId: string) => {
    if (!taxonomy) return

    const pathNodes = new Set<string>()
    const pathEdges = new Set<string>()

    const findUpstream = (id: string) => {
      pathNodes.add(id)
      const item = taxonomy.items.find(i => i.id === id)
      if (item) {
        item.dependencies.forEach(depId => {
          pathEdges.add(`${depId}-${id}`)
          if (!pathNodes.has(depId)) {
            findUpstream(depId)
          }
        })
      }
    }

    const findDownstream = (id: string) => {
      pathNodes.add(id)
      taxonomy.items.forEach(item => {
        if (item.dependencies.includes(id)) {
          pathEdges.add(`${id}-${item.id}`)
          if (!pathNodes.has(item.id)) {
            findDownstream(item.id)
          }
        }
      })
    }

    findUpstream(nodeId)
    findDownstream(nodeId)

    setHighlightedPath(pathNodes)
    setHighlightedEdges(pathEdges)
  }, [taxonomy])

  const clearHighlightedPath = useCallback(() => {
    setHighlightedPath(new Set())
    setHighlightedEdges(new Set())
  }, [])

  const svgDimensions = useMemo(() => {
    if (nodePositions.length === 0) {
      return { width: 800, height: 600 }
    }
    const maxX = Math.max(...nodePositions.map(n => n.x)) + config.nodeWidth + config.padding
    const maxY = Math.max(...nodePositions.map(n => n.y)) + config.nodeHeight + config.padding
    return { width: Math.max(maxX, 800), height: Math.max(maxY, 600) }
  }, [nodePositions])

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product)
    setSelectedItem(null)
    clearHighlightedPath()
  }

  const handleNodeClick = (node: NodePosition, e: React.MouseEvent) => {
    e.stopPropagation()

    if (node.type === 'product') {
      setSelectedProduct(node.data as Product)
      setSelectedItem(null)
      clearHighlightedPath()
    } else {
      const taxonomyItem = node.data as TaxonomyItem
      setSelectedItem(taxonomyItem)
      if (highlightedPath.has(node.id)) {
        clearHighlightedPath()
      } else {
        calculateHighlightedPath(node.id)
      }
    }
  }

  const handleBack = () => {
    setSelectedProduct(null)
    setSelectedItem(null)
    clearHighlightedPath()
    setSearchQuery('')
    setStatusFilter('all')
    setLevelFilter('all')
  }

  const getBuildStatusColor = (status: 'Y' | 'N' | 'MIXED') => {
    switch (status) {
      case 'Y': return { border: '#22c55e', bg: '#dcfce7', glow: 'rgba(34, 197, 94, 0.4)' }
      case 'N': return { border: '#ef4444', bg: '#fee2e2', glow: 'rgba(239, 68, 68, 0.4)' }
      case 'MIXED': return { border: '#eab308', bg: '#fef9c3', glow: 'rgba(234, 179, 8, 0.4)' }
    }
  }

  // Canvas interaction handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === 'svg') {
      setIsDragging(true)
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y })
    }
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const delta = -e.deltaY * 0.001
    const newZoom = Math.min(Math.max(zoom + delta, 0.1), 3)

    const zoomRatio = newZoom / zoom
    const newPan = {
      x: mouseX - (mouseX - pan.x) * zoomRatio,
      y: mouseY - (mouseY - pan.y) * zoomRatio,
    }

    setZoom(newZoom)
    setPan(newPan)
  }

  const zoomIn = () => {
    const newZoom = Math.min(zoom * 1.2, 3)
    setZoom(newZoom)
  }

  const zoomOut = () => {
    const newZoom = Math.max(zoom / 1.2, 0.1)
    setZoom(newZoom)
  }

  const resetView = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const fitToView = () => {
    const container = containerRef.current
    if (!container || nodePositions.length === 0) return

    const rect = container.getBoundingClientRect()
    const contentWidth = svgDimensions.width
    const contentHeight = svgDimensions.height

    const zoomX = (rect.width * 0.9) / contentWidth
    const zoomY = (rect.height * 0.9) / contentHeight
    const newZoom = Math.min(zoomX, zoomY, 1)

    const newPan = {
      x: (rect.width - contentWidth * newZoom) / 2,
      y: (rect.height - contentHeight * newZoom) / 2,
    }

    setZoom(newZoom)
    setPan(newPan)
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      switch (e.key) {
        case '+':
        case '=':
          e.preventDefault()
          zoomIn()
          break
        case '-':
        case '_':
          e.preventDefault()
          zoomOut()
          break
        case '0':
          e.preventDefault()
          resetView()
          break
        case 'f':
          e.preventDefault()
          fitToView()
          break
        case 'ArrowUp':
          if (selectedProduct) {
            e.preventDefault()
            setPan(p => ({ ...p, y: p.y + 50 }))
          }
          break
        case 'ArrowDown':
          if (selectedProduct) {
            e.preventDefault()
            setPan(p => ({ ...p, y: p.y - 50 }))
          }
          break
        case 'ArrowLeft':
          if (selectedProduct) {
            e.preventDefault()
            setPan(p => ({ ...p, x: p.x + 50 }))
          }
          break
        case 'ArrowRight':
          if (selectedProduct) {
            e.preventDefault()
            setPan(p => ({ ...p, x: p.x - 50 }))
          }
          break
        case 'm':
          e.preventDefault()
          setShowMinimap(m => !m)
          break
        case '?':
          e.preventDefault()
          setShowShortcutsModal(s => !s)
          break
        case 'Escape':
          e.preventDefault()
          setShowShortcutsModal(false)
          clearHighlightedPath()
          if (selectedProduct) handleBack()
          break
        case '/':
          if (!showShortcutsModal) {
            e.preventDefault()
            const searchInput = document.getElementById('supply-chain-search')
            searchInput?.focus()
          }
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [zoom, pan, showShortcutsModal, selectedProduct])

  // Sidebar data
  const sidebarData = useMemo(() => {
    const item = selectedItem || (selectedProduct && !taxonomy ? selectedProduct : null)
    if (!item) return null

    if ('level' in item) {
      const companies = MANUFACTURERS.filter(m => item.companies.includes(m.id))
      const links = LINKS.filter(l => item.articlesLinks.includes(l.id))
      return { item, companies, links, type: 'taxonomy' as const }
    } else {
      const companies = item.manufacturers
      const links = LINKS.filter(l => item.articlesLinks.includes(l.id))
      return { item, companies, links, type: 'product' as const }
    }
  }, [selectedItem, selectedProduct, taxonomy])

  const isNodeDimmed = (nodeId: string) => {
    if (highlightedPath.size === 0) return false
    return !highlightedPath.has(nodeId)
  }

  const isEdgeHighlighted = (sourceId: string, targetId: string) => {
    return highlightedEdges.has(`${sourceId}-${targetId}`)
  }

  // Render the grid view (initial view)
  const renderGridView = () => (
    <div className="h-full overflow-y-auto">
      {/* Filter Bar */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b px-6 py-3">
        <div className="flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              id="supply-chain-search"
              type="text"
              placeholder="Search products... (/)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2">
                <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
              </button>
            )}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Status:</span>
            <div className="flex gap-1">
              {(['all', 'Y', 'N'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                    statusFilter === status
                      ? status === 'Y' ? 'bg-green-500 text-white shadow-sm'
                        : status === 'N' ? 'bg-red-500 text-white shadow-sm'
                        : 'bg-gray-800 text-white shadow-sm'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {status === 'all' ? 'All' : status === 'Y' ? 'Built' : 'Not Built'}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 text-sm border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Categories</option>
              {PRODUCT_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid by Category */}
      <div className="p-6 space-y-8">
        {PRODUCT_CATEGORIES.map(category => {
          const products = filteredProductsByCategory[category]
          if (products.length === 0) return null

          const stats = categoryStats[category]

          return (
            <div key={category} className="space-y-4">
              {/* Category Header */}
              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{CATEGORY_ICONS[category] || '📦'}</span>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">{category}</h2>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        {stats.yes} built
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        {stats.no} not built
                      </span>
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {products.length} product{products.length !== 1 ? 's' : ''}
                </Badge>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-3">
                {products.map((product, index) => {
                  const colors = getBuildStatusColor(product.builtInAustralia)
                  const hasTaxonomy = !!getTaxonomyByProductId(product.id)

                  return (
                    <button
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                      className="group relative p-4 rounded-xl border-2 text-left transition-all duration-200 hover:shadow-lg hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary"
                      style={{
                        backgroundColor: colors.bg,
                        borderColor: colors.border,
                        animation: isAnimating
                          ? `fadeSlideIn 0.4s ease-out ${index * 30}ms forwards`
                          : 'none',
                        opacity: isAnimating ? 0 : 1,
                      }}
                    >
                      {/* Taxonomy indicator */}
                      {hasTaxonomy && (
                        <div className="absolute top-2 right-2">
                          <Layers className="w-3.5 h-3.5 text-blue-500" />
                        </div>
                      )}

                      {/* Icon */}
                      <div className="text-2xl mb-2">{product.icon || '📦'}</div>

                      {/* Name */}
                      <div className="font-medium text-sm text-gray-900 leading-tight mb-1">
                        {product.name}
                      </div>

                      {/* Status */}
                      <div
                        className="text-[10px] font-semibold uppercase tracking-wide"
                        style={{ color: product.builtInAustralia === 'Y' ? '#16a34a' : '#dc2626' }}
                      >
                        {product.builtInAustralia === 'Y' ? 'Built in Australia' : 'Not Built'}
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 rounded-xl bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}

        {/* Empty state */}
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Search className="w-12 h-12 mb-4 opacity-30" />
            <p className="text-lg font-medium">No products found</p>
            <p className="text-sm">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  )

  // Render the supply chain view
  const renderSupplyChainView = () => (
    <div
      ref={containerRef}
      className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
          transition: isDragging ? 'none' : 'transform 0.2s ease-out',
        }}
      >
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
          </marker>
          <marker id="arrowhead-highlight" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
          </marker>
          <linearGradient id="edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>
          <linearGradient id="edge-gradient-highlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <filter id="search-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {taxonomy && (
          <g>
            {taxonomy.items.map(item =>
              item.dependencies.map(depId => {
                const sourcePos = nodePositions.find(n => n.id === depId)
                const targetPos = nodePositions.find(n => n.id === item.id)
                if (!sourcePos || !targetPos) return null

                const isHighlighted = isEdgeHighlighted(depId, item.id)
                const isDimmed = highlightedPath.size > 0 && !isHighlighted

                const x1 = sourcePos.x + config.nodeWidth
                const y1 = sourcePos.y + config.nodeHeight / 2
                const x2 = targetPos.x
                const y2 = targetPos.y + config.nodeHeight / 2
                const midX = (x1 + x2) / 2

                return (
                  <g key={`${depId}-${item.id}`}>
                    <path
                      d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                      stroke={isHighlighted ? 'url(#edge-gradient-highlight)' : 'url(#edge-gradient)'}
                      strokeWidth={isHighlighted ? 3 : 2}
                      fill="none"
                      opacity={isDimmed ? 0.2 : 1}
                      markerEnd={isHighlighted ? 'url(#arrowhead-highlight)' : 'url(#arrowhead)'}
                      style={{ transition: 'opacity 0.3s ease, stroke-width 0.3s ease' }}
                    />
                    {isHighlighted && (
                      <path
                        d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                        stroke="#3b82f6"
                        strokeWidth={3}
                        fill="none"
                        strokeDasharray="8 8"
                        style={{ animation: 'dash 1s linear infinite' }}
                      />
                    )}
                  </g>
                )
              })
            )}
          </g>
        )}

        {/* Nodes */}
        <g>
          {filteredNodePositions.map((node) => {
            const { x, y, id, animationIndex } = node
            const item = node.data as TaxonomyItem
            const colors = getBuildStatusColor(item.builtInAustralia)
            const isSelected = selectedItem?.id === id
            const isDimmed = isNodeDimmed(id)
            const isInPath = highlightedPath.has(id)

            return (
              <g
                key={id}
                onClick={(e) => handleNodeClick(node, e)}
                style={{
                  cursor: 'pointer',
                  opacity: isDimmed ? 0.3 : 1,
                  transition: 'opacity 0.3s ease',
                  animation: isAnimating
                    ? `fadeSlideIn 0.4s ease-out ${animationIndex * 50}ms forwards`
                    : 'none',
                }}
                className="node-group"
              >
                <rect
                  x={x}
                  y={y}
                  width={config.nodeWidth}
                  height={config.nodeHeight}
                  rx="8"
                  fill={colors.bg}
                  stroke={isInPath ? '#3b82f6' : colors.border}
                  strokeWidth={isSelected || isInPath ? 3 : 2}
                  className="node-rect"
                />
                <text x={x + config.nodeWidth / 2} y={y + 28} textAnchor="middle" fontSize="24">
                  {item.icon || '📦'}
                </text>
                <text
                  x={x + config.nodeWidth / 2}
                  y={y + 52}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#1f2937"
                >
                  {item.name.length > 14 ? item.name.slice(0, 12) + '...' : item.name}
                </text>
                <text
                  x={x + config.nodeWidth / 2}
                  y={y + 70}
                  textAnchor="middle"
                  fontSize="9"
                  fill={item.builtInAustralia === 'Y' ? '#16a34a' : item.builtInAustralia === 'N' ? '#dc2626' : '#ca8a04'}
                  fontWeight="500"
                >
                  {item.builtInAustralia === 'Y' ? 'YES' : item.builtInAustralia === 'N' ? 'NO' : 'MIXED'}
                </text>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )

  return (
    <div className="relative w-full h-[calc(100vh-200px)] min-h-[600px] border rounded-lg overflow-hidden bg-gray-50">
      {/* Metrics Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-sm border-b px-4 py-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {selectedProduct && (
              <Button variant="ghost" size="sm" onClick={handleBack} className="gap-1.5">
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
            )}
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                <span className="font-semibold text-green-700">{metrics.yes}</span>
                <span className="text-muted-foreground">Built</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                <span className="font-semibold text-red-700">{metrics.no}</span>
                <span className="text-muted-foreground">Not Built</span>
              </div>
              {metrics.mixed > 0 && (
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                  <span className="font-semibold text-yellow-700">{metrics.mixed}</span>
                  <span className="text-muted-foreground">Mixed</span>
                </div>
              )}
              <div className="text-muted-foreground border-l pl-4">
                <span className="font-semibold text-foreground">{metrics.total}</span> total
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {selectedProduct && (
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedProduct.icon}</span>
                <span className="font-medium">{selectedProduct.name}</span>
              </div>
            )}
            {selectedProduct && (
              <span className="font-mono text-sm text-muted-foreground bg-gray-100 px-2 py-0.5 rounded">
                {Math.round(zoom * 100)}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-12 h-full">
        {selectedProduct ? renderSupplyChainView() : renderGridView()}
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -16;
          }
        }
        .node-group:hover .node-rect {
          filter: drop-shadow(0 4px 8px rgba(0,0,0,0.15));
        }
      `}</style>

      {/* Supply Chain View Controls */}
      {selectedProduct && (
        <div className="absolute top-16 left-4 bg-white rounded-lg shadow-lg p-3 space-y-2 z-10">
          <div className="text-xs font-semibold text-muted-foreground mb-2">View</div>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" onClick={zoomIn} title="Zoom In (+)">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={zoomOut} title="Zoom Out (-)">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={fitToView} title="Fit (F)">
              <Maximize2 className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={resetView} title="Reset (0)">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          <div className="pt-2 border-t">
            <div className="text-xs font-semibold text-muted-foreground mb-2">Filter</div>
            <div className="flex flex-wrap gap-1">
              {(['all', 'Y', 'N', 'MIXED'] as StatusFilter[]).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-2 py-1 text-xs rounded-full transition-colors ${
                    statusFilter === status
                      ? status === 'Y' ? 'bg-green-500 text-white'
                        : status === 'N' ? 'bg-red-500 text-white'
                        : status === 'MIXED' ? 'bg-yellow-500 text-white'
                        : 'bg-primary text-primary-foreground'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {status === 'all' ? 'All' : status === 'Y' ? 'Yes' : status === 'N' ? 'No' : 'Mix'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Supply Chain Legend */}
      {selectedProduct && taxonomy && (
        <div className="absolute top-16 right-4 bg-white p-3 rounded-lg shadow-md z-10">
          <div className="text-xs font-semibold mb-2">Supply Chain</div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-12 h-1 bg-gradient-to-r from-gray-300 to-gray-500 rounded"></div>
              <span>Raw → Components → Final</span>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t text-xs text-muted-foreground">
            Click node to trace path
          </div>
        </div>
      )}

      {/* Right Sidebar */}
      {sidebarData && (
        <div className="absolute top-0 right-0 w-96 h-full bg-white border-l shadow-xl overflow-y-auto z-20">
          <div className="sticky top-0 bg-white border-b p-4 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{sidebarData.type === 'taxonomy' ? (sidebarData.item as TaxonomyItem).icon : (sidebarData.item as Product).icon}</span>
              <div>
                <h2 className="text-xl font-bold">
                  {sidebarData.type === 'taxonomy' ? (sidebarData.item as TaxonomyItem).name : (sidebarData.item as Product).name}
                </h2>
                <p className="text-sm text-muted-foreground capitalize">
                  {sidebarData.type === 'taxonomy' ? (sidebarData.item as TaxonomyItem).level.replace('_', ' ') : (sidebarData.item as Product).category}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => { setSelectedItem(null); clearHighlightedPath(); }}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="p-4 space-y-6">
            {/* Build Status */}
            <div>
              <h3 className="font-semibold mb-2">Built in Australia?</h3>
              <Badge className={
                (sidebarData.type === 'taxonomy' ? (sidebarData.item as TaxonomyItem).builtInAustralia : (sidebarData.item as Product).builtInAustralia) === 'Y'
                  ? 'bg-green-100 text-green-800'
                  : (sidebarData.type === 'taxonomy' ? (sidebarData.item as TaxonomyItem).builtInAustralia : (sidebarData.item as Product).builtInAustralia) === 'N'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-yellow-100 text-yellow-800'
              }>
                {(sidebarData.type === 'taxonomy' ? (sidebarData.item as TaxonomyItem).builtInAustralia : (sidebarData.item as Product).builtInAustralia) === 'Y' ? 'YES' :
                 (sidebarData.type === 'taxonomy' ? (sidebarData.item as TaxonomyItem).builtInAustralia : (sidebarData.item as Product).builtInAustralia) === 'N' ? 'NO' : 'MIXED'}
              </Badge>
            </div>

            {sidebarData.type === 'taxonomy' && (sidebarData.item as TaxonomyItem).description && (
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-sm text-gray-700">{(sidebarData.item as TaxonomyItem).description}</p>
              </div>
            )}

            {sidebarData.type === 'product' && (sidebarData.item as Product).whyNot && (
              <div>
                <h3 className="font-semibold mb-2">Context</h3>
                <p className="text-sm text-gray-700">{(sidebarData.item as Product).whyNot}</p>
              </div>
            )}

            {sidebarData.type === 'taxonomy' && (sidebarData.item as TaxonomyItem).australianCapacity && (
              <div>
                <h3 className="font-semibold mb-2">Australian Capacity</h3>
                <p className="text-sm text-gray-700">{(sidebarData.item as TaxonomyItem).australianCapacity}</p>
              </div>
            )}

            {sidebarData.type === 'taxonomy' && (sidebarData.item as TaxonomyItem).globalContext && (
              <div>
                <h3 className="font-semibold mb-2">Global Context</h3>
                <p className="text-sm text-gray-700">{(sidebarData.item as TaxonomyItem).globalContext}</p>
              </div>
            )}

            {sidebarData.type === 'taxonomy' && selectedProduct && (() => {
              const crossProducts = getCrossProductUsage((sidebarData.item as TaxonomyItem).id, selectedProduct.id)
              return crossProducts.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Network className="h-4 w-4" />
                    Also Used In
                  </h3>
                  <div className="space-y-2">
                    {crossProducts.map((cp) => (
                      <div key={`${cp.productId}-${cp.itemId}`} className="p-2 bg-blue-50 border border-blue-200 rounded text-sm">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-blue-900">{cp.productName}</div>
                            <div className="text-xs text-blue-700">{cp.itemName}</div>
                          </div>
                          <Badge className={
                            cp.builtInAustralia === 'Y'
                              ? 'bg-green-100 text-green-800 text-xs'
                              : cp.builtInAustralia === 'N'
                              ? 'bg-red-100 text-red-800 text-xs'
                              : 'bg-yellow-100 text-yellow-800 text-xs'
                          }>
                            {cp.builtInAustralia === 'Y' ? 'YES' : cp.builtInAustralia === 'N' ? 'NO' : 'MIXED'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}

            {sidebarData.companies.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Companies ({sidebarData.companies.length})</h3>
                <div className="space-y-3">
                  {sidebarData.companies.map((company) => (
                    <Card key={company.id} className="bg-gray-50">
                      <CardHeader className="p-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-sm">{company.name}</CardTitle>
                            {company.location && (
                              <CardDescription className="text-xs">📍 {company.location}</CardDescription>
                            )}
                          </div>
                          <a
                            href={company.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:text-primary/80"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {sidebarData.links.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Related Links ({sidebarData.links.length})</h3>
                <div className="space-y-3">
                  {sidebarData.links.map((link) => (
                    <Card key={link.id} className="bg-gray-50">
                      <CardHeader className="p-3">
                        <div className="text-xs text-muted-foreground mb-1">{link.type}</div>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:text-primary/80 underline font-medium"
                        >
                          {link.title}
                        </a>
                        {link.note && <p className="text-xs text-muted-foreground mt-1">{link.note}</p>}
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Minimap */}
      {showMinimap && selectedProduct && (
        <div className="absolute bottom-4 left-4 bg-white p-2 rounded-lg shadow-md border z-10">
          <svg
            width="180"
            height="120"
            viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
            className="border border-gray-200 rounded"
          >
            <g opacity="0.6">
              {nodePositions.map((node) => {
                const colors = getBuildStatusColor((node.data as TaxonomyItem).builtInAustralia)
                return (
                  <rect
                    key={node.id}
                    x={node.x}
                    y={node.y}
                    width={config.nodeWidth}
                    height={config.nodeHeight}
                    rx="4"
                    fill={colors.bg}
                    stroke={colors.border}
                    strokeWidth="1"
                  />
                )
              })}
            </g>
            {containerRef.current && (
              <rect
                x={-pan.x / zoom}
                y={-pan.y / zoom}
                width={containerRef.current.clientWidth / zoom}
                height={containerRef.current.clientHeight / zoom}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                rx="4"
              />
            )}
          </svg>
        </div>
      )}

      {/* Keyboard Shortcut Hint */}
      <div className="absolute bottom-4 right-4 z-10">
        <button
          onClick={() => setShowShortcutsModal(true)}
          className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm text-xs text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <kbd className="px-1 py-0.5 bg-gray-100 rounded text-[10px] font-mono">?</kbd>
        </button>
      </div>

      {/* Keyboard Shortcuts Modal */}
      {showShortcutsModal && (
        <div
          className="absolute inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowShortcutsModal(false)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Keyboard Shortcuts</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowShortcutsModal(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Search</span>
                <kbd className="px-2 py-0.5 bg-gray-100 rounded font-mono text-xs">/</kbd>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Zoom in/out</span>
                <div className="space-x-1">
                  <kbd className="px-2 py-0.5 bg-gray-100 rounded font-mono text-xs">+</kbd>
                  <kbd className="px-2 py-0.5 bg-gray-100 rounded font-mono text-xs">-</kbd>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fit to view</span>
                <kbd className="px-2 py-0.5 bg-gray-100 rounded font-mono text-xs">F</kbd>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reset view</span>
                <kbd className="px-2 py-0.5 bg-gray-100 rounded font-mono text-xs">0</kbd>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Toggle minimap</span>
                <kbd className="px-2 py-0.5 bg-gray-100 rounded font-mono text-xs">M</kbd>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Back / Close</span>
                <kbd className="px-2 py-0.5 bg-gray-100 rounded font-mono text-xs">Esc</kbd>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t text-xs text-muted-foreground">
              Scroll to zoom • Drag to pan
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
