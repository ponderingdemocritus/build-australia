import type { ProductTaxonomy } from './taxonomy-types';

export const STEEL_TAXONOMY: ProductTaxonomy = {
  productId: 'P0004',
  productName: 'Steel',
  items: [
    {
      id: 'ST_IRON_ORE',
      name: 'Iron Ore',
      level: 'raw_material',
      description: 'Iron oxide mined from Pilbara region',
      builtInAustralia: 'Y',
      australianCapacity: 'World\'s largest iron ore exporter, BHP and Rio Tinto dominate',
      globalContext: 'Australia supplies ~38% of global iron ore',
      dependencies: [],
      enables: ['ST_PIG_IRON'],
      companies: [],
      articlesLinks: ['L0009', 'L0010'],
      icon: '🪨',
      searchTerms: ['iron ore', 'mining', 'pilbara'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'ST_COAL',
      name: 'Coking Coal',
      level: 'raw_material',
      description: 'Coal for blast furnace fuel and reducing agent',
      builtInAustralia: 'Y',
      australianCapacity: 'Major coking coal producer',
      globalContext: 'Essential for traditional blast furnace steelmaking',
      dependencies: [],
      enables: ['ST_PIG_IRON'],
      companies: [],
      articlesLinks: [],
      icon: '⚫',
      searchTerms: ['coal', 'coking coal', 'metallurgical coal'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'ST_PIG_IRON',
      name: 'Pig Iron / DRI',
      level: 'component',
      description: 'Reduced iron from blast furnace or DRI process',
      builtInAustralia: 'Y',
      australianCapacity: 'BlueScope produces ~3.2M tonnes annually, transitioning to DRI-ESF',
      globalContext: 'Blast furnace traditional, DRI emerging as green alternative',
      dependencies: ['ST_IRON_ORE', 'ST_COAL'],
      enables: ['ST_CRUDE_STEEL'],
      companies: ['C0004', 'C0005', 'C0006'],
      articlesLinks: ['L0009', 'L0010'],
      icon: '🔶',
      searchTerms: ['pig iron', 'DRI', 'direct reduced iron'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'ST_CRUDE_STEEL',
      name: 'Crude Steel',
      level: 'component',
      description: 'Molten steel from basic oxygen furnace',
      builtInAustralia: 'Y',
      australianCapacity: 'Port Kembla and Whyalla produce crude steel',
      globalContext: 'China produces >50% of global steel',
      dependencies: ['ST_PIG_IRON'],
      enables: ['FP_STEEL'],
      companies: ['C0004', 'C0005', 'C0006'],
      articlesLinks: ['L0009', 'L0010'],
      icon: '🔥',
      searchTerms: ['crude steel', 'molten steel', 'BOF'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'FP_STEEL',
      name: 'Finished Steel Products',
      level: 'finished_product',
      description: 'Rolled, formed, or coated steel products',
      builtInAustralia: 'Y',
      australianCapacity: 'BlueScope, InfraBuild produce various steel products',
      globalContext: 'Diverse steel products for construction, manufacturing',
      dependencies: ['ST_CRUDE_STEEL'],
      enables: [],
      companies: ['C0004', 'C0005', 'C0006'],
      articlesLinks: ['L0009', 'L0010'],
      icon: '🏗️',
      searchTerms: ['steel', 'steel products', 'construction steel'],
      lastVerified: '03/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'STEEL_MAIN',
      name: 'Traditional Steel Production',
      description: 'Blast furnace route from ore to finished steel',
      flow: ['ST_IRON_ORE', 'ST_PIG_IRON', 'ST_CRUDE_STEEL', 'FP_STEEL']
    }
  ]
};

export const GREEN_STEEL_TAXONOMY: ProductTaxonomy = {
  productId: 'P0049',
  productName: 'Green Steel',
  items: [
    // Raw Materials
    { id: 'GS_IRON_ORE', name: 'Iron Ore', level: 'raw_material', description: 'Whyalla sources iron ore from nearby Middleback Ranges', builtInAustralia: 'Y', dependencies: [], enables: ['GS_DRI'], companies: [], articlesLinks: [], icon: '🪨', searchTerms: ['iron ore', 'Middleback Ranges', 'Whyalla iron ore', 'mining'], lastVerified: '25/11/2025' },
    { id: 'GS_HYDROGEN', name: 'Green Hydrogen', level: 'raw_material', description: 'Hydrogen electrolysis planned at Whyalla using renewable energy, still in development', builtInAustralia: 'MIXED', dependencies: [], enables: ['GS_DRI'], companies: [], articlesLinks: [], icon: '💧', searchTerms: ['green hydrogen', 'electrolysis', 'hydrogen production', 'renewable hydrogen'], lastVerified: '25/11/2025' },
    { id: 'GS_RENEWABLE', name: 'Renewable Electricity', level: 'raw_material', description: 'SA has 70%+ renewable grid, wind and solar available for electrolysis', builtInAustralia: 'Y', dependencies: [], enables: ['GS_DRI', 'GS_EAF'], companies: [], articlesLinks: [], icon: '⚡', searchTerms: ['renewable energy', 'wind power', 'solar power', 'South Australia renewables'], lastVerified: '25/11/2025' },
    // Components
    { id: 'GS_DRI', name: 'Direct Reduced Iron (Green DRI)', level: 'component', description: 'Planned DRI production using green hydrogen at Whyalla, replacing blast furnace by 2030s', builtInAustralia: 'MIXED', dependencies: ['GS_IRON_ORE', 'GS_HYDROGEN'], enables: ['GS_EAF'], companies: ['C0005'], articlesLinks: [], icon: '🔶', searchTerms: ['DRI', 'direct reduced iron', 'green DRI', 'hydrogen reduction'], lastVerified: '25/11/2025' },
    { id: 'GS_EAF', name: 'Electric Arc Furnace Steel', level: 'component', description: 'Electric Steelmaking Furnace (ESF) planned at Whyalla to replace BOF, powered by renewables', builtInAustralia: 'MIXED', dependencies: ['GS_DRI', 'GS_RENEWABLE'], enables: ['GS_PRODUCT'], companies: ['C0005'], articlesLinks: [], icon: '⚡', searchTerms: ['electric arc furnace', 'EAF', 'ESF', 'electric steelmaking'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'GS_PRODUCT', name: 'Green Steel Products', level: 'finished_product', description: 'Whyalla Steelworks transitioning to green steel under $2.4B federal/state rescue package. Target: near-zero emissions steel by 2030s.', builtInAustralia: 'Y', dependencies: ['GS_EAF'], enables: [], companies: ['C0005'], articlesLinks: ['L0009'], icon: '🏗️', searchTerms: ['green steel', 'Whyalla', 'zero emissions steel', 'sustainable steel', 'GFG Alliance'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'GS_MAIN', name: 'Green Steel Production', description: 'Iron ore to green DRI to electric arc furnace to finished green steel products', flow: ['GS_IRON_ORE', 'GS_DRI', 'GS_EAF', 'GS_PRODUCT'] },
    { id: 'GS_ENERGY', name: 'Energy Supply Chain', description: 'Renewable electricity to electric arc furnace to finished green steel products', flow: ['GS_RENEWABLE', 'GS_EAF', 'GS_PRODUCT'] }
  ]
};
