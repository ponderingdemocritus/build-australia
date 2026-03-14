import { useMemo } from 'react'
import { PRODUCTS } from '@/data/australia-build-database'
import type { Product } from '@/data/australia-build-database'
import { ArrowRight } from 'lucide-react'

interface ProductGridBrowserProps {
  onProductSelect: (product: Product) => void
}

// Product descriptions for the 6 core products
const PRODUCT_DESCRIPTIONS: Record<string, string> = {
  'P001': '150,000+ BUILT ANNUALLY WITH LOCAL MATERIALS & TRADES.',
  'P002': 'TINDO SOLAR ASSEMBLES 180MW DOMESTICALLY (CELLS IMPORTED).',
  'P003': 'GILMOUR SPACE & BLACK SKY BUILD ORBITAL VEHICLES.',
  'P004': 'PACK ASSEMBLY DOMESTIC; CELLS MOSTLY IMPORTED.',
  'P005': 'BLUESCOPE & WHYALLA PRODUCE 5M+ TONNES ANNUALLY.',
  'P006': '35%+ RENEWABLES, WORLD-LEADING ROOFTOP SOLAR.',
}

export function ProductGridBrowser({ onProductSelect }: ProductGridBrowserProps) {
  // Just show all 6 products in a grid - no filtering needed for simplified version
  const stats = useMemo(() => {
    const yes = PRODUCTS.filter(p => p.builtInAustralia === 'Y').length
    const mixed = PRODUCTS.filter(p => p.builtInAustralia === 'MIXED').length
    return { yes, mixed, total: PRODUCTS.length }
  }, [])

  return (
    <div className="h-full flex flex-col bg-[#FAF8F3]">
      {/* Hero Section */}
      <div className="border-b border-[#E5E1D8] bg-[#FAF8F3]">
        <div className="max-w-[1400px] mx-auto px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <h1 className="text-5xl font-bold text-[#4A3F35] leading-[1.1] tracking-tight">
                What Australia<br />Builds
              </h1>
            </div>
            <div className="pt-2">
              <p className="text-lg text-[#5C5248] leading-relaxed">
                Six foundational products revealing Australia's manufacturing capability—from houses built entirely with domestic materials and trades, to rockets, batteries, and steel. See what's made here, what we import, and how it all connects.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Stats Bar */}
      <div className="border-b border-[#E5E1D8] bg-[#FAF8F3]">
        <div className="max-w-[1400px] mx-auto px-8 py-3">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1.5 bg-[#7CB69D] text-white text-sm font-medium">
              {stats.yes} BUILT
            </span>
            <span className="px-3 py-1.5 bg-[#E8A87C] text-white text-sm font-medium">
              {stats.mixed} MIXED
            </span>
            <span className="text-sm text-[#8B8075] ml-1">
              {stats.total} CORE PRODUCTS
            </span>
          </div>
        </div>
      </div>

      {/* Products Grid - 3 columns x 2 rows */}
      <div className="flex-1 overflow-y-auto bg-[#FAF8F3]">
        <div className="max-w-[1400px] mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCTS.map((product, index) => {
              const isBuilt = product.builtInAustralia === 'Y'
              const isMixed = product.builtInAustralia === 'MIXED'
              
              return (
                <button
                  key={product.id}
                  onClick={() => onProductSelect(product)}
                  className="group bg-[#E8E4DA] border border-[#D4CFC4] p-4 text-left transition-all duration-200 hover:border-[#4A8BDF] hover:shadow-md w-full"
                >
                  {/* Product Number Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-[#8B8075]">
                      0{index + 1}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] font-medium text-white ${
                      isBuilt ? 'bg-[#7CB69D]' : isMixed ? 'bg-[#E8A87C]' : 'bg-[#D67B7B]'
                    }`}>
                      {isBuilt ? 'BUILT' : isMixed ? 'MIXED' : 'IMPORTED'}
                    </span>
                  </div>

                  {/* Product Image/Icon */}
                  <div className="w-full aspect-[4/3] bg-[#D4CFC4] mb-4 flex items-center justify-center overflow-hidden">
                    {product.icon ? (
                      <span className="text-6xl">{product.icon}</span>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#C4B8A8] to-[#B8A99A]" />
                    )}
                  </div>

                  {/* Product Name */}
                  <h3 className="text-sm font-bold text-[#4A3F35] tracking-wider uppercase mb-2">
                    {product.name}
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] text-[#8B8075] tracking-wider uppercase leading-relaxed mb-4 min-h-[40px]">
                    {PRODUCT_DESCRIPTIONS[product.id]}
                  </p>

                  {/* CTA Button */}
                  <div className="mt-auto">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#4A8BDF] text-white text-[10px] font-medium tracking-wider group-hover:bg-[#3A7BCF] transition-colors">
                      EXPLORE
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Bottom Info */}
          <div className="mt-8 pt-6 border-t border-[#E5E1D8]">
            <p className="text-xs text-[#8B8075] text-center tracking-wider">
              EACH PRODUCT CARD REVEALS RAW MATERIALS → COMPONENTS → FINISHED PRODUCT SUPPLY CHAINS
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
