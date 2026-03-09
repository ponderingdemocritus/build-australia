import {
  // Space
  ROCKETS_TAXONOMY, SATELLITE_TAXONOMY, SCRAMJET_TAXONOMY, ROCKET_FUEL_TAXONOMY,
  // Energy
  SOLAR_TAXONOMY, BATTERIES_TAXONOMY, SUPERCAPACITOR_TAXONOMY, SAPS_TAXONOMY, VANADIUM_TAXONOMY,
  // Materials
  STEEL_TAXONOMY, GREEN_STEEL_TAXONOMY,
  // Electronics
  CHIPS_TAXONOMY, DEFENSE_ELECTRONICS_TAXONOMY, VIDEO_HARDWARE_TAXONOMY, QUANTUM_TAXONOMY,
  // Medical & Biotech
  BLOOD_PRODUCTS_TAXONOMY, COCHLEAR_TAXONOMY, VACCINE_PATCH_TAXONOMY, RADIOPHARM_TAXONOMY,
  IMPLANTS_3D_TAXONOMY, CPAP_TAXONOMY, RADIOISOTOPE_TAXONOMY, ANTIVENOM_TAXONOMY,
  STERILIZATION_TAXONOMY, OPIATES_TAXONOMY, BIONIC_EYE_TAXONOMY, Q_FEVER_TAXONOMY,
  // Defense
  GHOST_BAT_TAXONOMY, NULKA_TAXONOMY, BUSHMASTER_TAXONOMY, BOXER_TAXONOMY,
  PATROL_BOAT_TAXONOMY, AUTONOMOUS_SUB_TAXONOMY,
  // Shipbuilding & Marine
  SHIPBUILDING_TAXONOMY, CATAMARAN_TAXONOMY, SUBMARINE_TAXONOMY, FRIGATE_TAXONOMY, ELECTRIC_SHIP_TAXONOMY,
  // Chemicals
  EXPLOSIVES_TAXONOMY, FERTILIZER_TAXONOMY, HPA_TAXONOMY, CHLORALKALI_TAXONOMY,
  // Aerospace & Aviation
  LIGHT_AIRCRAFT_TAXONOMY, AIRCRAFT_COMPONENTS_TAXONOMY, AEROSPACE_COMPOSITES_TAXONOMY,
  // Transport
  ELECTRIC_BUS_TAXONOMY, FERRY_TAXONOMY, TRAIN_TAXONOMY,
  // Machinery & Robotics
  AG_ROBOT_TAXONOMY, MINING_TRUCK_TAXONOMY, TRAILER_TAXONOMY, BOMB_ROBOT_TAXONOMY, UNDERGROUND_LOADER_TAXONOMY,
  // Food & Beverage
  PLANT_MEAT_TAXONOMY, PORK_TAXONOMY, FORMULA_TAXONOMY, CHEESE_TAXONOMY, GINGER_BEER_TAXONOMY, FROZEN_VEG_TAXONOMY,
  // Consumer Goods
  BOOTS_TAXONOMY, FURNITURE_TAXONOMY, PAPAW_TAXONOMY, MICROPHONE_TAXONOMY, SKINCARE_TAXONOMY, SUNSCREEN_TAXONOMY, MATTRESS_TAXONOMY,
  // Agriculture
  FARM_MACHINERY_TAXONOMY, FARM_IMPLEMENTS_TAXONOMY,
  // Textiles & Apparel
  MERINO_WOOL_TAXONOMY, WORKWEAR_TAXONOMY,
} from './taxonomy-structure'
import type { TaxonomyItem, ProductTaxonomy } from './taxonomy-structure'

