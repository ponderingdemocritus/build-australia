export interface TaxonomyItem {
  id: string;
  name: string;
  level: 'raw_material' | 'component' | 'finished_product';
  description?: string;
  builtInAustralia: 'Y' | 'N' | 'MIXED';
  australianCapacity?: string;
  globalContext?: string;
  dependencies: string[];
  enables: string[];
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
  flow: string[];
}
