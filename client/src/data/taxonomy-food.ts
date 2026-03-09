import type { ProductTaxonomy } from './taxonomy-types';

export const PLANT_MEAT_TAXONOMY: ProductTaxonomy = {
  productId: 'P0018',
  productName: 'Plant-Based Meat',
  items: [
    { id: 'PM_SOY', name: 'Australian Soy Protein', level: 'raw_material', description: 'Soy grown in northern NSW and QLD, some processing domestic', builtInAustralia: 'Y', dependencies: [], enables: ['PM_PROTEIN'], companies: [], articlesLinks: [], icon: '🌱', searchTerms: ['soy protein', 'soybean', 'plant protein', 'australian soy'], lastVerified: '25/11/2025' },
    { id: 'PM_COCONUT', name: 'Coconut Oil', level: 'raw_material', description: 'Imported from Southeast Asian suppliers for fat content', builtInAustralia: 'N', dependencies: [], enables: ['PM_BLEND'], companies: [], articlesLinks: [], icon: '🥥', searchTerms: ['coconut oil', 'plant fat', 'imported oil'], lastVerified: '25/11/2025' },
    { id: 'PM_FLAVOUR', name: 'Natural Flavourings & Colours', level: 'raw_material', description: 'Some domestic flavour houses, specialty ingredients imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['PM_BLEND'], companies: [], articlesLinks: [], icon: '🧪', searchTerms: ['natural flavouring', 'food colouring', 'flavour ingredient', 'food additive'], lastVerified: '25/11/2025' },
    { id: 'PM_PROTEIN', name: 'Textured Plant Protein', level: 'component', description: 'v2food extrudes plant protein at Wodonga facility using CSIRO technology', builtInAustralia: 'Y', dependencies: ['PM_SOY'], enables: ['PM_PRODUCT'], companies: ['C0021'], articlesLinks: [], icon: '🥩', searchTerms: ['textured protein', 'plant protein extrusion', 'TVP', 'CSIRO'], lastVerified: '25/11/2025' },
    { id: 'PM_BLEND', name: 'Flavour & Fat Blend', level: 'component', description: 'Proprietary formulation blended at Wodonga', builtInAustralia: 'Y', dependencies: ['PM_COCONUT', 'PM_FLAVOUR'], enables: ['PM_PRODUCT'], companies: ['C0021'], articlesLinks: [], icon: '⚗️', searchTerms: ['flavour blend', 'fat formulation', 'proprietary blend'], lastVerified: '25/11/2025' },
    { id: 'PM_PRODUCT', name: 'Plant-Based Meat Products', level: 'finished_product', description: 'v2food manufactures burger patties, mince, sausages at Wodonga, VIC. CSIRO co-developed. Sold at Hungry Jack\'s and supermarkets.', builtInAustralia: 'Y', dependencies: ['PM_PROTEIN', 'PM_BLEND'], enables: [], companies: ['C0021'], articlesLinks: [], icon: '🍔', searchTerms: ['plant-based meat', 'v2food', 'meat alternative', 'plant burger', 'Wodonga'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'PM_MAIN', name: 'Plant Protein Supply Chain', description: 'Soy protein extrusion to finished plant-based meat products', flow: ['PM_SOY', 'PM_PROTEIN', 'PM_PRODUCT'] },
    { id: 'PM_FLAVOUR_CHAIN', name: 'Flavour & Fat Supply Chain', description: 'Coconut oil and flavourings blended into finished products', flow: ['PM_COCONUT', 'PM_BLEND', 'PM_PRODUCT'] }
  ]
};

export const PORK_TAXONOMY: ProductTaxonomy = {
  productId: 'P0019',
  productName: 'Processed Pork',
  items: [
    { id: 'PK_PIGS', name: 'Australian Pork (Live Animals)', level: 'raw_material', description: 'SunPork is vertically integrated - breeds pigs across QLD, NSW, SA farms', builtInAustralia: 'Y', dependencies: [], enables: ['PK_SLAUGHTER'], companies: [], articlesLinks: [], icon: '🐷', searchTerms: ['pork', 'pig farming', 'livestock', 'australian pork'], lastVerified: '25/11/2025' },
    { id: 'PK_FEED', name: 'Animal Feed (Grain)', level: 'raw_material', description: 'Domestic grain production for pig feed', builtInAustralia: 'Y', dependencies: [], enables: ['PK_SLAUGHTER'], companies: [], articlesLinks: [], icon: '🌾', searchTerms: ['animal feed', 'grain', 'pig feed', 'stockfeed'], lastVerified: '25/11/2025' },
    { id: 'PK_SLAUGHTER', name: 'Primary Processing (Slaughter/Butchery)', level: 'component', description: 'SunPork operates processing facilities in QLD', builtInAustralia: 'Y', dependencies: ['PK_PIGS', 'PK_FEED'], enables: ['PK_PRODUCT'], companies: ['C0022'], articlesLinks: [], icon: '🔪', searchTerms: ['pork processing', 'slaughter', 'butchery', 'abattoir'], lastVerified: '25/11/2025' },
    { id: 'PK_CURING', name: 'Curing, Smoking & Value-Adding', level: 'component', description: 'Bacon, ham, smallgoods processing at SunPork facilities', builtInAustralia: 'Y', dependencies: ['PK_SLAUGHTER'], enables: ['PK_PRODUCT'], companies: ['C0022'], articlesLinks: [], icon: '🥓', searchTerms: ['curing', 'smoking', 'smallgoods', 'bacon processing', 'ham'], lastVerified: '25/11/2025' },
    { id: 'PK_PRODUCT', name: 'Processed Pork Products', level: 'finished_product', description: 'SunPork Fresh Foods is Australia\'s largest vertically-integrated pork producer. Supplies fresh pork, bacon, ham to Woolworths, Coles, and food service.', builtInAustralia: 'Y', dependencies: ['PK_CURING'], enables: [], companies: ['C0022'], articlesLinks: [], icon: '🍖', searchTerms: ['processed pork', 'SunPork', 'bacon', 'ham', 'smallgoods'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'PK_MAIN', name: 'Pork Processing Supply Chain', description: 'Full chain from pig farming to processed pork products', flow: ['PK_PIGS', 'PK_SLAUGHTER', 'PK_CURING', 'PK_PRODUCT'] }
  ]
};

export const FORMULA_TAXONOMY: ProductTaxonomy = {
  productId: 'P0020',
  productName: 'Infant Formula',
  items: [
    { id: 'IF_MILK', name: 'Fresh Cow\'s Milk', level: 'raw_material', description: 'Sourced from Australian dairy farms, clean green pasture-fed', builtInAustralia: 'Y', dependencies: [], enables: ['IF_WHEY'], companies: [], articlesLinks: [], icon: '🥛', searchTerms: ['fresh milk', 'dairy', 'cow milk', 'pasture-fed'], lastVerified: '25/11/2025' },
    { id: 'IF_VITAMINS', name: 'Vitamins & Minerals Premix', level: 'raw_material', description: 'Some vitamins domestic, specialist micronutrients imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['IF_BLEND'], companies: [], articlesLinks: [], icon: '💊', searchTerms: ['vitamins', 'minerals', 'premix', 'micronutrients'], lastVerified: '25/11/2025' },
    { id: 'IF_WHEY', name: 'Whey Protein Concentrate', level: 'component', description: 'Milk fractionated into whey and casein at Australian dairy processing plants', builtInAustralia: 'Y', dependencies: ['IF_MILK'], enables: ['IF_BLEND'], companies: [], articlesLinks: [], icon: '🧪', searchTerms: ['whey protein', 'milk fractionation', 'casein', 'dairy processing'], lastVerified: '25/11/2025' },
    { id: 'IF_BLEND', name: 'Fortified Formula Blend', level: 'component', description: 'Mumamoo blends whey, vitamins, DHA/ARA at South Australian facility to meet FSANZ standards', builtInAustralia: 'Y', dependencies: ['IF_WHEY', 'IF_VITAMINS'], enables: ['IF_PRODUCT'], companies: ['C0023'], articlesLinks: [], icon: '⚗️', searchTerms: ['formula blend', 'fortified blend', 'FSANZ', 'DHA'], lastVerified: '25/11/2025' },
    { id: 'IF_PRODUCT', name: 'Infant Formula', level: 'finished_product', description: 'Mumamoo produces premium infant formula in SA. Strong export demand to China and Southeast Asia driven by trust in Australian dairy quality.', builtInAustralia: 'Y', dependencies: ['IF_BLEND'], enables: [], companies: ['C0023'], articlesLinks: [], icon: '🍼', searchTerms: ['infant formula', 'baby formula', 'Mumamoo', 'dairy export', 'premium formula'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'IF_MAIN', name: 'Infant Formula Supply Chain', description: 'Full chain from fresh milk to finished infant formula', flow: ['IF_MILK', 'IF_WHEY', 'IF_BLEND', 'IF_PRODUCT'] }
  ]
};

export const CHEESE_TAXONOMY: ProductTaxonomy = {
  productId: 'P0021',
  productName: 'Cheese & Vegemite',
  items: [
    { id: 'CH_MILK', name: 'Fresh Milk', level: 'raw_material', description: 'Sourced from dairy farms in Bega Valley and southern NSW', builtInAustralia: 'Y', dependencies: [], enables: ['CH_CURD'], companies: [], articlesLinks: [], icon: '🥛', searchTerms: ['fresh milk', 'dairy', 'Bega Valley', 'raw milk'], lastVerified: '25/11/2025' },
    { id: 'CH_YEAST', name: 'Yeast Extract (for Vegemite)', level: 'raw_material', description: 'Brewer\'s yeast sourced from Australian breweries', builtInAustralia: 'Y', dependencies: [], enables: ['CH_VEGEMITE_PASTE'], companies: [], articlesLinks: [], icon: '🧫', searchTerms: ['yeast extract', 'brewer\'s yeast', 'Vegemite ingredient'], lastVerified: '25/11/2025' },
    { id: 'CH_CURD', name: 'Cheese Curd', level: 'component', description: 'Milk pasteurized and set into curd at Bega processing facility', builtInAustralia: 'Y', dependencies: ['CH_MILK'], enables: ['CH_PRODUCT'], companies: ['C0024'], articlesLinks: [], icon: '🧀', searchTerms: ['cheese curd', 'curd', 'pasteurized milk', 'cheese making'], lastVerified: '25/11/2025' },
    { id: 'CH_VEGEMITE_PASTE', name: 'Vegemite Paste', level: 'component', description: 'Concentrated yeast extract processed at Fishermans Bend, Melbourne', builtInAustralia: 'Y', dependencies: ['CH_YEAST'], enables: ['CH_PRODUCT'], companies: ['C0024'], articlesLinks: [], icon: '🫙', searchTerms: ['Vegemite paste', 'yeast extract spread', 'Fishermans Bend'], lastVerified: '25/11/2025' },
    { id: 'CH_AGING', name: 'Cheese Aging & Packaging', level: 'component', description: 'Cheese aged and packaged at Bega facility', builtInAustralia: 'Y', dependencies: ['CH_CURD'], enables: ['CH_PRODUCT'], companies: ['C0024'], articlesLinks: [], icon: '📦', searchTerms: ['cheese aging', 'cheese maturation', 'packaging'], lastVerified: '25/11/2025' },
    { id: 'CH_PRODUCT', name: 'Cheese & Vegemite Products', level: 'finished_product', description: 'Bega Group manufactures cheese, Vegemite, peanut butter at facilities in Bega (NSW) and Melbourne. Vegemite is an Australian cultural icon.', builtInAustralia: 'Y', dependencies: ['CH_AGING', 'CH_VEGEMITE_PASTE'], enables: [], companies: ['C0024'], articlesLinks: ['L0016'], icon: '🧀', searchTerms: ['Bega cheese', 'Vegemite', 'Australian cheese', 'Bega Group', 'peanut butter'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'CH_CHEESE', name: 'Cheese Supply Chain', description: 'Milk to curd to aged cheese products', flow: ['CH_MILK', 'CH_CURD', 'CH_AGING', 'CH_PRODUCT'] },
    { id: 'CH_VEGEMITE', name: 'Vegemite Supply Chain', description: 'Yeast extract to Vegemite paste to finished products', flow: ['CH_YEAST', 'CH_VEGEMITE_PASTE', 'CH_PRODUCT'] }
  ]
};

export const GINGER_BEER_TAXONOMY: ProductTaxonomy = {
  productId: 'P0022',
  productName: 'Ginger Beer',
  items: [
    { id: 'GB_GINGER', name: 'Fresh Ginger Root', level: 'raw_material', description: 'Australian ginger grown in Bundaberg region, QLD', builtInAustralia: 'Y', dependencies: [], enables: ['GB_BREW'], companies: [], articlesLinks: [], icon: '🫚', searchTerms: ['ginger root', 'fresh ginger', 'Bundaberg ginger', 'australian ginger'], lastVerified: '25/11/2025' },
    { id: 'GB_SUGAR', name: 'Raw Sugar', level: 'raw_material', description: 'Queensland sugar cane industry - Bundaberg is in sugar country', builtInAustralia: 'Y', dependencies: [], enables: ['GB_BREW'], companies: [], articlesLinks: [], icon: '🍯', searchTerms: ['raw sugar', 'sugar cane', 'Queensland sugar'], lastVerified: '25/11/2025' },
    { id: 'GB_WATER', name: 'Purified Water', level: 'raw_material', description: 'Local water supply, filtered and treated', builtInAustralia: 'Y', dependencies: [], enables: ['GB_BREW'], companies: [], articlesLinks: [], icon: '💧', searchTerms: ['purified water', 'filtered water', 'brewing water'], lastVerified: '25/11/2025' },
    { id: 'GB_BREW', name: 'Brewed Ginger Beer Base', level: 'component', description: 'Traditional 3-day brewing process at Bundaberg facility using proprietary yeast', builtInAustralia: 'Y', dependencies: ['GB_GINGER', 'GB_SUGAR', 'GB_WATER'], enables: ['GB_PRODUCT'], companies: ['C0025'], articlesLinks: [], icon: '🍺', searchTerms: ['brewed ginger beer', 'brewing process', 'proprietary yeast', 'fermentation'], lastVerified: '25/11/2025' },
    { id: 'GB_BOTTLE', name: 'Bottling & Packaging', level: 'component', description: 'Bottled in signature barrel bottle at Bundaberg facility', builtInAustralia: 'Y', dependencies: ['GB_BREW'], enables: ['GB_PRODUCT'], companies: ['C0025'], articlesLinks: [], icon: '🍶', searchTerms: ['bottling', 'packaging', 'barrel bottle', 'beverage packaging'], lastVerified: '25/11/2025' },
    { id: 'GB_PRODUCT', name: 'Bundaberg Ginger Beer', level: 'finished_product', description: 'Bundaberg Brewed Drinks produces ginger beer and range of brewed drinks in Bundaberg, QLD. Exported to 60+ countries. Iconic Australian brand.', builtInAustralia: 'Y', dependencies: ['GB_BOTTLE'], enables: [], companies: ['C0025'], articlesLinks: [], icon: '🍺', searchTerms: ['Bundaberg ginger beer', 'brewed drinks', 'Australian beverage', 'ginger beer export'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'GB_MAIN', name: 'Ginger Beer Supply Chain', description: 'Full chain from fresh ginger to bottled ginger beer', flow: ['GB_GINGER', 'GB_BREW', 'GB_BOTTLE', 'GB_PRODUCT'] }
  ]
};

export const FROZEN_VEG_TAXONOMY: ProductTaxonomy = {
  productId: 'P0053',
  productName: 'Frozen Vegetables',
  items: [
    { id: 'FV_VEGETABLES', name: 'Fresh Vegetables (Peas, Beans, Corn)', level: 'raw_material', description: 'Grown under contract by Australian farmers in Tasmania, Gippsland (VIC), Bathurst (NSW)', builtInAustralia: 'Y', dependencies: [], enables: ['FV_PROCESS'], companies: [], articlesLinks: [], icon: '🥬', searchTerms: ['fresh vegetables', 'peas', 'beans', 'corn', 'contract farming'], lastVerified: '25/11/2025' },
    { id: 'FV_POTATOES', name: 'Potatoes', level: 'raw_material', description: 'Tasmanian and Victorian potato growers supply processing plants', builtInAustralia: 'Y', dependencies: [], enables: ['FV_PROCESS'], companies: [], articlesLinks: [], icon: '🥔', searchTerms: ['potatoes', 'potato farming', 'Tasmanian potatoes'], lastVerified: '25/11/2025' },
    { id: 'FV_PROCESS', name: 'Washing, Blanching & Processing', level: 'component', description: 'Simplot operates processing plants in Devonport (TAS) and Bathurst (NSW)', builtInAustralia: 'Y', dependencies: ['FV_VEGETABLES', 'FV_POTATOES'], enables: ['FV_PRODUCT'], companies: [], articlesLinks: [], icon: '🏭', searchTerms: ['vegetable processing', 'blanching', 'washing', 'food processing'], lastVerified: '25/11/2025' },
    { id: 'FV_FREEZE', name: 'Flash Freezing & Packaging', level: 'component', description: 'IQF (individually quick frozen) processing and packaging at Australian plants', builtInAustralia: 'Y', dependencies: ['FV_PROCESS'], enables: ['FV_PRODUCT'], companies: [], articlesLinks: [], icon: '❄️', searchTerms: ['flash freezing', 'IQF', 'frozen packaging', 'quick freezing'], lastVerified: '25/11/2025' },
    { id: 'FV_PRODUCT', name: 'Frozen Vegetable Products (Birds Eye)', level: 'finished_product', description: 'Simplot Australia manufactures Birds Eye frozen vegetables, chips, and meals at Devonport (TAS) and Bathurst (NSW). Major Australian food manufacturer.', builtInAustralia: 'Y', dependencies: ['FV_FREEZE'], enables: [], companies: [], articlesLinks: [], icon: '🥦', searchTerms: ['frozen vegetables', 'Birds Eye', 'Simplot', 'frozen chips', 'frozen meals'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'FV_MAIN', name: 'Frozen Vegetable Supply Chain', description: 'Full chain from fresh vegetables to frozen packaged products', flow: ['FV_VEGETABLES', 'FV_PROCESS', 'FV_FREEZE', 'FV_PRODUCT'] }
  ]
};
