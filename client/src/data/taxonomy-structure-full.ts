// Re-export types
export type { TaxonomyItem, ProductTaxonomy, SupplyChain } from './taxonomy-types';
import type { ProductTaxonomy, TaxonomyItem } from './taxonomy-types';

// Re-export all taxonomies from category files
export { ROCKETS_TAXONOMY, SATELLITE_TAXONOMY, SCRAMJET_TAXONOMY, ROCKET_FUEL_TAXONOMY } from './taxonomy-space';
export { SOLAR_TAXONOMY, BATTERIES_TAXONOMY, SUPERCAPACITOR_TAXONOMY, SAPS_TAXONOMY, VANADIUM_TAXONOMY } from './taxonomy-energy';
export { STEEL_TAXONOMY, GREEN_STEEL_TAXONOMY } from './taxonomy-materials';
export { CHIPS_TAXONOMY, DEFENSE_ELECTRONICS_TAXONOMY, VIDEO_HARDWARE_TAXONOMY, QUANTUM_TAXONOMY } from './taxonomy-electronics';
export { BLOOD_PRODUCTS_TAXONOMY, COCHLEAR_TAXONOMY, VACCINE_PATCH_TAXONOMY, RADIOPHARM_TAXONOMY, IMPLANTS_3D_TAXONOMY, CPAP_TAXONOMY, RADIOISOTOPE_TAXONOMY, ANTIVENOM_TAXONOMY, STERILIZATION_TAXONOMY, OPIATES_TAXONOMY, BIONIC_EYE_TAXONOMY, Q_FEVER_TAXONOMY } from './taxonomy-medical';
export { GHOST_BAT_TAXONOMY, NULKA_TAXONOMY, BUSHMASTER_TAXONOMY, BOXER_TAXONOMY, PATROL_BOAT_TAXONOMY, AUTONOMOUS_SUB_TAXONOMY } from './taxonomy-defense';
export { SHIPBUILDING_TAXONOMY, CATAMARAN_TAXONOMY, SUBMARINE_TAXONOMY, FRIGATE_TAXONOMY, ELECTRIC_SHIP_TAXONOMY } from './taxonomy-shipbuilding';
export { EXPLOSIVES_TAXONOMY, FERTILIZER_TAXONOMY, HPA_TAXONOMY, CHLORALKALI_TAXONOMY } from './taxonomy-chemicals';
export { LIGHT_AIRCRAFT_TAXONOMY, AIRCRAFT_COMPONENTS_TAXONOMY, AEROSPACE_COMPOSITES_TAXONOMY } from './taxonomy-aerospace';
export { ELECTRIC_BUS_TAXONOMY, FERRY_TAXONOMY, TRAIN_TAXONOMY } from './taxonomy-transport';
export { AG_ROBOT_TAXONOMY, MINING_TRUCK_TAXONOMY, TRAILER_TAXONOMY, BOMB_ROBOT_TAXONOMY, UNDERGROUND_LOADER_TAXONOMY } from './taxonomy-machinery';
export { PLANT_MEAT_TAXONOMY, PORK_TAXONOMY, FORMULA_TAXONOMY, CHEESE_TAXONOMY, GINGER_BEER_TAXONOMY, FROZEN_VEG_TAXONOMY } from './taxonomy-food';
export { BOOTS_TAXONOMY, FURNITURE_TAXONOMY, PAPAW_TAXONOMY, MICROPHONE_TAXONOMY, SKINCARE_TAXONOMY, SUNSCREEN_TAXONOMY, MATTRESS_TAXONOMY } from './taxonomy-consumer';
export { FARM_MACHINERY_TAXONOMY, FARM_IMPLEMENTS_TAXONOMY } from './taxonomy-agriculture';
export { MERINO_WOOL_TAXONOMY, WORKWEAR_TAXONOMY } from './taxonomy-textiles';

