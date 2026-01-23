import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronDown, ChevronUp, ExternalLink, Info } from 'lucide-react'
import { ProductTaxonomy, TaxonomyItem, getTaxonomyItemsByLevel, getSupplyChainPath } from '@/data/taxonomy-structure'

interface TaxonomyVisualizationProps {
  taxonomy: ProductTaxonomy
  onItemClick?: (item: TaxonomyItem) => void
}

export function TaxonomyVisualization({ taxonomy, onItemClick }: TaxonomyVisualizationProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())
  const [selectedSupplyChain, setSelectedSupplyChain] = useState<string | null>(null)
  const [highlightedPath, setHighlightedPath] = useState<Set<string>>(new Set())

  const rawMaterials = getTaxonomyItemsByLevel(taxonomy, 'raw_material')
  const components = getTaxonomyItemsByLevel(taxonomy, 'component')
  const finishedProducts = getTaxonomyItemsByLevel(taxonomy, 'finished_product')

  const toggleItemExpansion = (itemId: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId)
    } else {
      newExpanded.add(itemId)
    }
    setExpandedItems(newExpanded)
  }

  const showSupplyChain = (itemId: string) => {
    const path = getSupplyChainPath(taxonomy, itemId)
    const pathIds = new Set(path.map(item => item.id))
    setHighlightedPath(pathIds)
    setSelectedSupplyChain(itemId)
  }

  const clearSupplyChain = () => {
    setHighlightedPath(new Set())
    setSelectedSupplyChain(null)
  }

  const getBuildStatusColor = (status: TaxonomyItem['builtInAustralia']) => {
    switch (status) {
      case 'Y': return 'bg-green-100 text-green-800 border-green-200'
      case 'N': return 'bg-red-100 text-red-800 border-red-200'
      case 'MIXED': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    }
  }

  const getBuildStatusText = (status: TaxonomyItem['builtInAustralia']) => {
    switch (status) {
      case 'Y': return 'YES'
      case 'N': return 'NO'
      case 'MIXED': return 'MIXED'
    }
  }

  const renderTaxonomyItems = (items: TaxonomyItem[], title: string, levelColor: string) => (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <div className={`w-3 h-3 rounded-full ${levelColor}`}></div>
        {title} ({items.length})
      </h3>
      <div className="grid gap-4">
        {items.map((item) => (
          <Card 
            key={item.id} 
            className={`transition-all duration-200 ${
              highlightedPath.has(item.id) 
                ? 'ring-2 ring-blue-500 shadow-lg bg-blue-50' 
                : 'hover:shadow-md'
            }`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {item.icon && <span className="text-2xl">{item.icon}</span>}
                  <div>
                    <CardTitle className="text-base">{item.name}</CardTitle>
                    <CardDescription className="text-sm mt-1">
                      {item.description}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getBuildStatusColor(item.builtInAustralia)}>
                    {getBuildStatusText(item.builtInAustralia)}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleItemExpansion(item.id)}
                  >
                    {expandedItems.has(item.id) ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>

            {expandedItems.has(item.id) && (
              <CardContent className="pt-0 border-t bg-gray-50/50">
                <div className="space-y-4">
                  
                  {/* Australian Capacity */}
                  {item.australianCapacity && (
                    <div>
                      <h4 className="font-medium text-sm text-blue-700 mb-1">🇦🇺 Australian Capacity</h4>
                      <p className="text-sm text-gray-700">{item.australianCapacity}</p>
                    </div>
                  )}

                  {/* Global Context */}
                  {item.globalContext && (
                    <div>
                      <h4 className="font-medium text-sm text-purple-700 mb-1">🌍 Global Context</h4>
                      <p className="text-sm text-gray-700">{item.globalContext}</p>
                    </div>
                  )}

                  {/* Dependencies */}
                  {item.dependencies.length > 0 && (
                    <div>
                      <h4 className="font-medium text-sm text-gray-700 mb-2">⬅️ Depends on:</h4>
                      <div className="flex flex-wrap gap-2">
                        {item.dependencies.map(depId => {
                          const depItem = taxonomy.items.find(i => i.id === depId)
                          return depItem && (
                            <Badge 
                              key={depId} 
                              variant="outline" 
                              className="text-xs cursor-pointer hover:bg-blue-50"
                              onClick={() => showSupplyChain(depId)}
                            >
                              {depItem.icon} {depItem.name}
                            </Badge>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Enables */}
                  {item.enables.length > 0 && (
                    <div>
                      <h4 className="font-medium text-sm text-gray-700 mb-2">➡️ Enables:</h4>
                      <div className="flex flex-wrap gap-2">
                        {item.enables.map(enableId => {
                          const enableItem = taxonomy.items.find(i => i.id === enableId)
                          return enableItem && (
                            <Badge 
                              key={enableId} 
                              variant="outline" 
                              className="text-xs cursor-pointer hover:bg-green-50"
                              onClick={() => showSupplyChain(enableId)}
                            >
                              {enableItem.icon} {enableItem.name}
                            </Badge>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => showSupplyChain(item.id)}
                      className="flex items-center gap-1"
                    >
                      <Info className="h-3 w-3" />
                      Show Supply Chain
                    </Button>
                    {onItemClick && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onItemClick(item)}
                        className="flex items-center gap-1"
                      >
                        <ExternalLink className="h-3 w-3" />
                        View Details
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b pb-6">
        <h2 className="text-2xl font-bold mb-2">
          {taxonomy.productName} Supply Chain Taxonomy
        </h2>
        <p className="text-muted-foreground">
          Explore the complete supply chain from raw materials to finished products. 
          Click items to expand details and trace supply chain paths.
        </p>
        
        {selectedSupplyChain && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-800">
                🔗 Supply chain highlighted for: {taxonomy.items.find(i => i.id === selectedSupplyChain)?.name}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearSupplyChain}
                className="text-blue-600 hover:text-blue-800"
              >
                Clear
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Supply Chain Levels */}
      {renderTaxonomyItems(rawMaterials, 'Raw Materials', 'bg-red-400')}
      {renderTaxonomyItems(components, 'Components', 'bg-yellow-400')}
      {renderTaxonomyItems(finishedProducts, 'Finished Products', 'bg-green-400')}

      {/* Supply Chain Flow Summary */}
      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold mb-4">Supply Chain Flows</h3>
        <div className="grid gap-4">
          {taxonomy.supplyChains.map((chain) => (
            <Card key={chain.id} className="bg-gray-50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{chain.name}</CardTitle>
                <CardDescription>{chain.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 flex-wrap">
                  {chain.flow.map((itemId, index) => {
                    const item = taxonomy.items.find(i => i.id === itemId)
                    return item && (
                      <div key={itemId} className="flex items-center">
                        <Badge 
                          variant="outline" 
                          className={`cursor-pointer ${
                            highlightedPath.has(itemId) ? 'bg-blue-100 border-blue-300' : ''
                          }`}
                          onClick={() => showSupplyChain(itemId)}
                        >
                          {item.icon} {item.name}
                        </Badge>
                        {index < chain.flow.length - 1 && (
                          <span className="mx-2 text-gray-400">→</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}