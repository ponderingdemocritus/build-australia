import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { PRODUCTS, PRODUCT_CATEGORIES } from '@/data/australia-build-database'
import type { Product } from '@/data/australia-build-database'
import { Search, ArrowRight, ChevronDown, X, Layers, SlidersHorizontal } from 'lucide-react'
import { cdnUrl } from '@/lib/cdn'

interface ProductGridBrowserProps {
  onProductSelect: (product: Product) => void
}

const STATUS_OPTIONS = [
  { value: 'all', label: 'ALL' },
  { value: 'Y', label: 'MADE HERE' },
  { value: 'N', label: 'NOT MADE HERE' },
  { value: 'MIXED', label: 'PARTIALLY' },
] as const

export function ProductGridBrowser({ onProductSelect }: ProductGridBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilters, setCategoryFilters] = useState<string[]>(['all'])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [statusOpen, setStatusOpen] = useState(true)
  const [categoriesOpen, setCategoriesOpen] = useState(true)
  const gridRef = useRef<HTMLDivElement>(null)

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

  // scroll to top on filter change
  useEffect(() => {
    if (gridRef.current) {
      const rect = gridRef.current.getBoundingClientRect()
      if (rect.top < 0) {
        gridRef.current.scrollIntoView({ block: 'start' })
      }
    }
  }, [statusFilter, categoryFilters, searchQuery])

  // disable body scroll
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [sidebarOpen])

  const toggleStatusFilter = useCallback((value: string) => {
    setStatusFilter(value)
  }, [])

  const toggleCategoryFilter = useCallback((value: string) => {
    setCategoryFilters(prev => {
      if (value === 'all') return ['all']

      const withoutAll = prev.filter(v => v !== 'all')

      const updated = withoutAll.includes(value)
        ? withoutAll.filter(v => v !== value)
        : [...withoutAll, value]

      return updated.length === 0 ? ['all'] : updated
    })
  }, [])

  const removeFilterTag = useCallback((type: 'status' | 'category', value: string) => {
    if (value === 'all') return
    if (type === 'status') {
      setStatusFilter('all')
    } else {
      setCategoryFilters(prev => {
        const updated = prev.filter(v => v !== value)
        return updated.length === 0 ? ['all'] : updated
      })
    }
  }, [])

  const activeFilterTags = useMemo(() => {
    const tags: { type: 'status' | 'category'; value: string; label: string }[] = []
    const statusOption = STATUS_OPTIONS.find(opt => opt.value === statusFilter)
    if (statusOption) {
      tags.push({ type: 'status', value: statusOption.value, label: statusOption.label })
    }
    if (!categoryFilters.includes('all')) {
      categoryFilters.forEach(cat => {
        tags.push({ type: 'category', value: cat, label: cat.toUpperCase() })
      })
    }
    return tags
  }, [statusFilter, categoryFilters])

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      if (statusFilter !== 'all' && product.builtInAustralia !== statusFilter) return false
      if (!categoryFilters.includes('all') && !categoryFilters.includes(product.category)) return false
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesName = product.name.toLowerCase().includes(query)
        const matchesCategory = product.category.toLowerCase().includes(query)
        const matchesTerms = product.searchTerms?.some(t => t.toLowerCase().includes(query))
        if (!matchesName && !matchesCategory && !matchesTerms) return false
      }
      return true
    })
  }, [statusFilter, categoryFilters, searchQuery])

  const stats = useMemo(() => {
    const yes = filteredProducts.filter(p => p.builtInAustralia === 'Y').length
    const no = filteredProducts.filter(p => p.builtInAustralia === 'N').length
    const mixed = filteredProducts.filter(p => p.builtInAustralia === 'MIXED').length
    return { yes, no, mixed, total: filteredProducts.length }
  }, [filteredProducts])

  const Checkbox = ({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) => (
    <button type="button" onClick={onChange} className="flex items-center gap-2 py-2 cursor-pointer group w-full text-left">
      <div className={`w-[18px] h-[18px] rounded-[1px] border-[0.5px] border-bark transition-colors shrink-0 ${checked ? 'bg-bark border-bark' : 'bg-sand border-[#463C2E4D] group-hover:border-bark/60'
        }`} />
      <span className={`font-mono text-accents uppercase ${checked ? 'text-[#463C2E99]' : 'text-bark/60 group-hover:text-bark/80'
        }`}>
        {label}
      </span>
    </button>
  )

  const sidebarContent = (
    <>
      <h2 className='text-paragraphs pt-5 hidden lg:block'>Filter</h2>
      <div className="pb-5 pt-5 border-t-[0.5px] lg:border-t-0 lg:mt-0 border-t-[#463C2E4D] mt-8">
        <div className="flex items-center gap-3 font-mono bg-mist  py-2.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.046 13.0441L16.6016 16.5996M0.601562 7.71072C0.601563 9.5967 1.35077 11.4054 2.68436 12.739C4.01795 14.0726 5.82669 14.8218 7.71267 14.8218C9.59866 14.8218 11.4074 14.0726 12.741 12.739C14.0746 11.4054 14.8238 9.5967 14.8238 7.71072C14.8238 5.82474 14.0746 4.016 12.741 2.68241C11.4074 1.34881 9.59866 0.599609 7.71267 0.599609C5.82669 0.599609 4.01795 1.34881 2.68436 2.68241C1.35077 4.016 0.601563 5.82474 0.601562 7.71072Z" stroke="#463C2E" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <input
            type="text"
            placeholder="SEARCH PRODUCTS"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-accents font-mono uppercase text-bark placeholder:text-bark/30 focus:outline-none"
          />
        </div>
      </div>

      <hr className="border-bark/10" />

      <div className="py-5 pt-7">
        <button onClick={() => setStatusOpen(!statusOpen)} className="flex items-center justify-between w-full">
          <span className="font-mono text-accents uppercase text-bark">Made in Australia</span>
          <ChevronDown className={`w-4 h-4 text-bark/40 transition-transform ${statusOpen ? '' : '-rotate-90'}`} />
        </button>
        {statusOpen && (
          <div className="mt-5 ">
            {STATUS_OPTIONS.map(opt => (
              <Checkbox key={opt.value} checked={statusFilter === opt.value} onChange={() => toggleStatusFilter(opt.value)} label={opt.label} />
            ))}
          </div>
        )}
      </div>

      <hr className="border-bark/10" />

      <div className="py-5 pt-7">
        <button onClick={() => setCategoriesOpen(!categoriesOpen)} className="flex items-center justify-between w-full">
          <span className="font-mono text-accents uppercase text-bark">Categories</span>
          <ChevronDown className={`w-4 h-4 text-bark/40 transition-transform ${categoriesOpen ? '' : '-rotate-90'}`} />
        </button>
        {categoriesOpen && (
          <div className="mt-5 ">
            <Checkbox checked={categoryFilters.includes('all')} onChange={() => toggleCategoryFilter('all')} label="ALL" />
            {PRODUCT_CATEGORIES.map(cat => (
              <Checkbox key={cat} checked={categoryFilters.includes(cat)} onChange={() => toggleCategoryFilter(cat)} label={cat.toUpperCase()} />
            ))}
          </div>
        )}
      </div>
    </>
  )

  return (
    <div className="bg-mist">
      {/* Hero Section */}
      <div className="grid-lines relative border-b-[0.5px] border-[#463C2E4D] bg-mist">
        <div className="flex py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:gap-0 lg:grid-cols-[33.33%_33.33%_33.33%] items-center">
            <div className="lg:pl-10 lg:pr-5 px-5">
              <h1 className="text-h3-mobile lg:text-h3 font-bold">
                What is<br /> 
                 Build Australia?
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

      {/* Two-column: sidebar + grid */}
      <div ref={gridRef} className="grid-lines grid-lines--no-right-inner relative flex" style={{ '--grid-line-color': '#463C2E4D' } as React.CSSProperties}>
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Mobile sidebar drawer */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-full bg-mist border-r border-bark/10 overflow-y-auto px-5
          transform transition-transform duration-300 lg:hidden
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex justify-end pt-3">
            <button onClick={() => setSidebarOpen(false)} className="p-1 text-bark/60 hover:text-bark">
              <X className="w-5 h-5" />
            </button>
          </div>
          {sidebarContent}
        </aside>

        {/* LEFT: Desktop sidebar — sticky, 33.33% width */}
        <aside className="hidden lg:block w-[33.33%] shrink-0">
          <div className="sticky top-0 pl-10 pr-5 max-h-screen overflow-y-auto">
            {sidebarContent}
          </div>
        </aside>

        {/* RIGHT: Content area */}
        <div className="flex-1 lg:pr-5 px-2.5 lg:px-0">
          {/* Top bar: filter tags + stats — sticky */}
          <div className="lg:sticky top-0 z-10 border-b-[0.5px] border-[#463C2E4D] py-5 flex flex-col-reverse lg:flex-row lg:items-center lg:justify-between gap-5 bg-mist lg:px-5 lg:border-x-[0.5px]">
            <div className=" flex items-center gap-2 flex-wrap px-2.5 lg:px-0">
              {activeFilterTags.map(tag => (
                <button
                  key={`${tag.type}-${tag.value}`}
                  onClick={() => removeFilterTag(tag.type, tag.value)}
                  className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-sand text-bark text-xs font-mono uppercase tracking-wider border border-bark/10 hover:border-bark/30 transition-colors"
                >
                  {tag.label}
                  {/* <X className="w-3 h-3" /> */}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.7334 3.94824C11.8429 3.94824 11.9112 3.9806 11.9648 4.03418C12.0184 4.08778 12.0508 4.15611 12.0508 4.26562C12.0507 4.37486 12.0183 4.44257 11.9648 4.49609L8.69824 7.7627L8.46289 7.99902L11.9648 11.501C12.0184 11.5545 12.0507 11.6222 12.0508 11.7314C12.0508 11.841 12.0184 11.9093 11.9648 11.9629C11.9112 12.0165 11.8429 12.0488 11.7334 12.0488C11.6242 12.0487 11.5565 12.0164 11.5029 11.9629L8.00098 8.46094L7.76465 8.69629L4.49805 11.9629C4.44452 12.0164 4.37682 12.0488 4.26758 12.0488C4.15806 12.0488 4.08973 12.0165 4.03613 11.9629C3.98255 11.9093 3.9502 11.8409 3.9502 11.7314C3.95028 11.6222 3.98264 11.5545 4.03613 11.501L7.30273 8.23438L7.53906 7.99902L4.03613 4.49609C3.98265 4.44257 3.95027 4.37484 3.9502 4.26562C3.9502 4.15611 3.98253 4.08778 4.03613 4.03418C4.08973 3.98058 4.15806 3.94824 4.26758 3.94824C4.3768 3.94832 4.44452 3.9807 4.49805 4.03418L8.00098 7.53711L8.23633 7.30078L11.5029 4.03418C11.5564 3.98069 11.6242 3.94833 11.7334 3.94824Z" fill="#463C2E" stroke="#463C2E" stroke-width="0.666667" />
                  </svg>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5 shrink-0 px-2.5 lg:px-0 flex-wrap gap-y-5">
              <span className="px-3 py-1.5 bg-[#67D24D] text-bark text-accents font-mono">
                {stats.yes} MADE HERE
              </span>
              <span className="px-3 py-1.5 bg-[#F45142] text-white text-accents font-mono">
                {stats.no} NOT MADE HERE
              </span>
              {stats.mixed > 0 && (
                <span className="px-3 py-1.5 bg-[#F5A623] text-bark text-accents font-mono">
                  {stats.mixed} PARTIALLY
                </span>
              )}
              <span className="text-bark text-accents font-mono ml-5">
                {stats.total} TOTAL
              </span>
            </div>

            <div className='border-b-[0.5px] border-[#463C2E4D] pb-5 w-full px-2.5 lg:hidden'>
              <button
                onClick={() => setSidebarOpen(true)}
                className=" inline-flex items-center justify-center gap-2 px-3 py-2.5  bg-[#E4DECC] w-full"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 11H17V13H7V11ZM4 7H20V9H4V7ZM10 15H14V17H10V15Z" fill="#463C2E" />
                </svg>

                <div className='text-paragraphs-mobile'>Filters</div>
              </button>
            </div>
          </div>
          {/* Product grid */}
          <div className="pt-5 pb-16 lg:py-10 px-2.5 lg:px-5">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    onClick={() => onProductSelect(product)}
                    className="group bg-sand border-[0.5px] border-bark p-5 text-left transition-all duration-200 hover:border-bark/40 hover:shadow-sm w-full rounded-[6px] overflow-hidden"
                  >
                    <div className="w-full aspect-[3/2] bg-mist mb-5 flex items-center justify-center overflow-hidden mix-blend-darken relative">
                      <div className="mb-2 absolute top-0 left-0">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2.3366 10.9133L11.6668 16.2448C11.7675 16.3024 11.8815 16.3327 11.9975 16.3327C12.1135 16.3327 12.2275 16.3024 12.3282 16.2448L21.6584 10.9133C21.7606 10.855 21.8455 10.7708 21.9046 10.6691C21.9637 10.5674 21.9948 10.4519 21.9948 10.3343C21.9948 10.2167 21.9637 10.1012 21.9046 9.9995C21.8455 9.89781 21.7606 9.81357 21.6584 9.75533L12.3282 4.42379C12.2275 4.36622 12.1135 4.33594 11.9975 4.33594C11.8815 4.33594 11.7675 4.36622 11.6668 4.42379L2.3366 9.75533C2.23443 9.81357 2.1495 9.89781 2.09041 9.9995C2.03133 10.1012 2.00021 10.2167 2.00021 10.3343C2.00021 10.4519 2.03133 10.5674 2.09041 10.6691C2.1495 10.7708 2.23443 10.855 2.3366 10.9133ZM12 5.76584L19.9865 10.3301L12 14.8944L4.01354 10.3301L12 5.76584ZM21.9083 13.3291C21.953 13.4052 21.9821 13.4894 21.994 13.5769C22.0058 13.6643 22.0002 13.7532 21.9774 13.8385C21.9546 13.9237 21.9151 14.0036 21.8612 14.0735C21.8073 14.1433 21.7401 14.2018 21.6634 14.2455L12.3332 19.577C12.2325 19.6346 12.1185 19.6649 12.0025 19.6649C11.8865 19.6649 11.7725 19.6346 11.6718 19.577L2.3366 14.2455C2.2603 14.2017 2.19336 14.1434 2.13961 14.0737C2.08585 14.0041 2.04634 13.9246 2.02333 13.8397C2.00032 13.7548 1.99425 13.6662 2.00548 13.5789C2.01671 13.4917 2.04501 13.4075 2.08877 13.3312C2.13253 13.2549 2.19089 13.188 2.26052 13.1342C2.33014 13.0805 2.40968 13.041 2.49458 13.0179C2.66604 12.9715 2.84894 12.995 3.00304 13.0834L12 18.2266L20.997 13.0834C21.0729 13.0395 21.1568 13.0111 21.2437 12.9997C21.3307 12.9884 21.419 12.9943 21.5037 13.0171C21.5883 13.0399 21.6677 13.0792 21.7371 13.1328C21.8065 13.1863 21.8647 13.253 21.9083 13.3291Z" fill="#463C2E" />
                        </svg>
                      </div>
                      {product.image ? (
                        <img src={cdnUrl(product.image)} alt="" className="w-full h-full object-contain mix-blend-darken" />
                      ) : product.icon ? (
                        <span className="text-6xl">{product.icon}</span>
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-sand to-bark/10" />
                      )}

                    </div>

                    <div className='flex flex-col mb-10'>
                      <h3 className="text-paragraphs-mobile text-bark">
                        {product.name}
                      </h3>

                      <p className="text-accents font-mono text-bark/40 uppercase">
                        {product.category}
                      </p>
                    </div>
                    <span className="cursor-pointer inline-flex items-center gap-2 px-2.5 py-2.5 bg-coast text-mist text-[10px] font-mono uppercase tracking-[-0.06em] leading-none group-hover:bg-coast/80 transition-colors">
                      SEE MORE
                      <svg width="10" height="9" viewBox="0 0 10 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.24583 0.588151L8.40417 3.75065L-2.00344e-07 3.75065L-1.63918e-07 4.58398L8.40417 4.58398L5.24583 7.74648L5.83333 8.33398L10 4.16732L5.83333 0.000651105L5.24583 0.588151Z" fill="#F8F6E8" />
                      </svg>

                    </span>
                    {/* <Button text="Add to Cart" type="button" /> */}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="font-mono text-sm text-bark/50 uppercase tracking-wider">
                  No products found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
