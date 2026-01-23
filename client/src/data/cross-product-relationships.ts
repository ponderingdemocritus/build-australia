import { ROCKETS_TAXONOMY, SOLAR_TAXONOMY, BATTERIES_TAXONOMY, CHIPS_TAXONOMY, STEEL_TAXONOMY } from './taxonomy-structure'
import type { TaxonomyItem, ProductTaxonomy } from './taxonomy-structure'

// Map of all taxonomies by product ID
const ALL_TAXONOMIES: ProductTaxonomy[] = [
  ROCKETS_TAXONOMY,
  SOLAR_TAXONOMY,
  BATTERIES_TAXONOMY,
  CHIPS_TAXONOMY,
  STEEL_TAXONOMY,
]

export interface CrossProductRelationship {
  materialName: string
  materialId: string
  level: 'raw_material' | 'component' | 'finished_product'
  usedInProducts: Array<{
    productId: string
    productName: string
    itemId: string
    builtInAustralia: 'Y' | 'N' | 'MIXED'
  }>
}

// Identify materials that appear in multiple products by name/type
export function findCrossProductRelationships(): CrossProductRelationship[] {
  const materialMap = new Map<string, CrossProductRelationship>()

  // Group materials by normalized name
  ALL_TAXONOMIES.forEach(taxonomy => {
    taxonomy.items.forEach(item => {
      // Normalize material name for matching
      const normalizedName = item.name.toLowerCase()

      // Only track raw materials and key components
      if (item.level === 'raw_material' ||
          (item.level === 'component' && ['polysilicon', 'silicon', 'aluminum'].some(key => normalizedName.includes(key)))) {

        // Create a key based on the material type
        let key = normalizedName

        // Special handling for related materials
        if (normalizedName.includes('aluminum') || normalizedName.includes('aluminium')) {
          key = 'aluminum'
        } else if (normalizedName.includes('silicon') && !normalizedName.includes('poly')) {
          key = 'silicon_metal'
        } else if (normalizedName.includes('polysilicon')) {
          key = 'polysilicon'
        }

        if (!materialMap.has(key)) {
          materialMap.set(key, {
            materialName: item.name,
            materialId: item.id,
            level: item.level,
            usedInProducts: []
          })
        }

        const relationship = materialMap.get(key)!
        relationship.usedInProducts.push({
          productId: taxonomy.productId,
          productName: taxonomy.productName,
          itemId: item.id,
          builtInAustralia: item.builtInAustralia
        })
      }
    })
  })

  // Return only materials used in multiple products
  return Array.from(materialMap.values())
    .filter(rel => rel.usedInProducts.length > 1)
}

// Get cross-product relationships for a specific material
export function getCrossProductUsage(itemId: string, currentProductId: string): Array<{
  productId: string
  productName: string
  itemId: string
  itemName: string
  builtInAustralia: 'Y' | 'N' | 'MIXED'
}> {
  // Find the current item
  let currentItem: TaxonomyItem | undefined
  let currentTaxonomy: ProductTaxonomy | undefined

  for (const taxonomy of ALL_TAXONOMIES) {
    const item = taxonomy.items.find(i => i.id === itemId)
    if (item) {
      currentItem = item
      currentTaxonomy = taxonomy
      break
    }
  }

  if (!currentItem) return []

  const normalizedName = currentItem.name.toLowerCase()
  const results: Array<{
    productId: string
    productName: string
    itemId: string
    itemName: string
    builtInAustralia: 'Y' | 'N' | 'MIXED'
  }> = []

  // Search for similar materials in other products
  ALL_TAXONOMIES.forEach(taxonomy => {
    // Skip the current product
    if (taxonomy.productId === currentProductId) return

    taxonomy.items.forEach(item => {
      const itemNameNormalized = item.name.toLowerCase()

      // Match based on material type
      let isMatch = false

      if (normalizedName.includes('aluminum') || normalizedName.includes('aluminium')) {
        isMatch = itemNameNormalized.includes('aluminum') || itemNameNormalized.includes('aluminium')
      } else if (normalizedName.includes('silicon') && normalizedName.includes('poly')) {
        isMatch = itemNameNormalized.includes('polysilicon')
      } else if (normalizedName.includes('silicon') && !normalizedName.includes('poly')) {
        isMatch = itemNameNormalized.includes('silicon') && !itemNameNormalized.includes('poly')
      } else if (normalizedName.includes('graphite')) {
        isMatch = itemNameNormalized.includes('graphite')
      } else if (normalizedName.includes('nickel')) {
        isMatch = itemNameNormalized.includes('nickel')
      } else if (normalizedName.includes('cobalt')) {
        isMatch = itemNameNormalized.includes('cobalt')
      }

      if (isMatch) {
        results.push({
          productId: taxonomy.productId,
          productName: taxonomy.productName,
          itemId: item.id,
          itemName: item.name,
          builtInAustralia: item.builtInAustralia
        })
      }
    })
  })

  return results
}

// Get all materials and their cross-product summary
export function getMaterialCrossProductSummary() {
  const relationships = findCrossProductRelationships()

  return relationships.map(rel => ({
    material: rel.materialName,
    productCount: rel.usedInProducts.length,
    products: rel.usedInProducts.map(p => p.productName),
    allBuiltInAustralia: rel.usedInProducts.every(p => p.builtInAustralia === 'Y')
  }))
}
