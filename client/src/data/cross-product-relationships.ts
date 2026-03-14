import {
  ALL_TAXONOMIES
} from './taxonomy-structure';

// Cross-product material relationships for simplified 6-product database
// Shows how raw materials and components are shared across different finished products

export interface SharedMaterial {
  itemId: string;
  itemName: string;
  usedIn: {
    productId: string;
    productName: string;
    level: 'raw_material' | 'component' | 'finished_product';
  }[];
}

// Map of shared raw materials across all 6 products
export const SHARED_RAW_MATERIALS: SharedMaterial[] = [
  {
    itemId: 'S_ALUMINUM',
    itemName: 'Aluminum',
    usedIn: [
      { productId: 'P002', productName: 'Solar Panels', level: 'raw_material' },
      { productId: 'P003', productName: 'Rockets', level: 'raw_material' },
      { productId: 'P004', productName: 'Batteries', level: 'raw_material' },
      { productId: 'P005', productName: 'Steel', level: 'raw_material' }
    ]
  },
  {
    itemId: 'S_SILVER',
    itemName: 'Silver',
    usedIn: [
      { productId: 'P002', productName: 'Solar Panels', level: 'raw_material' }
    ]
  },
  {
    itemId: 'B_LITHIUM',
    itemName: 'Lithium (Spodumene)',
    usedIn: [
      { productId: 'P004', productName: 'Batteries', level: 'raw_material' }
    ]
  },
  {
    itemId: 'B_NICKEL',
    itemName: 'Nickel',
    usedIn: [
      { productId: 'P004', productName: 'Batteries', level: 'raw_material' }
    ]
  },
  {
    itemId: 'ST_IRON_ORE',
    itemName: 'Iron Ore',
    usedIn: [
      { productId: 'P005', productName: 'Steel', level: 'raw_material' }
    ]
  },
  {
    itemId: 'H_TIMBER',
    itemName: 'Timber',
    usedIn: [
      { productId: 'P001', productName: 'Houses', level: 'raw_material' }
    ]
  },
  {
    itemId: 'E_SUN',
    itemName: 'Solar Irradiance',
    usedIn: [
      { productId: 'P006', productName: 'Energy', level: 'raw_material' }
    ]
  }
];

// Find which products share a given material
export function findProductsUsingMaterial(materialId: string): SharedMaterial | undefined {
  return SHARED_RAW_MATERIALS.find(m => m.itemId === materialId);
}

// Get all shared materials for a product
export function getSharedMaterialsForProduct(productId: string): SharedMaterial[] {
  return SHARED_RAW_MATERIALS.filter(m => 
    m.usedIn.some(u => u.productId === productId)
  );
}

// Calculate material independence score (percentage of materials built in Australia)
export function calculateMaterialIndependence(productId: string): {
  totalMaterials: number;
  domesticMaterials: number;
  independencePercentage: number;
} {
  const taxonomy = ALL_TAXONOMIES.find(t => t.productId === productId);
  if (!taxonomy) {
    return { totalMaterials: 0, domesticMaterials: 0, independencePercentage: 0 };
  }

  const rawMaterials = taxonomy.items.filter(i => i.level === 'raw_material');
  const domesticMaterials = rawMaterials.filter(i => i.builtInAustralia === 'Y');
  const mixedMaterials = rawMaterials.filter(i => i.builtInAustralia === 'MIXED');

  // Count MIXED as 0.5
  const independenceScore = domesticMaterials.length + (mixedMaterials.length * 0.5);
  const independencePercentage = (independenceScore / rawMaterials.length) * 100;

  return {
    totalMaterials: rawMaterials.length,
    domesticMaterials: domesticMaterials.length + mixedMaterials.length,
    independencePercentage: Math.round(independencePercentage)
  };
}

// Independence scores for all 6 products
export const PRODUCT_INDEPENDENCE_SCORES = {
  'P001': calculateMaterialIndependence('P001'), // Houses
  'P002': calculateMaterialIndependence('P002'), // Solar
  'P003': calculateMaterialIndependence('P003'), // Rockets
  'P004': calculateMaterialIndependence('P004'), // Batteries
  'P005': calculateMaterialIndependence('P005'), // Steel
  'P006': calculateMaterialIndependence('P006'), // Energy
};

// Key dependencies between products
export const CROSS_PRODUCT_DEPENDENCIES = [
  {
    from: 'P005', // Steel
    to: 'P001', // Houses
    relationship: 'STEEL_PRODUCTS enable construction',
    materialFlow: 'Structural steel from steelmaking to house frames'
  },
  {
    from: 'P002', // Solar
    to: 'P006', // Energy
    relationship: 'Solar panels generate electricity',
    materialFlow: 'Solar farms and rooftop systems feed grid'
  },
  {
    from: 'P004', // Batteries
    to: 'P006', // Energy
    relationship: 'Battery storage enables grid firming',
    materialFlow: 'Grid-scale batteries store renewable energy'
  },
  {
    from: 'P006', // Energy
    to: 'P001', // Houses
    relationship: 'Electricity powers homes',
    materialFlow: 'Grid and behind-meter generation supply housing'
  },
  {
    from: 'P004', // Batteries
    to: 'P003', // Rockets
    relationship: 'Batteries power avionics and ground systems',
    materialFlow: 'Lithium cells for rocket support systems'
  },
  {
    from: 'P005', // Steel
    to: 'P003', // Rockets
    relationship: 'Steel alloys used in rocket structures',
    materialFlow: 'High-grade steel for tanks and engines'
  }
];

// Get supply chain statistics
export function getSupplyChainStats() {
  const stats = {
    totalProducts: ALL_TAXONOMIES.length,
    totalRawMaterials: 0,
    totalComponents: 0,
    totalFinishedProducts: 0,
    totalSupplyChains: 0,
    domesticMaterials: 0,
    importedMaterials: 0,
    mixedMaterials: 0
  };

  for (const taxonomy of ALL_TAXONOMIES) {
    stats.totalSupplyChains += taxonomy.supplyChains.length;
    
    for (const item of taxonomy.items) {
      if (item.level === 'raw_material') {
        stats.totalRawMaterials++;
        if (item.builtInAustralia === 'Y') stats.domesticMaterials++;
        else if (item.builtInAustralia === 'N') stats.importedMaterials++;
        else if (item.builtInAustralia === 'MIXED') stats.mixedMaterials++;
      } else if (item.level === 'component') {
        stats.totalComponents++;
      } else if (item.level === 'finished_product') {
        stats.totalFinishedProducts++;
      }
    }
  }

  return stats;
}

export const SUPPLY_CHAIN_STATISTICS = getSupplyChainStats();

// Get cross-product usage for a material
export function getCrossProductUsage(materialId: string): {
  material: { id: string; name: string };
  usedIn: { productId: string; productName: string; level: string }[];
} | undefined {
  const shared = SHARED_RAW_MATERIALS.find(m => m.itemId === materialId);
  if (!shared) return undefined;
  
  return {
    material: { id: shared.itemId, name: shared.itemName },
    usedIn: shared.usedIn
  };
}
