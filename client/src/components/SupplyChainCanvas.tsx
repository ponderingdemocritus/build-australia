import { useState, useMemo, useEffect, useRef } from 'react'
import type {
  Manufacturer,
  ProductTaxonomy,
  SharedMaterial,
  SourceLink,
  TaxonomyItem,
} from '@/api/whatAustraliaBuilds'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ExternalLink, X, ZoomIn, ZoomOut, Maximize2, Network, Map } from 'lucide-react'

interface SupplyChainCanvasProps {
  taxonomy: ProductTaxonomy
  manufacturers: Manufacturer[]
  links: SourceLink[]
  crossProductMaterials: SharedMaterial[]
}

interface NodePosition {
  id: string
  x: number
  y: number
  item: TaxonomyItem
}

export function SupplyChainCanvas({
  taxonomy,
  manufacturers,
  links,
  crossProductMaterials,
}: SupplyChainCanvasProps) {
  const [selectedItem, setSelectedItem] = useState<TaxonomyItem | null>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [showMinimap, setShowMinimap] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Layout configuration
  const config = {
    nodeWidth: 180,
    nodeHeight: 80,
    horizontalSpacing: 250,
    verticalSpacing: 120,
    padding: 50,
  }

  // Calculate node positions
  const nodePositions = useMemo((): NodePosition[] => {
    const positions: NodePosition[] = []

    const rawMaterials = taxonomy.items.filter(i => i.level === 'raw_material')
    const components = taxonomy.items.filter(i => i.level === 'component')
    const finishedProducts = taxonomy.items.filter(i => i.level === 'finished_product')

    // Position raw materials (leftmost)
    rawMaterials.forEach((item, index) => {
      positions.push({
        id: item.id,
        x: config.padding,
        y: config.padding + index * config.verticalSpacing,
        item,
      })
    })

    // Position components (middle)
    components.forEach((item, index) => {
      positions.push({
        id: item.id,
        x: config.padding + config.horizontalSpacing,
        y: config.padding + index * config.verticalSpacing,
        item,
      })
    })

    // Position finished products (rightmost)
    finishedProducts.forEach((item, index) => {
      positions.push({
        id: item.id,
        x: config.padding + config.horizontalSpacing * 2,
        y: config.padding + index * config.verticalSpacing,
        item,
      })
    })

    return positions
  }, [taxonomy])

  // Calculate SVG dimensions
  const svgDimensions = useMemo(() => {
    const maxX = Math.max(...nodePositions.map(n => n.x)) + config.nodeWidth + config.padding
    const maxY = Math.max(...nodePositions.map(n => n.y)) + config.nodeHeight + config.padding
    return { width: maxX, height: maxY }
  }, [nodePositions])

  // Get related companies and links
  const relatedCompanies = useMemo(() => {
    if (!selectedItem) return []
    return manufacturers.filter(m => selectedItem.companies.includes(m.id))
  }, [manufacturers, selectedItem])

  const relatedLinks = useMemo(() => {
    if (!selectedItem) return []
    return links.filter(l => selectedItem.articlesLinks.includes(l.id))
  }, [links, selectedItem])

  const getBuildStatusColor = (status: TaxonomyItem['builtInAustralia']) => {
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
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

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
          {/* Draw edges */}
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

          {/* Arrow marker definition */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#94a3b8" />
            </marker>
          </defs>

          {/* Draw nodes */}
          <g>
            {nodePositions.map(({ id, x, y, item }) => {
              const colors = getBuildStatusColor(item.builtInAustralia)
              const isSelected = selectedItem?.id === id

              return (
                <g
                  key={id}
                  onClick={() => setSelectedItem(item)}
                  className="cursor-pointer"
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
                      filter: isSelected ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                      transition: 'all 0.2s',
                    }}
                  />
                  <text
                    x={x + config.nodeWidth / 2}
                    y={y + 25}
                    textAnchor="middle"
                    fontSize="24"
                  >
                    {item.icon}
                  </text>
                  <text
                    x={x + config.nodeWidth / 2}
                    y={y + 48}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill="#1f2937"
                  >
                    {item.name}
                  </text>
                  <text
                    x={x + config.nodeWidth / 2}
                    y={y + 65}
                    textAnchor="middle"
                    fontSize="11"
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

      {/* Controls */}
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md space-y-2">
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

      {/* Right Sidebar */}
      {selectedItem && (
        <div className="absolute top-0 right-0 w-96 h-full bg-white border-l shadow-xl overflow-y-auto z-10">
          <div className="sticky top-0 bg-white border-b p-4 flex items-start justify-between">
            <div className="flex items-center gap-3">
              {selectedItem.icon && <span className="text-3xl">{selectedItem.icon}</span>}
              <div>
                <h2 className="text-xl font-bold">{selectedItem.name}</h2>
                <p className="text-sm text-muted-foreground capitalize">
                  {selectedItem.level.replace('_', ' ')}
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
                selectedItem.builtInAustralia === 'Y'
                  ? 'bg-green-100 text-green-800'
                  : selectedItem.builtInAustralia === 'N'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-yellow-100 text-yellow-800'
              }>
                {selectedItem.builtInAustralia === 'Y' ? 'YES' : selectedItem.builtInAustralia === 'N' ? 'NO' : 'MIXED'}
              </Badge>
            </div>

            {/* Description */}
            {selectedItem.description && (
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-sm text-gray-700">{selectedItem.description}</p>
              </div>
            )}

            {/* Australian Capacity */}
            {selectedItem.australianCapacity && (
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  🇦🇺 Australian Capacity
                </h3>
                <p className="text-sm text-gray-700">{selectedItem.australianCapacity}</p>
              </div>
            )}

            {/* Global Context */}
            {selectedItem.globalContext && (
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  🌍 Global Context
                </h3>
                <p className="text-sm text-gray-700">{selectedItem.globalContext}</p>
              </div>
            )}

            {/* Dependencies */}
            {selectedItem.dependencies.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Depends On</h3>
                <div className="space-y-2">
                  {selectedItem.dependencies.map(depId => {
                    const depItem = taxonomy.items.find(i => i.id === depId)
                    return depItem && (
                      <div key={depId} className="text-sm flex items-center gap-2 p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100" onClick={() => setSelectedItem(depItem)}>
                        {depItem.icon} {depItem.name}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Enables */}
            {selectedItem.enables.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Enables</h3>
                <div className="space-y-2">
                  {selectedItem.enables.map(enableId => {
                    const enableItem = taxonomy.items.find(i => i.id === enableId)
                    return enableItem && (
                      <div key={enableId} className="text-sm flex items-center gap-2 p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100" onClick={() => setSelectedItem(enableItem)}>
                        {enableItem.icon} {enableItem.name}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Cross-Product Usage */}
            {(() => {
              const crossProducts = crossProductMaterials
                .filter(material => material.itemId === selectedItem.id)
                .flatMap(material =>
                  material.usedIn
                    .filter(usage => usage.productId !== taxonomy.productId)
                    .map(usage => ({ ...usage, itemId: material.itemId, itemName: material.itemName })),
                )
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
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            {cp.level.replace('_', ' ')}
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
            {relatedCompanies.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Companies ({relatedCompanies.length})</h3>
                <div className="space-y-3">
                  {relatedCompanies.map((company) => (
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
            {relatedLinks.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Related Links ({relatedLinks.length})</h3>
                <div className="space-y-3">
                  {relatedLinks.map((link) => (
                    <Card key={link.id} className="bg-gray-50">
                      <CardHeader className="p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="text-xs text-muted-foreground mb-1">{link.type}</div>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-primary hover:text-primary/80 underline font-medium"
                            >
                              {link.title}
                            </a>
                            {link.note && (
                              <p className="text-xs text-muted-foreground mt-1">{link.note}</p>
                            )}
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Last Verified */}
            <div className="text-xs text-muted-foreground pt-4 border-t">
              Last verified: {selectedItem.lastVerified}
            </div>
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
              {nodePositions.map(({ id, x, y, item }) => {
                const colors = getBuildStatusColor(item.builtInAustralia)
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