// Import all for the lookup function
import { ROCKETS_TAXONOMY, SATELLITE_TAXONOMY, SCRAMJET_TAXONOMY, ROCKET_FUEL_TAXONOMY } from './taxonomy-space';
import { SOLAR_TAXONOMY, BATTERIES_TAXONOMY, SUPERCAPACITOR_TAXONOMY, SAPS_TAXONOMY, VANADIUM_TAXONOMY } from './taxonomy-energy';
import { STEEL_TAXONOMY, GREEN_STEEL_TAXONOMY } from './taxonomy-materials';
import { CHIPS_TAXONOMY, DEFENSE_ELECTRONICS_TAXONOMY, VIDEO_HARDWARE_TAXONOMY, QUANTUM_TAXONOMY } from './taxonomy-electronics';
import { BLOOD_PRODUCTS_TAXONOMY, COCHLEAR_TAXONOMY, VACCINE_PATCH_TAXONOMY, RADIOPHARM_TAXONOMY, IMPLANTS_3D_TAXONOMY, CPAP_TAXONOMY, RADIOISOTOPE_TAXONOMY, ANTIVENOM_TAXONOMY, STERILIZATION_TAXONOMY, OPIATES_TAXONOMY, BIONIC_EYE_TAXONOMY, Q_FEVER_TAXONOMY } from './taxonomy-medical';
import { GHOST_BAT_TAXONOMY, NULKA_TAXONOMY, BUSHMASTER_TAXONOMY, BOXER_TAXONOMY, PATROL_BOAT_TAXONOMY, AUTONOMOUS_SUB_TAXONOMY } from './taxonomy-defense';
import { SHIPBUILDING_TAXONOMY, CATAMARAN_TAXONOMY, SUBMARINE_TAXONOMY, FRIGATE_TAXONOMY, ELECTRIC_SHIP_TAXONOMY } from './taxonomy-shipbuilding';
import { EXPLOSIVES_TAXONOMY, FERTILIZER_TAXONOMY, HPA_TAXONOMY, CHLORALKALI_TAXONOMY } from './taxonomy-chemicals';
import { LIGHT_AIRCRAFT_TAXONOMY, AIRCRAFT_COMPONENTS_TAXONOMY, AEROSPACE_COMPOSITES_TAXONOMY } from './taxonomy-aerospace';
import { ELECTRIC_BUS_TAXONOMY, FERRY_TAXONOMY, TRAIN_TAXONOMY } from './taxonomy-transport';
import { AG_ROBOT_TAXONOMY, MINING_TRUCK_TAXONOMY, TRAILER_TAXONOMY, BOMB_ROBOT_TAXONOMY, UNDERGROUND_LOADER_TAXONOMY } from './taxonomy-machinery';
import { PLANT_MEAT_TAXONOMY, PORK_TAXONOMY, FORMULA_TAXONOMY, CHEESE_TAXONOMY, GINGER_BEER_TAXONOMY, FROZEN_VEG_TAXONOMY } from './taxonomy-food';
import { BOOTS_TAXONOMY, FURNITURE_TAXONOMY, PAPAW_TAXONOMY, MICROPHONE_TAXONOMY, SKINCARE_TAXONOMY, SUNSCREEN_TAXONOMY, MATTRESS_TAXONOMY } from './taxonomy-consumer';
import { FARM_MACHINERY_TAXONOMY, FARM_IMPLEMENTS_TAXONOMY } from './taxonomy-agriculture';
import { MERINO_WOOL_TAXONOMY, WORKWEAR_TAXONOMY } from './taxonomy-textiles';

