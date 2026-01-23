import { useState, useMemo, useEffect, useRef } from 'react'
import { PRODUCTS, MANUFACTURERS, LINKS } from '@/data/australia-build-database'
import { getTaxonomyByProductId } from '@/data/taxonomy-structure'
import { getCrossProductUsage } from '@/data/cross-product-relationships'
import type { Product } from '@/data/australia-build-database'
import type { TaxonomyItem } from '@/data/taxonomy-structure'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ExternalLink, X, ZoomIn, ZoomOut, Maximize2, ChevronLeft, Network, Map } from 'lucide-react'

interface NodePosition {
  id: string
  x: number
  y: number
  type: 'product' | 'taxonomy'
  data: Product | TaxonomyItem
}

export function ProductExplorerCanvas() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [selectedItem, setSelectedItem] = useState<TaxonomyItem | null>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [showMinimap, setShowMinimap] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const config = {
    nodeWidth: 160,
    nodeHeight: 100,
    horizontalSpacing: 220,
    verticalSpacing: 140,
    padding: 60,
  }

  // Calculate positions for all products or expanded view
  const nodePositions = useMemo((): NodePosition[] => {
    const positions: NodePosition[] = []

    if (!selectedProduct) {
      // Show all products in a grid
      const cols = 4
      PRODUCTS.forEach((product, index) => {
        const row = Math.floor(index / cols)
        const col = index % cols
        positions.push({
          id: product.id,
          x: config.padding + col * config.horizontalSpacing,
          y: config.padding + row * config.verticalSpacing,
          type: 'product',
          data: product,
        })
      })
    } else {
      // Show expanded view with taxonomy if available
      const taxonomy = getTaxonomyByProductId(selectedProduct.id)

      if (taxonomy) {
        const rawMaterials = taxonomy.items.filter(i => i.level === 'raw_material')
        const components = taxonomy.items.filter(i => i.level === 'component')
        const finishedProducts = taxonomy.items.filter(i => i.level === 'finished_product')

        // Position raw materials (leftmost)
        rawMaterials.forEach((item, index) => {
          positions.push({
            id: item.id,
            x: config.padding,
            y: config.padding + index * config.verticalSpacing,
            type: 'taxonomy',
            data: item,
          })
        })

        // Position components (middle)
        components.forEach((item, index) => {
          positions.push({
            id: item.id,
            x: config.padding + config.horizontalSpacing,
            y: config.padding + index * config.verticalSpacing,
            type: 'taxonomy',
            data: item,
          })
        })

        // Position finished products (rightmost)
        finishedProducts.forEach((item, index) => {
          positions.push({
            id: item.id,
            x: config.padding + config.horizontalSpacing * 2,
            y: config.padding + index * config.verticalSpacing,
            type: 'taxonomy',
            data: item,
          })
        })
      } else {
        // No taxonomy, just show the product
        positions.push({
          id: selectedProduct.id,
          x: config.padding + config.horizontalSpacing,
          y: config.padding + config.verticalSpacing,
          type: 'product',
          data: selectedProduct,
        })
      }
    }

    return positions
  }, [selectedProduct])

  const svgDimensions = useMemo(() => {
    if (nodePositions.length === 0) {
      return { width: 800, height: 600 }
    }
    const maxX = Math.max(...nodePositions.map(n => n.x)) + config.nodeWidth + config.padding
    const maxY = Math.max(...nodePositions.map(n => n.y)) + config.nodeHeight + config.padding
    return { width: Math.max(maxX, 800), height: Math.max(maxY, 600) }
  }, [nodePositions])

  const handleNodeClick = (node: NodePosition) => {
    if (node.type === 'product') {
      setSelectedProduct(node.data as Product)
      setSelectedItem(null)
    } else {
      setSelectedItem(node.data as TaxonomyItem)
    }
  }

  const handleBack = () => {
    setSelectedProduct(null)
    setSelectedItem(null)
  }

  const getBuildStatusColor = (status: 'Y' | 'N' | 'MIXED') => {
    switch (status) {
      case 'Y': return { border: '#22c55e', bg: '#dcfce7' }
      case 'N': return { border: '#ef4444', bg: '#fee2e2' }
      case 'MIXED': return { border: '#eab308', bg: '#fef9c3' }
    }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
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

    // Calculate zoom change
    const delta = -e.deltaY * 0.001
    const newZoom = Math.min(Math.max(zoom + delta, 0.1), 3)

    // Adjust pan to zoom toward mouse cursor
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
    const container = containerRef.current
    if (!container) {
      setZoom(newZoom)
      return
    }

    const rect = container.getBoundingClientRect()
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const zoomRatio = newZoom / zoom

    setPan({
      x: centerX - (centerX - pan.x) * zoomRatio,
      y: centerY - (centerY - pan.y) * zoomRatio,
    })
    setZoom(newZoom)
  }

  const zoomOut = () => {
    const newZoom = Math.max(zoom / 1.2, 0.1)
    const container = containerRef.current
    if (!container) {
      setZoom(newZoom)
      return
    }

    const rect = container.getBoundingClientRect()
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const zoomRatio = newZoom / zoom

    setPan({
      x: centerX - (centerX - pan.x) * zoomRatio,
      y: centerY - (centerY - pan.y) * zoomRatio,
    })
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

    // Calculate zoom to fit content with padding
    const zoomX = (rect.width * 0.9) / contentWidth
    const zoomY = (rect.height * 0.9) / contentHeight
    const newZoom = Math.min(zoomX, zoomY, 1)

    // Center the content
    const newPan = {
      x: (rect.width - contentWidth * newZoom) / 2,
      y: (rect.height - contentHeight * newZoom) / 2,
    }

    setZoom(newZoom)
    setPan(newPan)
  }

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      fitToView()
    }
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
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
          e.preventDefault()
          setPan(p => ({ ...p, y: p.y + 50 }))
          break
        case 'ArrowDown':
          e.preventDefault()
          setPan(p => ({ ...p, y: p.y - 50 }))
          break
        case 'ArrowLeft':
          e.preventDefault()
          setPan(p => ({ ...p, x: p.x + 50 }))
          break
        case 'ArrowRight':
          e.preventDefault()
          setPan(p => ({ ...p, x: p.x - 50 }))
          break
        case 'm':
          e.preventDefault()
          setShowMinimap(m => !m)
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [zoom, pan])

  // Get taxonomy for edges
  const taxonomy = selectedProduct ? getTaxonomyByProductId(selectedProduct.id) : null

  // Sidebar data
  const sidebarData = useMemo(() => {
    const item = selectedItem || (selectedProduct && !taxonomy ? selectedProduct : null)
    if (!item) return null

    if ('level' in item) {
      // TaxonomyItem
      const companies = MANUFACTURERS.filter(m => item.companies.includes(m.id))
      const links = LINKS.filter(l => item.articlesLinks.includes(l.id))
      return { item, companies, links, type: 'taxonomy' as const }
    } else {
      // Product
      const companies = item.manufacturers
      const links = LINKS.filter(l => item.articlesLinks.includes(l.id))
      return { item, companies, links, type: 'product' as const }
    }
  }, [selectedItem, selectedProduct, taxonomy])

  return (
    <div className="relative w-full h-[800px] border rounded-lg overflow-hidden bg-gray-50">
      {/* Canvas */}
      <div
        ref={containerRef}
        className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onDoubleClick={handleDoubleClick}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '0 0',
            transition: isDragging ? 'none' : 'transform 0.2s',
          }}
        >
          {/* Draw edges for taxonomy view */}
          {taxonomy && (
            <g>
              {taxonomy.items.map(item =>
                item.dependencies.map(depId => {
                  const sourcePos = nodePositions.find(n => n.id === depId)
                  const targetPos = nodePositions.find(n => n.id === item.id)
                  if (!sourcePos || !targetPos) return null

                  const x1 = sourcePos.x + config.nodeWidth
                  const y1 = sourcePos.y + config.nodeHeight / 2
                  const x2 = targetPos.x
                  const y2 = targetPos.y + config.nodeHeight / 2
                  const midX = (x1 + x2) / 2

                  return (
                    <path
                      key={`${depId}-${item.id}`}
                      d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                      stroke="#94a3b8"
                      strokeWidth="2"
                      fill="none"
                      markerEnd="url(#arrowhead)"
                    />
                  )
                })
              )}
            </g>
          )}

          {/* Arrow marker */}
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
            </marker>
          </defs>

          {/* Draw nodes */}
          <g>
            {nodePositions.map((node) => {
              const { x, y, id } = node
              let colors, icon, name, status

              if (node.type === 'product') {
                const product = node.data as Product
                colors = getBuildStatusColor(product.builtInAustralia)
                icon = product.icon || '📦'
                name = product.name
                status = product.builtInAustralia
              } else {
                const item = node.data as TaxonomyItem
                colors = getBuildStatusColor(item.builtInAustralia)
                icon = item.icon || '📦'
                name = item.name
                status = item.builtInAustralia
              }

              const isSelected = selectedItem?.id === id || (!selectedItem && selectedProduct?.id === id)

              return (
                <g
                  key={id}
                  onClick={() => handleNodeClick(node)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={config.nodeWidth}
                    height={config.nodeHeight}
                    rx="8"
                    fill={colors.bg}
                    stroke={colors.border}
                    strokeWidth={isSelected ? 3 : 2}
                    style={{
                      filter: isSelected
                        ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))'
                        : 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                    }}
                  />
                  <text x={x + config.nodeWidth / 2} y={y + 30} textAnchor="middle" fontSize="28">
                    {icon}
                  </text>
                  <text
                    x={x + config.nodeWidth / 2}
                    y={y + 58}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="600"
                    fill="#1f2937"
                  >
                    {name}
                  </text>
                  <text
                    x={x + config.nodeWidth / 2}
                    y={y + 78}
                    textAnchor="middle"
                    fontSize="10"
                    fill={status === 'Y' ? '#16a34a' : status === 'N' ? '#dc2626' : '#ca8a04'}
                    fontWeight="500"
                  >
                    {status === 'Y' ? 'YES' : status === 'N' ? 'NO' : 'MIXED'}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>
      </div>

      {/* Controls */}
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md space-y-2">
        {selectedProduct && (
          <Button variant="outline" size="sm" onClick={handleBack} className="w-full mb-2">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
        )}
        <div className="text-xs font-semibold mb-2">Controls</div>
        <Button variant="outline" size="sm" onClick={zoomIn} className="w-full" title="Zoom In (+)">
          <ZoomIn className="h-4 w-4 mr-1" />
          <span className="text-xs">Zoom In</span>
        </Button>
        <Button variant="outline" size="sm" onClick={zoomOut} className="w-full" title="Zoom Out (-)">
          <ZoomOut className="h-4 w-4 mr-1" />
          <span className="text-xs">Zoom Out</span>
        </Button>
        <Button variant="outline" size="sm" onClick={fitToView} className="w-full" title="Fit to View (F)">
          <Maximize2 className="h-4 w-4 mr-1" />
          <span className="text-xs">Fit View</span>
        </Button>
        <Button variant="outline" size="sm" onClick={resetView} className="w-full" title="Reset (0)">
          <span className="text-xs">Reset</span>
        </Button>
        <Button
          variant={showMinimap ? "default" : "outline"}
          size="sm"
          onClick={() => setShowMinimap(!showMinimap)}
          className="w-full"
          title="Toggle Minimap (M)"
        >
          <Map className="h-4 w-4 mr-1" />
          <span className="text-xs">Minimap</span>
        </Button>
      </div>

      {/* Legend */}
      {!selectedProduct && (
        <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md">
          <div className="text-xs font-semibold mb-2">Click to explore</div>
          <div className="text-xs text-muted-foreground">
            Click any product to see its supply chain
          </div>
        </div>
      )}

      {selectedProduct && taxonomy && (
        <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md">
          <div className="text-xs font-semibold mb-2">Supply Chain Layers</div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>Raw Materials</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span>Components</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Finished Products</span>
            </div>
          </div>
        </div>
      )}

      {/* Right Sidebar */}
      {sidebarData && (
        <div className="absolute top-0 right-0 w-96 h-full bg-white border-l shadow-xl overflow-y-auto z-10">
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
            <Button variant="ghost" size="sm" onClick={() => setSelectedItem(null)}>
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

            {/* Description or Context */}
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

            {/* Australian Capacity */}
            {sidebarData.type === 'taxonomy' && (sidebarData.item as TaxonomyItem).australianCapacity && (
              <div>
                <h3 className="font-semibold mb-2">🇦🇺 Australian Capacity</h3>
                <p className="text-sm text-gray-700">{(sidebarData.item as TaxonomyItem).australianCapacity}</p>
              </div>
            )}

            {/* Global Context */}
            {sidebarData.type === 'taxonomy' && (sidebarData.item as TaxonomyItem).globalContext && (
              <div>
                <h3 className="font-semibold mb-2">🌍 Global Context</h3>
                <p className="text-sm text-gray-700">{(sidebarData.item as TaxonomyItem).globalContext}</p>
              </div>
            )}

            {/* Cross-Product Usage */}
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
                  <p className="text-xs text-muted-foreground mt-2">
                    This material is shared across multiple product supply chains
                  </p>
                </div>
              )
            })()}

            {/* Companies */}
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

            {/* Links */}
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
      {showMinimap && (
        <div className="absolute bottom-4 left-4 bg-white p-2 rounded-lg shadow-md border-2 border-gray-300">
          <div className="text-xs font-semibold mb-1 px-1">Map</div>
          <svg
            width="200"
            height="150"
            viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
            className="border border-gray-200 rounded"
          >
            {/* Draw all nodes in minimap */}
            <g opacity="0.6">
              {nodePositions.map((node) => {
                const { x, y, id } = node
                let colors
                if (node.type === 'product') {
                  colors = getBuildStatusColor((node.data as Product).builtInAustralia)
                } else {
                  colors = getBuildStatusColor((node.data as TaxonomyItem).builtInAustralia)
                }
                return (
                  <rect
                    key={id}
                    x={x}
                    y={y}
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
            {/* Show viewport rectangle */}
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

      {/* Keyboard Shortcuts Help */}
      <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-md text-xs max-w-xs">
        <div className="font-semibold mb-2">Keyboard Shortcuts</div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-muted-foreground">
          <div><kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">+/-</kbd></div>
          <div>Zoom</div>
          <div><kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">0</kbd></div>
          <div>Reset</div>
          <div><kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">F</kbd></div>
          <div>Fit to view</div>
          <div><kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">M</kbd></div>
          <div>Minimap</div>
          <div><kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">Arrows</kbd></div>
          <div>Pan</div>
        </div>
        <div className="mt-2 pt-2 border-t text-xs text-muted-foreground">
          Mouse wheel to zoom • Drag to pan • Double-click to fit
        </div>
      </div>

      {/* Zoom indicator */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm text-sm font-mono">
        {Math.round(zoom * 100)}%
      </div>
    </div>
  )
}
