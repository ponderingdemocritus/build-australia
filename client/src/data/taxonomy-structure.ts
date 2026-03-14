// Simplified taxonomy structure - 6 core products only
// Houses, Solar Panels, Rockets, Batteries, Steel, Energy

import type { TaxonomyItem, ProductTaxonomy } from './taxonomy-types';
export type { TaxonomyItem, ProductTaxonomy, SupplyChain } from './taxonomy-types';

// Import all simplified taxonomies
import { HOUSES_TAXONOMY } from './taxonomy-houses';
import { SOLAR_TAXONOMY } from './taxonomy-solar';
import { ROCKETS_TAXONOMY } from './taxonomy-rockets';
import { BATTERIES_TAXONOMY } from './taxonomy-batteries';
import { STEEL_TAXONOMY } from './taxonomy-steel';
import { ENERGY_TAXONOMY } from './taxonomy-energy';

// Export all taxonomies
export {
  HOUSES_TAXONOMY,
  SOLAR_TAXONOMY,
  ROCKETS_TAXONOMY,
  BATTERIES_TAXONOMY,
  STEEL_TAXONOMY,
  ENERGY_TAXONOMY
};

// Array of all taxonomies for iteration
export const ALL_TAXONOMIES = [
  HOUSES_TAXONOMY,
  SOLAR_TAXONOMY,
  ROCKETS_TAXONOMY,
  BATTERIES_TAXONOMY,
  STEEL_TAXONOMY,
  ENERGY_TAXONOMY
];

// Helper function to get taxonomy by product ID
export function getTaxonomyByProductId(productId: string): ProductTaxonomy | undefined {
  return ALL_TAXONOMIES.find(t => t.productId === productId);
}

// Helper function to get taxonomy by product name
export function getTaxonomyByName(name: string): ProductTaxonomy | undefined {
  return ALL_TAXONOMIES.find(t => 
    t.productName.toLowerCase() === name.toLowerCase()
  );
}

// Helper function to get item by ID across all taxonomies
export function getTaxonomyItemById(itemId: string): { item: TaxonomyItem; taxonomy: ProductTaxonomy } | undefined {
  for (const taxonomy of ALL_TAXONOMIES) {
    const item = taxonomy.items.find(i => i.id === itemId);
    if (item) {
      return { item, taxonomy };
    }
  }
  return undefined;
}

// Get all raw materials across all taxonomies
export function getAllRawMaterials(): { item: TaxonomyItem; taxonomy: ProductTaxonomy }[] {
  const materials: { item: TaxonomyItem; taxonomy: ProductTaxonomy }[] = [];
  for (const taxonomy of ALL_TAXONOMIES) {
    for (const item of taxonomy.items) {
      if (item.level === 'raw_material') {
        materials.push({ item, taxonomy });
      }
    }
  }
  return materials;
}

// Get all components across all taxonomies
export function getAllComponents(): { item: TaxonomyItem; taxonomy: ProductTaxonomy }[] {
  const components: { item: TaxonomyItem; taxonomy: ProductTaxonomy }[] = [];
  for (const taxonomy of ALL_TAXONOMIES) {
    for (const item of taxonomy.items) {
      if (item.level === 'component') {
        components.push({ item, taxonomy });
      }
    }
  }
  return components;
}

// Get all finished products across all taxonomies
export function getAllFinishedProducts(): { item: TaxonomyItem; taxonomy: ProductTaxonomy }[] {
  const products: { item: TaxonomyItem; taxonomy: ProductTaxonomy }[] = [];
  for (const taxonomy of ALL_TAXONOMIES) {
    for (const item of taxonomy.items) {
      if (item.level === 'finished_product') {
        products.push({ item, taxonomy });
      }
    }
  }
  return products;
}

// Get items by level for a specific taxonomy
export function getTaxonomyItemsByLevel(taxonomy: ProductTaxonomy, level: 'raw_material' | 'component' | 'finished_product'): TaxonomyItem[] {
  return taxonomy.items.filter(item => item.level === level);
}

// Get supply chain path (all items in a supply chain flow)
export function getSupplyChainPath(taxonomy: ProductTaxonomy, supplyChainId: string): TaxonomyItem[] {
  const chain = taxonomy.supplyChains.find(sc => sc.id === supplyChainId);
  if (!chain) return [];
  return chain.flow.map(id => taxonomy.items.find(item => item.id === id)!).filter(Boolean);
}

// Statistics for the simplified database
export const DATABASE_STATS = {
  totalProducts: 6,
  totalTaxonomies: 6,
  totalRawMaterials: getAllRawMaterials().length,
  totalComponents: getAllComponents().length,
  totalFinishedProducts: getAllFinishedProducts().length,
  totalSupplyChains: ALL_TAXONOMIES.reduce((acc, t) => acc + t.supplyChains.length, 0)
};
