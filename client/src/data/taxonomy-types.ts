export interface TaxonomyItem {
  id: string;
  name: string;
  level: 'raw_material' | 'component' | 'finished_product';
  description?: string;
  builtInAustralia: 'Y' | 'N' | 'MIXED';
  australianCapacity?: string;
  globalContext?: string;
  dependencies: string[]; // IDs of items this depends on
  enables: string[]; // IDs of items this enables
  companies: string[];
  articlesLinks: string[];
  icon?: string;
  image?: string;
  searchTerms: string[];
  lastVerified: string;
}

export interface ProductTaxonomy {
  productId: string;
  productName: string;
  items: TaxonomyItem[];
  supplyChains: SupplyChain[];
}

export interface SupplyChain {
  id: string;
  name: string;
  description: string;
  flow: string[]; // Array of TaxonomyItem IDs in order from raw material to finished product
}
