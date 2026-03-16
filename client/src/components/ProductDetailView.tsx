import { useState, useMemo, useEffect } from 'react'
import { MANUFACTURERS } from '@/data/australia-build-database'
import { getTaxonomyByProductId } from '@/data/taxonomy-structure'
import type { Product } from '@/data/australia-build-database'
import type { TaxonomyItem } from '@/data/taxonomy-structure'
import { X, ExternalLink } from 'lucide-react'
import { cdnUrl } from '@/lib/cdn'

interface ProductDetailViewProps {
  product: Product
  onBack: () => void
  onShowSupplyChainGraph: () => void
}

export function ProductDetailView({ product, onBack, onShowSupplyChainGraph }: ProductDetailViewProps) {
  const [selectedItem, setSelectedItem] = useState<TaxonomyItem | null>(null)
  const [statusFilter, setStatusFilter] = useState<'all' | 'Y' | 'N' | 'MIXED'>('all')

  const ZoomInSVG = ({ className }: { className?: string }) => (
    <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.09896 6.28255H6.28646M6.28646 6.28255H8.47396M6.28646 6.28255V4.09505M6.28646 6.28255V8.47005M10.6615 10.6576L13.5781 13.5742M0.453125 6.28255C0.453125 7.82965 1.06771 9.31338 2.16167 10.4073C3.25563 11.5013 4.73936 12.1159 6.28646 12.1159C7.83355 12.1159 9.31729 11.5013 10.4112 10.4073C11.5052 9.31338 12.1198 7.82965 12.1198 6.28255C12.1198 4.73546 11.5052 3.25172 10.4112 2.15776C9.31729 1.0638 7.83355 0.449219 6.28646 0.449219C4.73936 0.449219 3.25563 1.0638 2.16167 2.15776C1.06771 3.25172 0.453125 4.73546 0.453125 6.28255Z" stroke="#463C2E" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  const ZoomOutSVG = ({ className }: { className?: string }) => (
    <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.6615 10.6576L13.5781 13.5742M4.09896 6.28255H8.47396M0.453125 6.28255C0.453125 7.82965 1.06771 9.31338 2.16167 10.4073C3.25563 11.5013 4.73936 12.1159 6.28646 12.1159C7.83355 12.1159 9.31729 11.5013 10.4112 10.4073C11.5052 9.31338 12.1198 7.82965 12.1198 6.28255C12.1198 4.73546 11.5052 3.25172 10.4112 2.15776C9.31729 1.0638 7.83355 0.449219 6.28646 0.449219C4.73936 0.449219 3.25563 1.0638 2.16167 2.15776C1.06771 3.25172 0.453125 4.73546 0.453125 6.28255Z" stroke="#463C2E" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  const ExpandSVG = ({ className }: { className?: string }) => (
    <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.2969 0.449219H13.5781M13.5781 0.449219V3.73047M13.5781 0.449219L8.65625 5.37109M3.73438 13.5742H0.453125M0.453125 13.5742V10.293M0.453125 13.5742L5.375 8.65234" stroke="#463C2E" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )

  const ResetSVG = ({ className }: { className?: string }) => (
    <svg className={className} width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 6.91427C15.0002 8.73145 14.2847 10.4756 13.0085 11.7692C11.7322 13.0627 9.99789 13.8017 8.18088 13.826H8.08824C6.32381 13.8297 4.62561 13.1544 3.34559 11.94C3.30207 11.9006 3.26686 11.8529 3.24202 11.7997C3.21718 11.7465 3.20321 11.6888 3.20093 11.6302C3.19865 11.5715 3.2081 11.5129 3.22874 11.458C3.24938 11.403 3.28078 11.3527 3.32111 11.31C3.36144 11.2673 3.40988 11.2331 3.4636 11.2094C3.51732 11.1857 3.57523 11.173 3.63394 11.1719C3.69265 11.1709 3.75097 11.1816 3.8055 11.2034C3.86003 11.2252 3.90965 11.2576 3.95147 11.2988C4.81365 12.1118 5.89628 12.6527 7.06409 12.8539C8.23191 13.0551 9.43312 12.9078 10.5177 12.4302C11.6022 11.9527 12.522 11.1661 13.1621 10.1689C13.8022 9.17157 14.1342 8.00778 14.1167 6.82289C14.0991 5.638 13.7328 4.48454 13.0635 3.50663C12.3942 2.52871 11.4516 1.76972 10.3534 1.32446C9.2552 0.879197 8.05014 0.767422 6.88879 1.0031C5.72744 1.23877 4.66128 1.81144 3.82353 2.64957L3.80956 2.66354L1.57647 4.70839H3.97059C4.0876 4.70839 4.19981 4.75487 4.28255 4.83761C4.36528 4.92035 4.41177 5.03256 4.41177 5.14957C4.41177 5.26657 4.36528 5.37879 4.28255 5.46153C4.19981 5.54426 4.0876 5.59074 3.97059 5.59074H0.441176C0.324169 5.59074 0.211954 5.54426 0.129218 5.46153C0.0464809 5.37879 0 5.26657 0 5.14957V1.62016C0 1.50315 0.0464809 1.39093 0.129218 1.3082C0.211954 1.22546 0.324169 1.17898 0.441176 1.17898C0.558184 1.17898 0.670399 1.22546 0.753135 1.3082C0.835872 1.39093 0.882353 1.50315 0.882353 1.62016V4.14516L3.20809 2.01722C4.17568 1.05247 5.4075 0.396164 6.74793 0.131203C8.08835 -0.133759 9.47724 0.00451758 10.7391 0.528561C12.001 1.0526 13.0792 1.9389 13.8376 3.07548C14.596 4.21205 15.0005 5.54791 15 6.91427Z" fill="#463C2E" />
    </svg>
  )

  // Disable sticky header
  useEffect(() => {
    const header = document.querySelector('header')
    if (header) {
      header.style.position = 'relative'
    }
    return () => {
      if (header) {
        header.style.position = ''
      }
    }
  }, [])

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

  const stats = useMemo(() => {
    const yes = allItems.filter(i => i.builtInAustralia === 'Y').length
    const no = allItems.filter(i => i.builtInAustralia === 'N').length
    const mixed = allItems.filter(i => i.builtInAustralia === 'MIXED').length
    return { yes, no, mixed, total: allItems.length }
  }, [allItems])

  const filteredRawMaterials = useMemo(() => {
    if (statusFilter === 'all') return rawMaterials
    return rawMaterials.filter(item => item.builtInAustralia === statusFilter)
  }, [rawMaterials, statusFilter])

  const filteredComponents = useMemo(() => {
    if (statusFilter === 'all') return components
    return components.filter(item => item.builtInAustralia === statusFilter)
  }, [components, statusFilter])

  const filteredFinishedProducts = useMemo(() => {
    if (statusFilter === 'all') return finishedProducts
    return finishedProducts.filter(item => item.builtInAustralia === statusFilter)
  }, [finishedProducts, statusFilter])

  const companies = useMemo(() => {
    return MANUFACTURERS.filter(m => product.companies.includes(m.id))
  }, [product])



  return (
    <div className="bg-mist">
      {/* Hero Section */}
      <div className="grid-lines relative border-b-[0.5px] border-[#463C2E4D] bg-mist">
        <div className="flex py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:gap-0 lg:grid-cols-[33.33%_33.33%_33.33%] items-center">
            <div className="lg:pl-10 lg:pr-5 px-5">
              <h1 className="text-h3-mobile lg:text-h3 font-bold">
                What can<br />Australia build?
              </h1>
            </div>
            <div className="px-5">
              <p className="text-paragraphs-mobile lg:text-paragraphs">
                While many believe the days of our manufacturing prowess are in the rear view, this interactive guide helps you explore the connections between our abundant resources, inventiveness, and production capability.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Header Bar */}
      <div className="grid-lines grid-lines--no-left-inner relative border-b-[0.5px] border-[#463C2E4D] bg-mist">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center justify-between px-5 lg:px-10 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2.5 cursor-pointer font-mono text-accents text-bark transition-colors uppercase "
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.1991 17.7225C14.8291 18.0925 14.2294 18.0925 13.8594 17.7225L8.80674 12.6698C8.43676 12.2999 8.43676 11.7001 8.80674 11.3302L13.8594 6.27748C14.2294 5.90751 14.8291 5.90751 15.1991 6.27748C15.5691 6.64746 15.5691 7.24716 15.1991 7.61714L10.8162 12L15.1991 16.3829C15.5691 16.7528 15.5691 17.3525 15.1991 17.7225Z" fill="#463C2E" />
            </svg>

            <span>BACK</span>
          </button>

          <div className="flex items-center gap-2.5">
            {product.builtInAustralia === 'N' ? (
              <span className="px-3 py-1.5 bg-[#F45142] text-white font-mono text-accents">
                NOT BUILT HERE
              </span>
            ) : (
              <>
                {stats.yes > 0 && (
                  <span className="px-3 py-1.5 bg-gumleaf text-bark font-mono text-accents">
                    {stats.yes} BUILT
                  </span>
                )}
                {stats.no > 0 && (
                  <span className="px-3 py-1.5 bg-[#F45142] text-white font-mono text-accents">
                    {stats.no} NOT BUILT
                  </span>
                )}
                {stats.mixed > 0 && (
                  <span className="px-3 py-1.5 bg-wattle text-bark font-mono text-accents">
                    {stats.mixed} MIXED
                  </span>
                )}
                <span className="text-bark font-mono text-accents ml-2.5">
                  {stats.total} TOTAL
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content: two-column */}
      <div className="grid-lines grid-lines--no-left-inner relative flex flex-col-reverse lg:flex-row" style={{ '--grid-line-color': '#463C2E4D' } as React.CSSProperties}>
        {/* LEFT: Supply Chain Visualization */}
        <div className="flex-1 ">
          {taxonomy ? (
            <div className="px-2.5 lg:px-[55px] py-10 border-t-[0.5px] border-t-bark/40 lg:border-t-0 mx-2.5 lg:mx-0">
              {/* FINAL PRODUCT section */}
              <div className="">
                <p className="font-mono text-[10px] lg:text-accents text-bark uppercase text-center mb-5 lg:mb-6">
                  FINAL PRODUCT
                </p>
                <div className="flex flex-wrap gap-5 lg:gap-[55px]  justify-center">
                  {filteredFinishedProducts.map(item => (
                    <SupplyChainCard
                      key={item.id}
                      item={item}
                      isSelected={selectedItem?.id === item.id}
                      onClick={() => setSelectedItem(selectedItem?.id === item.id ? null : item)}
                    />
                  ))}
                </div>
              </div>

              {/* Arrow + dashed line separator */}
              <SectionDivider label="COMPONENTS" />

              {/* COMPONENTS section */}
              <div className="">
                <div className="flex flex-wrap gap-[14px] lg:gap-[55px] justify-center">
                  {filteredComponents.map(item => (
                    <SupplyChainCard
                      key={item.id}
                      item={item}
                      isSelected={selectedItem?.id === item.id}
                      onClick={() => setSelectedItem(selectedItem?.id === item.id ? null : item)}
                    />
                  ))}
                </div>
              </div>

              {/* Arrow + dashed line separator */}
              <SectionDivider label="RAW MATERIALS" />

              {/* RAW MATERIALS section */}
              <div className="mb-10">
                <div className="flex flex-wrap gap-[14px] lg:gap-[55px] justify-center">
                  {filteredRawMaterials.map(item => (
                    <SupplyChainCard
                      key={item.id}
                      item={item}
                      isSelected={selectedItem?.id === item.id}
                      onClick={() => setSelectedItem(selectedItem?.id === item.id ? null : item)}
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Toolbar */}
              <div className="sticky bottom-0 z-10 flex items-center gap-4 flex-wrap justify-center py-4 bg-transparent">
                <div className=" flex items-center gap-4 justify-center lg:gap-10 border-[0.5px] border-bark bg-mist pl-2.5 pr-2.5 lg:pl-7 lg:pr-4 py-2.5 flex-wrap">
                  <div className='flex items-center gap-4'>
                    <span className="font-mono text-accents-mobile lg:text-accents text-bark">VIEW</span>
                    <div className='flex items-center gap-1'>
                      <button className="p-2 hover:bg-sand transition-colors border-[0.47px] border-bark">
                        <ZoomInSVG className="w-[13.125px] h-[13.125px] text-bark" />
                      </button>
                      <button className="p-2 hover:bg-sand transition-colors border-[0.47px] border-bark">
                        <ZoomOutSVG className="w-[13.125px] h-[13.125px] text-bark" />
                      </button>
                      <button className="p-2 hover:bg-sand transition-colors border-[0.47px] border-bark">
                        <ExpandSVG className="w-[13.125px] h-[13.125px] text-bark" />
                      </button>
                      <button
                        className="p-2 hover:bg-sand transition-colors border-[0.47px] border-bark"
                      >
                        <ResetSVG className="w-[13.125px] h-[13.125px] text-bark" />
                      </button>
                    </div>

                  </div>
                  <div className='flex items-center gap-4'>
                    <span className="font-mono text-accents-mobile lg:text-accents text-bark">FILTER</span>
                    <div className='flex items-center gap-1'>
                      {(['all', 'Y', 'N', 'MIXED'] as const).map((status) => (
                        <button
                          key={status}
                          onClick={() => setStatusFilter(status)}
                          className={`px-3 py-1.5 font-mono text-accents-mobile lg:text-accents transition-colors ${statusFilter === status
                            ? 'bg-sand text-bark'
                            : 'text-bark/50 hover:text-bark'
                            }`}
                        >
                          {status === 'all' ? 'ALL' : status === 'Y' ? 'YES' : status === 'N' ? 'NO' : 'MIX'}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ) : product.builtInAustralia === 'N' ? (
            <div className="max-w-[700px] mx-auto py-12 px-5">
              <div className="bg-[#F45142]/10 border border-[#F45142]/30 p-6 mb-8">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{product.icon || '❌'}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-bark mb-2">{product.name}</h2>
                    <span className="inline-block px-3 py-1 bg-[#F45142] text-white font-mono text-accents tracking-wider mb-4">
                      NOT BUILT IN AUSTRALIA
                    </span>
                    {product.whyNot && (
                      <p className="text-bark/70 leading-relaxed mt-3">{product.whyNot}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="border border-bark/20 bg-mist p-6">
                <h3 className="font-mono text-accents text-bark/60 tracking-widest uppercase mb-4">
                  Supply Chain Overview
                </h3>
                <p className="text-sm text-bark/60 mb-4">
                  Detailed supply chain data is available for products currently manufactured in Australia.
                  This product is not currently produced domestically.
                </p>
                <div className="flex items-center gap-3 py-3 border-t border-bark/20">
                  <span className="px-3 py-1.5 border border-dashed border-bark/30 font-mono text-accents text-bark/50">RAW MATERIALS</span>
                  <span className="text-bark/40">→</span>
                  <span className="px-3 py-1.5 border border-dashed border-bark/30 font-mono text-accents text-bark/50">COMPONENTS</span>
                  <span className="text-bark/40">→</span>
                  <span className="px-3 py-1.5 border border-dashed border-bark/30 font-mono text-accents text-bark/50">FINISHED PRODUCT</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-bark/50 font-mono text-accents uppercase tracking-wider">Supply chain data is being compiled for this product.</p>
            </div>
          )}
        </div>

        {/* RIGHT: Sidebar */}
        <div className=" lg:w-[33.33%] shrink-0">
          <div className="sticky top-0 pl-5 pr-5 lg:px-10 py-10 pb-5 max-h-screen overflow-y-auto">
            <h3 className="text-paragraphs mb-5 text-center">Supply Chain</h3>

            {/* Stacked flow diagram */}
            <div className="space-y-0 mb-5 lg:mb-10">
              <div className="border-[0.5px] border-bark/30 py-3 text-center rounded-[4px] ">
                <span className="font-mono text-accents-mobile lg:text-accents text-bark uppercase ">FINAL PRODUCT</span>
              </div>
              <div className="text-center py-3 flex items-center w-full justify-center">
                <svg width="9" height="10" viewBox="0 0 9 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.590105 4.75417L3.75261 1.59583L3.7526 10L4.58594 10L4.58594 1.59583L7.74844 4.75417L8.33594 4.16667L4.16927 -3.64262e-07L0.00260499 4.16667L0.590105 4.75417Z" fill="#463C2E" />
                </svg>

              </div>
              <div className="border-[0.5px] border-bark/30 py-3 text-center rounded-[4px] ">
                <span className="font-mono text-accents-mobile lg:text-accents text-bark uppercase ">COMPONENTS</span>
              </div>
              <div className="text-center py-3 flex items-center w-full justify-center">
                <svg width="9" height="10" viewBox="0 0 9 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.590105 4.75417L3.75261 1.59583L3.7526 10L4.58594 10L4.58594 1.59583L7.74844 4.75417L8.33594 4.16667L4.16927 -3.64262e-07L0.00260499 4.16667L0.590105 4.75417Z" fill="#463C2E" />
                </svg>

              </div>
              <div className="border-[0.5px] border-bark/30 py-3 text-center rounded-[4px] ">
                <span className="font-mono text-accents-mobile lg:text-accents text-bark uppercase ">RAW MATERIALS</span>
              </div>
            </div>

            <p onClick={onShowSupplyChainGraph} className=" cursor-pointer font-mono text-accents-mobile lg:text-accents text-bark/40 uppercase text-center my-5 mb-5  lg:my-10">
              CLICK NODE TO TRACE PATH
            </p>

            {/* Selected Item Details */}
            {selectedItem && (
              <div className="border-t border-bark/20 pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-sand flex items-center justify-center text-2xl">
                      {selectedItem.icon || '⚙️'}
                    </div>
                    <div>
                      <h4 className="font-bold text-bark">{selectedItem.name}</h4>
                      <p className="font-mono text-accents text-bark/50 uppercase">{selectedItem.level.replace('_', ' ')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="p-1 hover:bg-sand transition-colors"
                  >
                    <X className="w-4 h-4 text-bark/50" />
                  </button>
                </div>

                <div className="mb-4">
                  <p className="font-mono text-accents uppercase mb-1">Built in Australia?</p>
                  <span className={`inline-block px-2.5 py-1 font-mono text-accents ${selectedItem.builtInAustralia === 'Y'
                    ? 'bg-[#67D24D] text-bark'
                    : selectedItem.builtInAustralia === 'N'
                      ? 'bg-[#F45142] text-white'
                      : 'bg-wattle text-bark'
                    }`}>
                    {selectedItem.builtInAustralia === 'Y' ? 'YES' : selectedItem.builtInAustralia === 'N' ? 'NO' : 'MIXED'}
                  </span>
                </div>

                {selectedItem.description && (
                  <div className="mb-4">
                    <p className="font-mono text-accents uppercase mb-1">Description</p>
                    <p className="text-sm text-bark/70">{selectedItem.description}</p>
                  </div>
                )}

                {companies.length > 0 && (
                  <div>
                    <p className="font-mono text-accents uppercase mb-2">Companies ({companies.length})</p>
                    {companies.map(company => (
                      <div key={company.id} className="flex items-center justify-between py-2 border-b border-bark/10">
                        <span className="text-sm text-bark uppercase">{company.name}</span>
                        <a href={company.website} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3 h-3 text-bark/50" />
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
    </div>
  )
}

// Dashed separator with arrow between supply chain sections
function SectionDivider({ label }: { label: string }) {
  return (
    <div className="py-5 lg:py-6 flex flex-col items-center gap-0">
      <svg className='mb-2.5 w-[8.33px] lg:w-auto h-auto' width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.942605 7.60667L6.00261 2.55333L6.0026 16L7.33594 16L7.33594 2.55333L12.3959 7.60667L13.3359 6.66667L6.66927 -5.82819e-07L0.0026053 6.66667L0.942605 7.60667Z" fill="#463C2E" />
      </svg>

      <div className="w-full flex items-center gap-2.5 lg:gap-12">
        <div
          className="w-full"
          style={{
            borderTop: '0.5px dashed',
            borderColor: '#463C2E4D',
            backgroundImage: 'none',
            borderImage: 'repeating-linear-gradient(to right, #463C2E4D 0px, #463C2E4D 6px, transparent 6px, transparent 8px) 1',
          }}
        />
        <span className="font-mono text-[10px] lg:text-accents text-bark uppercase shrink-0">{label}</span>
        <div
          className="w-full"
          style={{
            borderTop: '0.5px dashed',
            borderColor: '#463C2E4D',
            backgroundImage: 'none',
            borderImage: 'repeating-linear-gradient(to right, #463C2E4D 0px, #463C2E4D 6px, transparent 6px, transparent 8px) 1',
          }}
        />
      </div>
    </div>
  )
}

// Supply Chain Card — matches the screenshot layout
function SupplyChainCard({
  item,
  isSelected,
  onClick
}: {
  item: TaxonomyItem
  isSelected: boolean
  onClick: () => void
}) {
  const isBuilt = item.builtInAustralia === 'Y'
  const isMixed = item.builtInAustralia === 'MIXED'

  return (
    <div
      onClick={onClick}
      className={`relative bg-sand border border-gumleaf rounded-[6px] p-[6px] pt-6 lg:p-5 ${item.image ? 'pr-0' : 'lg:pr-5'}  text-left transition-all duration-200 cursor-pointer flex flex-col-reverse lg:flex-row lg:items-center gap-[10px] lg:gap-5 w-[102px] h-auto lg:w-[240px] lg:min-h-[120px] overflow-hidden ${isSelected
        ? 'shadow-md'
        : ' '
        }`}
    >
      {/* Checkmark badge */}
      <div className="absolute top-0 left-[6px] lg:left-5">
        {isBuilt ? (
          <svg className='w-[15px] lg:w-auto h-auto' width="21" height="31" viewBox="0 0 21 31" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="31.0078" height="20.0316" transform="matrix(0 -1 1 0 0 31.0078)" fill="#C3BF92" />
            <path d="M5.35156 16.1709L8.01823 18.8376L14.6849 12.1709" stroke="#463C2E" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : isMixed ? (
          <svg className='w-[15px] lg:w-auto h-auto' width="21" height="31" viewBox="0 0 21 31" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="31.0078" height="20.0316" transform="matrix(0 -1 1 0 0 31.0078)" fill="#DFCB5A" />
            <path d="M5.35156 16.1709L8.01823 18.8376L14.6849 12.1709" stroke="#463C2E" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg className='w-[15px] lg:w-auto h-auto' width="21" height="31" viewBox="0 0 21 31" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="31.0078" height="20.0316" transform="matrix(0 -1 1 0 0 31.0078)" fill="#F45142" />
            <path d="M13.749 11.4531C13.8585 11.4531 13.9269 11.4855 13.9805 11.5391C14.0341 11.5927 14.0664 11.661 14.0664 11.7705C14.0663 11.8797 14.034 11.9474 13.9805 12.001L10.7139 15.2676L10.4785 15.5039L13.9805 19.0059C14.034 19.0594 14.0663 19.1271 14.0664 19.2363C14.0664 19.3458 14.0341 19.4142 13.9805 19.4678C13.9269 19.5214 13.8585 19.5537 13.749 19.5537C13.6398 19.5536 13.5721 19.5213 13.5186 19.4678L10.0166 15.9658L9.78027 16.2012L6.51367 19.4678C6.46014 19.5213 6.39244 19.5536 6.2832 19.5537C6.17369 19.5537 6.10536 19.5214 6.05176 19.4678C5.99818 19.4142 5.96582 19.3458 5.96582 19.2363C5.96591 19.1271 5.99827 19.0594 6.05176 19.0059L9.31836 15.7393L9.55469 15.5039L6.05176 12.001C5.99828 11.9475 5.9659 11.8797 5.96582 11.7705C5.96582 11.661 5.99816 11.5927 6.05176 11.5391C6.10536 11.4855 6.17369 11.4531 6.2832 11.4531C6.39242 11.4532 6.46015 11.4856 6.51367 11.5391L10.0166 15.042L10.252 14.8057L13.5186 11.5391C13.5721 11.4856 13.6398 11.4532 13.749 11.4531Z" stroke="white" strokeWidth="0.666667" />
          </svg>
        )}
      </div>

      {/* Name */}
      <div className="flex-1">
        <h4 className="font-mono text-[6px]  lg:text-[12px] leading-[130%] tracking-[-0.06em] text-bark uppercase lg:py-4">
          {item.name}
        </h4>
      </div>

      {/* Icon/Image */}
      <div className={`${item.image ? 'w-[120px]' : 'h-[40px] lg:h-auto w-[60px] lg:w-20'} h-full flex items-center lg:justify-center `}>
        {item.image ? (
          <img src={cdnUrl(item.image)} alt="" className="w-full h-full object-cover mix-blend-darken" />
        )

          : item.icon ? (
            <span className="text-2xl lg:text-4xl mix-blend-darken">{item.icon}</span>
          ) : (
            <div className="w-16 h-16 bg-mist rounded" />
          )}
      </div>
    </div >
  )
}