// Map of all taxonomies by product ID
const TAXONOMY_MAP: Record<string, ProductTaxonomy> = {
  // Space
  'P0001': ROCKETS_TAXONOMY,
  'P0033': SATELLITE_TAXONOMY,
  'P0034': SCRAMJET_TAXONOMY,
  'P0056': ROCKET_FUEL_TAXONOMY,
  // Energy
  'P0003': SOLAR_TAXONOMY,
  'P0005': BATTERIES_TAXONOMY,
  'P0007': SUPERCAPACITOR_TAXONOMY,
  'P0039': SAPS_TAXONOMY,
  'P0051': VANADIUM_TAXONOMY,
  // Materials
  'P0004': STEEL_TAXONOMY,
  'P0049': GREEN_STEEL_TAXONOMY,
  // Electronics
  'P0006': CHIPS_TAXONOMY,
  'P0042': DEFENSE_ELECTRONICS_TAXONOMY,
  'P0043': VIDEO_HARDWARE_TAXONOMY,
  'P0050': QUANTUM_TAXONOMY,
  // Medical & Biotech
  'P0008': COCHLEAR_TAXONOMY,
  'P0009': VACCINE_PATCH_TAXONOMY,
  'P0010': RADIOPHARM_TAXONOMY,
  'P0011': IMPLANTS_3D_TAXONOMY,
  'P0012': CPAP_TAXONOMY,
  'P0054': RADIOISOTOPE_TAXONOMY,
  'P0068': BLOOD_PRODUCTS_TAXONOMY,
  'P0069': ANTIVENOM_TAXONOMY,
  'P0070': STERILIZATION_TAXONOMY,
  'P0073': OPIATES_TAXONOMY,
  'P0075': BIONIC_EYE_TAXONOMY,
  'P0083': Q_FEVER_TAXONOMY,
  // Defense
  'P0013': GHOST_BAT_TAXONOMY,
  'P0014': NULKA_TAXONOMY,
  'P0015': BUSHMASTER_TAXONOMY,
  'P0016': BOXER_TAXONOMY,
  'P0017': PATROL_BOAT_TAXONOMY,
  'P0055': AUTONOMOUS_SUB_TAXONOMY,
  // Shipbuilding & Marine
  'P0058': CATAMARAN_TAXONOMY,
  'P0059': SUBMARINE_TAXONOMY,
  'P0060': FRIGATE_TAXONOMY,
  'P0061': ELECTRIC_SHIP_TAXONOMY,
  'P0076': SHIPBUILDING_TAXONOMY,
  // Chemicals
  'P0062': EXPLOSIVES_TAXONOMY,
  'P0063': FERTILIZER_TAXONOMY,
  'P0064': HPA_TAXONOMY,
  'P0065': CHLORALKALI_TAXONOMY,
  // Aerospace & Aviation
  'P0066': LIGHT_AIRCRAFT_TAXONOMY,
  'P0067': AIRCRAFT_COMPONENTS_TAXONOMY,
  'P0078': AEROSPACE_COMPOSITES_TAXONOMY,
  // Transport
  'P0035': ELECTRIC_BUS_TAXONOMY,
  'P0036': FERRY_TAXONOMY,
  'P0037': TRAIN_TAXONOMY,
  // Machinery & Robotics
  'P0023': AG_ROBOT_TAXONOMY,
  'P0024': MINING_TRUCK_TAXONOMY,
  'P0025': TRAILER_TAXONOMY,
  'P0026': BOMB_ROBOT_TAXONOMY,
  'P0027': UNDERGROUND_LOADER_TAXONOMY,
  // Food & Beverage
  'P0018': PLANT_MEAT_TAXONOMY,
  'P0019': PORK_TAXONOMY,
  'P0020': FORMULA_TAXONOMY,
  'P0021': CHEESE_TAXONOMY,
  'P0022': GINGER_BEER_TAXONOMY,
  'P0053': FROZEN_VEG_TAXONOMY,
  // Consumer Goods
  'P0028': BOOTS_TAXONOMY,
  'P0029': FURNITURE_TAXONOMY,
  'P0030': PAPAW_TAXONOMY,
  'P0031': MICROPHONE_TAXONOMY,
  'P0032': SKINCARE_TAXONOMY,
  'P0047': SUNSCREEN_TAXONOMY,
  'P0048': MATTRESS_TAXONOMY,
  // Agriculture
  'P0071': FARM_MACHINERY_TAXONOMY,
  'P0072': FARM_IMPLEMENTS_TAXONOMY,
  // Textiles & Apparel
  'P0074': MERINO_WOOL_TAXONOMY,
  'P0081': WORKWEAR_TAXONOMY,
};

// Helper function to get taxonomy by product ID
export function getTaxonomyByProductId(productId: string): ProductTaxonomy | undefined {
  return TAXONOMY_MAP[productId];
}

// Helper function to get items by level
export function getTaxonomyItemsByLevel(taxonomy: ProductTaxonomy, level: TaxonomyItem['level']): TaxonomyItem[] {
  return taxonomy.items.filter(item => item.level === level);
}

// Helper function to trace supply chain dependencies
export function getSupplyChainPath(taxonomy: ProductTaxonomy, targetItemId: string): TaxonomyItem[] {
  const visited = new Set<string>();
  const path: TaxonomyItem[] = [];
  
  function tracePath(itemId: string): boolean {
    if (visited.has(itemId)) return false;
    visited.add(itemId);
    
    const item = taxonomy.items.find(i => i.id === itemId);
    if (!item) return false;
    
    // If this item has dependencies, trace them first
    for (const depId of item.dependencies) {
      if (tracePath(depId)) {
        const depItem = taxonomy.items.find(i => i.id === depId);
        if (depItem && !path.find(p => p.id === depId)) {
          path.push(depItem);
        }
      }
    }
    
    // Add current item
    if (!path.find(p => p.id === itemId)) {
      path.push(item);
    }
    
    return true;
  }
  
  tracePath(targetItemId);
  return path;
}
