import { useState, useMemo, useRef } from 'react'
import { MANUFACTURERS, LINKS } from '@/data/australia-build-database'
import { getTaxonomyByProductId } from '@/data/taxonomy-structure'
import type { Product } from '@/data/australia-build-database'
import type { TaxonomyItem } from '@/data/taxonomy-structure'
import { 
  ChevronLeft, X, ExternalLink, Search, Maximize2, 
  Minimize2, RotateCcw
} from 'lucide-react'

interface ProductDetailViewProps {
  product: Product
  onBack: () => void
  onShowSupplyChainGraph: () => void
}

export function ProductDetailView({ product, onBack, onShowSupplyChainGraph }: ProductDetailViewProps) {
  const [selectedItem, setSelectedItem] = useState<TaxonomyItem | null>(null)
  const [statusFilter, setStatusFilter] = useState<'all' | 'Y' | 'N' | 'MIXED'>('all')
  const containerRef = useRef<HTMLDivElement>(null)

  const taxonomy = useMemo(() => {
    return getTaxonomyByProductId(product.id)
  }, [product.id])

  const allItems = useMemo(() => {
    return taxonomy?.items || []
  }, [taxonomy])

  const rawMaterials = useMemo(() => {
    return allItems.filter(item => item.level === 'raw_material')
  }, [allItems])

  const components = useMemo(() => {
    return allItems.filter(item => item.level === 'component')
  }, [allItems])

  const finishedProducts = useMemo(() => {
    return allItems.filter(item => item.level === 'finished_product')
  }, [allItems])

  // Stats
  const stats = useMemo(() => {
    const yes = allItems.filter(i => i.builtInAustralia === 'Y').length
    const no = allItems.filter(i => i.builtInAustralia === 'N').length
    const mixed = allItems.filter(i => i.builtInAustralia === 'MIXED').length
    return { yes, no, mixed, total: allItems.length }
  }, [allItems])

  // Filter items based on status
  const filteredItems = useMemo(() => {
    if (statusFilter === 'all') return allItems
    return allItems.filter(item => item.builtInAustralia === statusFilter)
  }, [allItems, statusFilter])

  const companies = useMemo(() => {
    return MANUFACTURERS.filter(m => product.companies.includes(m.id))
  }, [product])

  const links = useMemo(() => {
    return LINKS.filter(l => product.articlesLinks.includes(l.id))
  }, [product])

  // Build dependency connections for SVG lines
  const connections = useMemo(() => {
    const conns: Array<{from: TaxonomyItem; to: TaxonomyItem}> = []
    allItems.forEach(item => {
      item.dependencies.forEach(depId => {
        const dep = allItems.find(i => i.id === depId)
        if (dep) {
          conns.push({from: dep, to: item})
        }
      })
    })
    return conns
  }, [allItems])

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3]">
      {/* Hero Section */}
      <div className="border-b border-[#E5E1D8] bg-[#FAF8F3]">
        <div className="max-w-[1400px] mx-auto px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <h1 className="text-5xl font-bold text-[#4A3F35] leading-[1.1] tracking-tight">
                What can<br />Australia build?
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

      {/* Header Bar */}
      <div className="border-b border-[#E5E1D8] bg-[#FAF8F3]">
        <div className="max-w-[1400px] mx-auto px-8 py-3">
          <div className="flex items-center justify-between">
            {/* Back Button */}
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-sm text-[#5C5248] hover:text-[#4A3F35] transition-colors tracking-wider"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>BACK</span>
            </button>

            {/* Stats */}
            <div className="flex items-center gap-2">
              {product.builtInAustralia === 'N' ? (
                <span className="px-3 py-1.5 bg-[#D67B7B] text-white text-sm font-medium">
                  NOT BUILT HERE
                </span>
              ) : (
                <>
                  {stats.yes > 0 && (
                    <span className="px-3 py-1.5 bg-[#7CB69D] text-white text-sm font-medium">
                      {stats.yes} BUILT
                    </span>
                  )}
                  {stats.no > 0 && (
                    <span className="px-3 py-1.5 bg-[#D67B7B] text-white text-sm font-medium">
                      {stats.no} NOT BUILT
                    </span>
                  )}
                  {stats.mixed > 0 && (
                    <span className="px-3 py-1.5 bg-[#D4A84B] text-white text-sm font-medium">
                      {stats.mixed} MIXED
                    </span>
                  )}
                  <span className="text-sm text-[#8B8075] ml-2">
                    {stats.total} TOTAL
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side - Supply Chain Visualization */}
        <div ref={containerRef} className="flex-1 overflow-auto p-8 relative">
          {taxonomy ? (
            <div className="relative min-h-[600px]">
              {/* SVG Layer for dotted lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex: 1}}>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#B8A99A" />
                  </marker>
                </defs>
                {/* Draw connections as dotted Bezier curves */}
                {connections.map((conn, idx) => {
                  // Find positions (simplified - in real app, calculate from DOM)
                  const fromEl = document.getElementById(`card-${conn.from.id}`)
                  const toEl = document.getElementById(`card-${conn.to.id}`)
                  if (!fromEl || !toEl || !containerRef.current) return null
                  
                  const containerRect = containerRef.current.getBoundingClientRect()
                  const fromRect = fromEl.getBoundingClientRect()
                  const toRect = toEl.getBoundingClientRect()
                  
                  const x1 = fromRect.right - containerRect.left
                  const y1 = fromRect.top + fromRect.height / 2 - containerRect.top
                  const x2 = toRect.left - containerRect.left
                  const y2 = toRect.top + toRect.height / 2 - containerRect.top
                  
                  const midX = (x1 + x2) / 2
                  
                  return (
                    <path
                      key={idx}
                      d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke="#B8A99A"
                      strokeWidth="1"
                      strokeDasharray="4 2"
                      markerEnd="url(#arrowhead)"
                    />
                  )
                })}
              </svg>

              {/* Cards Layer */}
              <div className="relative" style={{zIndex: 2}}>
                {/* Column Headers */}
                <div className="flex gap-12 mb-4">
                  <div className="w-[180px] text-center">
                    <span className="text-xs font-bold text-[#8B8075] tracking-widest uppercase border-b-2 border-[#D4A84B] pb-1">
                      Raw Materials
                    </span>
                  </div>
                  <div className="w-[180px] text-center">
                    <span className="text-xs font-bold text-[#8B8075] tracking-widest uppercase border-b-2 border-[#4A8BDF] pb-1">
                      Components
                    </span>
                  </div>
                  <div className="w-[180px] text-center">
                    <span className="text-xs font-bold text-[#8B8075] tracking-widest uppercase border-b-2 border-[#7CB69D] pb-1">
                      Final Product
                    </span>
                  </div>
                </div>

                <div className="flex gap-12">
                  {/* Column 1: Raw Materials - Yellow/olive tint */}
                  <div className="w-[180px] space-y-3">
                    {rawMaterials.map(material => (
                      <SupplyChainCard 
                        key={material.id} 
                        id={`card-${material.id}`}
                        item={material}
                        level="raw"
                        isSelected={selectedItem?.id === material.id}
                        onClick={() => setSelectedItem(selectedItem?.id === material.id ? null : material)}
                      />
                    ))}
                  </div>

                  {/* Column 2: Components - Blue tint */}
                  <div className="w-[180px] space-y-3">
                    {components.map(component => (
                      <SupplyChainCard 
                        key={component.id} 
                        id={`card-${component.id}`}
                        item={component}
                        level="component"
                        isSelected={selectedItem?.id === component.id}
                        onClick={() => setSelectedItem(selectedItem?.id === component.id ? null : component)}
                      />
                    ))}
                  </div>

                  {/* Column 3: Finished Products - Green tint */}
                  <div className="w-[180px] space-y-3">
                    {finishedProducts.map(fp => (
                      <SupplyChainCard 
                        key={fp.id} 
                        id={`card-${fp.id}`}
                        item={fp}
                        level="finished"
                        isSelected={selectedItem?.id === fp.id}
                        onClick={() => setSelectedItem(selectedItem?.id === fp.id ? null : fp)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : product.builtInAustralia === 'N' ? (
            <div className="max-w-[700px] mx-auto py-12 px-4">
              {/* Not Built Banner */}
              <div className="bg-[#D67B7B]/10 border border-[#D67B7B]/30 p-6 mb-8">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{product.icon || '❌'}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-[#4A3F35] mb-2">{product.name}</h2>
                    <span className="inline-block px-3 py-1 bg-[#D67B7B] text-white text-sm font-medium tracking-wider mb-4">
                      NOT BUILT IN AUSTRALIA
                    </span>
                    {product.whyNot && (
                      <p className="text-[#5C5248] leading-relaxed mt-3">{product.whyNot}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* What It Would Take */}
              <div className="border border-[#E5E1D8] bg-white p-6">
                <h3 className="text-sm font-bold text-[#8B8075] tracking-widest uppercase mb-4">
                  Supply Chain Overview
                </h3>
                <p className="text-sm text-[#5C5248] mb-4">
                  Detailed supply chain data is available for products currently manufactured in Australia.
                  This product is not currently produced domestically.
                </p>
                <div className="flex items-center gap-3 py-3 border-t border-[#E5E1D8]">
                  <span className="px-3 py-1.5 border border-dashed border-[#D4CFC4] text-xs text-[#8B8075]">RAW MATERIALS</span>
                  <span className="text-[#B8A99A]">→</span>
                  <span className="px-3 py-1.5 border border-dashed border-[#D4CFC4] text-xs text-[#8B8075]">COMPONENTS</span>
                  <span className="text-[#B8A99A]">→</span>
                  <span className="px-3 py-1.5 border border-dashed border-[#D4CFC4] text-xs text-[#8B8075]">FINISHED PRODUCT</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-[#8B8075]">Supply chain data is being compiled for this product.</p>
            </div>
          )}

          {/* Bottom Toolbar */}
          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center gap-1 border border-[#D4CFC4] bg-white px-3 py-2">
              <span className="text-xs font-medium text-[#8B8075] tracking-wider mr-2">VIEW</span>
              <button className="p-1 hover:bg-[#E8E4DA] transition-colors border border-[#D4CFC4]">
                <Search className="w-4 h-4 text-[#5C5248]" />
              </button>
              <button className="p-1 hover:bg-[#E8E4DA] transition-colors border border-[#D4CFC4]">
                <Maximize2 className="w-4 h-4 text-[#5C5248]" />
              </button>
              <button 
                onClick={onShowSupplyChainGraph}
                className="p-1 hover:bg-[#E8E4DA] transition-colors border border-[#D4CFC4]"
              >
                <RotateCcw className="w-4 h-4 text-[#5C5248]" />
              </button>
            </div>

            <div className="flex items-center gap-1 border border-[#D4CFC4] bg-white px-3 py-2">
              <span className="text-xs font-medium text-[#8B8075] tracking-wider mr-2">FILTER</span>
              {(['all', 'Y', 'N', 'MIXED'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-2 py-1 text-xs font-medium transition-colors border border-[#D4CFC4] ${
                    statusFilter === status
                      ? 'bg-[#E5E1D8] text-[#4A3F35]'
                      : 'text-[#8B8075] hover:text-[#4A3F35]'
                  }`}
                >
                  {status === 'all' ? 'ALL' : status === 'Y' ? 'YES' : status === 'N' ? 'NO' : 'MIX'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-[320px] border-l border-[#E5E1D8] bg-[#FAF8F3] p-6">
          {/* Supply Chain Flow */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-[#4A3F35] mb-4">Supply Chain</h3>
            <div className="flex items-center gap-2 text-sm">
              <span className="px-3 py-1 border border-[#D4CFC4] text-[#5C5248]">RAW</span>
              <span className="text-[#8B8075]">→</span>
              <span className="px-3 py-1 border border-[#D4CFC4] text-[#5C5248]">COMPONENTS</span>
              <span className="text-[#8B8075]">→</span>
              <span className="px-3 py-1 border border-[#D4CFC4] text-[#5C5248]">FINAL</span>
            </div>
            <p className="text-xs text-[#8B8075] mt-4 tracking-wider">
              CLICK NODE TO TRACE PATH
            </p>
          </div>

          {/* Selected Item Details */}
          {selectedItem && (
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#E8E4DA] flex items-center justify-center text-2xl">
                    {selectedItem.icon || '⚙️'}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#4A3F35]">{selectedItem.name}</h4>
                    <p className="text-xs text-[#8B8075] uppercase">{selectedItem.level.replace('_', ' ')}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="p-1 hover:bg-[#E8E4DA] transition-colors"
                >
                  <X className="w-4 h-4 text-[#8B8075]" />
                </button>
              </div>

              {/* Status */}
              <div className="mb-4">
                <p className="text-xs text-[#8B8075] uppercase tracking-wider mb-1">Built in Australia?</p>
                <span className={`inline-block px-2 py-1 text-xs font-medium ${
                  selectedItem.builtInAustralia === 'Y' 
                    ? 'bg-[#7CB69D] text-white'
                    : selectedItem.builtInAustralia === 'N'
                    ? 'bg-[#D67B7B] text-white'
                    : 'bg-[#D4A84B] text-white'
                }`}>
                  {selectedItem.builtInAustralia === 'Y' ? 'YES' : selectedItem.builtInAustralia === 'N' ? 'NO' : 'MIXED'}
                </span>
              </div>

              {/* Description */}
              {selectedItem.description && (
                <div className="mb-4">
                  <p className="text-xs text-[#8B8075] uppercase tracking-wider mb-1">Description</p>
                  <p className="text-sm text-[#5C5248] uppercase">{selectedItem.description}</p>
                </div>
              )}

              {/* Companies */}
              {companies.length > 0 && (
                <div>
                  <p className="text-xs text-[#8B8075] uppercase tracking-wider mb-2">Companies ({companies.length})</p>
                  {companies.map(company => (
                    <div key={company.id} className="flex items-center justify-between py-2 border-b border-[#E5E1D8]">
                      <span className="text-sm text-[#5C5248] uppercase">{company.name}</span>
                      <a href={company.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3 h-3 text-[#8B8075]" />
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Supply Chain Card Component
function SupplyChainCard({ 
  id,
  item, 
  isSelected, 
  onClick 
}: { 
  id: string
  item: TaxonomyItem
  isSelected: boolean
  onClick: () => void
}) {
  const statusColor = item.builtInAustralia === 'Y' 
    ? 'bg-[#7CB69D]' 
    : item.builtInAustralia === 'N'
    ? 'bg-[#D67B7B]'
    : 'bg-[#D4A84B]'

  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative bg-[#E8E4DA] border w-[180px] h-[140px] p-2 text-left transition-all duration-200 cursor-pointer flex flex-col ${
        isSelected 
          ? 'border-[#4A8BDF] shadow-md' 
          : 'border-[#D4CFC4] hover:border-[#8B8075]'
      }`}
    >
      {/* Status Badge - Small pill at top left */}
      <div className="mb-1">
        <span className={`inline-block px-1.5 py-0.5 text-[8px] font-medium text-white tracking-wider ${statusColor}`}>
          {item.builtInAustralia === 'Y' ? 'YES' : item.builtInAustralia === 'N' ? 'NO' : 'MIX'}
        </span>
      </div>

      {/* Name - Uppercase, bold, tight leading */}
      <h4 className="text-[9px] font-bold text-[#4A3F35] tracking-wider uppercase leading-tight mb-1">
        {item.name}
      </h4>

      {/* Image Area - Takes remaining space */}
      <div className="flex-1 bg-[#D4CFC4] flex items-center justify-center min-h-0 overflow-hidden">
        {item.icon ? (
          <span className="text-3xl">{item.icon}</span>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#C4B8A8] to-[#B8A99A]" />
        )}
      </div>
    </div>
  )
}