// Map of all taxonomies by product ID
const ALL_TAXONOMIES: ProductTaxonomy[] = [
  // Space
  ROCKETS_TAXONOMY, SATELLITE_TAXONOMY, SCRAMJET_TAXONOMY, ROCKET_FUEL_TAXONOMY,
  // Energy
  SOLAR_TAXONOMY, BATTERIES_TAXONOMY, SUPERCAPACITOR_TAXONOMY, SAPS_TAXONOMY, VANADIUM_TAXONOMY,
  // Materials
  STEEL_TAXONOMY, GREEN_STEEL_TAXONOMY,
  // Electronics
  CHIPS_TAXONOMY, DEFENSE_ELECTRONICS_TAXONOMY, VIDEO_HARDWARE_TAXONOMY, QUANTUM_TAXONOMY,
  // Medical & Biotech
  BLOOD_PRODUCTS_TAXONOMY, COCHLEAR_TAXONOMY, VACCINE_PATCH_TAXONOMY, RADIOPHARM_TAXONOMY,
  IMPLANTS_3D_TAXONOMY, CPAP_TAXONOMY, RADIOISOTOPE_TAXONOMY, ANTIVENOM_TAXONOMY,
  STERILIZATION_TAXONOMY, OPIATES_TAXONOMY, BIONIC_EYE_TAXONOMY, Q_FEVER_TAXONOMY,
  // Defense
  GHOST_BAT_TAXONOMY, NULKA_TAXONOMY, BUSHMASTER_TAXONOMY, BOXER_TAXONOMY,
  PATROL_BOAT_TAXONOMY, AUTONOMOUS_SUB_TAXONOMY,
  // Shipbuilding & Marine
  SHIPBUILDING_TAXONOMY, CATAMARAN_TAXONOMY, SUBMARINE_TAXONOMY, FRIGATE_TAXONOMY, ELECTRIC_SHIP_TAXONOMY,
  // Chemicals
  EXPLOSIVES_TAXONOMY, FERTILIZER_TAXONOMY, HPA_TAXONOMY, CHLORALKALI_TAXONOMY,
  // Aerospace & Aviation
  LIGHT_AIRCRAFT_TAXONOMY, AIRCRAFT_COMPONENTS_TAXONOMY, AEROSPACE_COMPOSITES_TAXONOMY,
  // Transport
  ELECTRIC_BUS_TAXONOMY, FERRY_TAXONOMY, TRAIN_TAXONOMY,
  // Machinery & Robotics
  AG_ROBOT_TAXONOMY, MINING_TRUCK_TAXONOMY, TRAILER_TAXONOMY, BOMB_ROBOT_TAXONOMY, UNDERGROUND_LOADER_TAXONOMY,
  // Food & Beverage
  PLANT_MEAT_TAXONOMY, PORK_TAXONOMY, FORMULA_TAXONOMY, CHEESE_TAXONOMY, GINGER_BEER_TAXONOMY, FROZEN_VEG_TAXONOMY,
  // Consumer Goods
  BOOTS_TAXONOMY, FURNITURE_TAXONOMY, PAPAW_TAXONOMY, MICROPHONE_TAXONOMY, SKINCARE_TAXONOMY, SUNSCREEN_TAXONOMY, MATTRESS_TAXONOMY,
  // Agriculture
  FARM_MACHINERY_TAXONOMY, FARM_IMPLEMENTS_TAXONOMY,
  // Textiles & Apparel
  MERINO_WOOL_TAXONOMY, WORKWEAR_TAXONOMY,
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

      // Track raw materials and key shared components
      const sharedComponentKeywords = [
        'polysilicon', 'silicon', 'aluminum', 'aluminium', 'steel', 'titanium',
        'lithium', 'copper', 'carbon fiber', 'carbon fibre', 'composite',
        'rare earth', 'nickel', 'cobalt', 'graphite', 'zinc', 'manganese',
        'rubber', 'glass', 'ceramic', 'polymer', 'epoxy', 'resin',
      ]
      if (item.level === 'raw_material' ||
          (item.level === 'component' && sharedComponentKeywords.some(key => normalizedName.includes(key)))) {

        // Create a key based on the material type
        let key = normalizedName

        // Special handling for related materials (normalize variants)
        if (normalizedName.includes('aluminum') || normalizedName.includes('aluminium')) {
          key = 'aluminum'
        } else if (normalizedName.includes('silicon') && !normalizedName.includes('poly')) {
          key = 'silicon_metal'
        } else if (normalizedName.includes('polysilicon')) {
          key = 'polysilicon'
        } else if (normalizedName.includes('carbon fiber') || normalizedName.includes('carbon fibre')) {
          key = 'carbon_fiber'
        } else if (normalizedName.includes('rare earth')) {
          key = 'rare_earth'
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

      // Match based on material type using normalized matching pairs
      let isMatch = false

      const materialMatchers: Array<{ test: (n: string) => boolean; match: (n: string) => boolean }> = [
        { test: n => (n.includes('aluminum') || n.includes('aluminium')), match: n => (n.includes('aluminum') || n.includes('aluminium')) },
        { test: n => (n.includes('silicon') && n.includes('poly')), match: n => n.includes('polysilicon') },
        { test: n => (n.includes('silicon') && !n.includes('poly')), match: n => (n.includes('silicon') && !n.includes('poly')) },
        { test: n => (n.includes('carbon fiber') || n.includes('carbon fibre')), match: n => (n.includes('carbon fiber') || n.includes('carbon fibre')) },
        { test: n => n.includes('rare earth'), match: n => n.includes('rare earth') },
        { test: n => n.includes('graphite'), match: n => n.includes('graphite') },
        { test: n => n.includes('nickel'), match: n => n.includes('nickel') },
        { test: n => n.includes('cobalt'), match: n => n.includes('cobalt') },
        { test: n => n.includes('lithium'), match: n => n.includes('lithium') },
        { test: n => n.includes('titanium'), match: n => n.includes('titanium') },
        { test: n => n.includes('copper'), match: n => n.includes('copper') },
        { test: n => n.includes('steel'), match: n => n.includes('steel') },
        { test: n => n.includes('zinc'), match: n => n.includes('zinc') },
        { test: n => n.includes('manganese'), match: n => n.includes('manganese') },
      ]

      for (const matcher of materialMatchers) {
        if (matcher.test(normalizedName) && matcher.match(itemNameNormalized)) {
          isMatch = true
          break
        }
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
