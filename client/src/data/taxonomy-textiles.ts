import type { ProductTaxonomy } from './taxonomy-types';

// P0074 - Merino Wool Products
export const MERINO_WOOL_TAXONOMY: ProductTaxonomy = {
  productId: 'P0074',
  productName: 'Merino Wool Products',
  items: [
    {
      id: 'MW_FLEECE',
      name: 'Raw Merino Fleece',
      level: 'raw_material',
      description: 'Shorn merino wool fleece from Australian sheep stations',
      builtInAustralia: 'Y',
      australianCapacity: 'Australia produces ~90% of world\'s fine apparel wool, ~340 million kg annually',
      globalContext: 'Australia dominates global merino wool production',
      dependencies: [],
      enables: ['MW_SCOURED'],
      companies: ['C0056'],
      articlesLinks: [],
      icon: '🐑',
      searchTerms: ['merino', 'wool', 'fleece', 'sheep', 'shearing'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'MW_SCOURED',
      name: 'Scoured & Combed Wool',
      level: 'component',
      description: 'Cleaned, carded and combed wool tops ready for spinning',
      builtInAustralia: 'Y',
      australianCapacity: 'Wool scouring plants in VIC, SA process raw fleece domestically',
      globalContext: 'Some scouring moving offshore but Australia retains capacity',
      dependencies: ['MW_FLEECE'],
      enables: ['MW_YARN'],
      companies: ['C0056'],
      articlesLinks: [],
      icon: '🧹',
      searchTerms: ['scouring', 'wool tops', 'combed wool', 'carding'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'MW_YARN',
      name: 'Merino Yarn',
      level: 'component',
      description: 'Spun merino yarn for knitting and weaving',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Limited domestic spinning, majority of yarn spinning occurs in China and Italy',
      globalContext: 'Spinning is the most labour-intensive stage, largely offshored',
      dependencies: ['MW_SCOURED'],
      enables: ['MW_PRODUCT'],
      companies: [],
      articlesLinks: [],
      icon: '🧵',
      searchTerms: ['yarn', 'spinning', 'merino yarn', 'worsted'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'MW_PRODUCT',
      name: 'Merino Wool Products',
      level: 'finished_product',
      description: 'Finished merino wool garments and textiles',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Niche brands (MerinoSnug, Smitten Merino) produce locally, but bulk manufacturing offshore. Australian Wool Innovation promotes "Woolmark" certification globally.',
      globalContext: 'Australia grows the wool but most processing happens in China, Italy, and India',
      dependencies: ['MW_YARN'],
      enables: [],
      companies: ['C0056'],
      articlesLinks: [],
      icon: '🧶',
      searchTerms: ['merino products', 'wool clothing', 'knitwear', 'woolmark'],
      lastVerified: '24/01/2026'
    }
  ],
  supplyChains: [
    {
      id: 'MW_MAIN',
      name: 'Wool to Product Chain',
      description: 'Raw fleece to finished wool products',
      flow: ['MW_FLEECE', 'MW_SCOURED', 'MW_YARN', 'MW_PRODUCT']
    }
  ]
};

// P0081 - Safety/Technical Workwear
export const WORKWEAR_TAXONOMY: ProductTaxonomy = {
  productId: 'P0081',
  productName: 'Safety/Technical Workwear',
  items: [
    {
      id: 'WW_FABRIC',
      name: 'Technical Fabrics',
      level: 'raw_material',
      description: 'Flame-resistant, hi-vis, and anti-static fabrics',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some technical fabric weaving domestic (Bruck Textiles, Wangaratta), base yarns often imported',
      globalContext: 'Specialised protective fabrics from USA (DuPont Nomex) and Europe',
      dependencies: [],
      enables: ['WW_CUT'],
      companies: [],
      articlesLinks: [],
      icon: '🧵',
      searchTerms: ['fabric', 'hi-vis', 'flame resistant', 'nomex', 'technical textile'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'WW_REFLECTIVE',
      name: 'Reflective Tape & Trims',
      level: 'raw_material',
      description: 'Retroreflective tape for high-visibility compliance',
      builtInAustralia: 'N',
      australianCapacity: '3M and other reflective tape imported',
      globalContext: 'Specialised safety material from global suppliers',
      dependencies: [],
      enables: ['WW_ASSEMBLY'],
      companies: [],
      articlesLinks: [],
      icon: '✨',
      searchTerms: ['reflective tape', '3M', 'hi-vis tape', 'retroreflective'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'WW_CUT',
      name: 'Fabric Cutting & Pattern',
      level: 'component',
      description: 'CAD pattern cutting and fabric preparation',
      builtInAustralia: 'Y',
      australianCapacity: 'Local manufacturers use automated cutting for workwear production',
      globalContext: 'Pattern cutting for AS/NZS compliance standards',
      dependencies: ['WW_FABRIC'],
      enables: ['WW_ASSEMBLY'],
      companies: [],
      articlesLinks: [],
      icon: '✂️',
      searchTerms: ['cutting', 'pattern', 'CAD', 'fabric cutting'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'WW_ASSEMBLY',
      name: 'Sewing & Assembly',
      level: 'component',
      description: 'Garment construction, tape application, and finishing',
      builtInAustralia: 'Y',
      australianCapacity: 'Companies like WorkwearHub, Hard Yakka (some lines), and niche manufacturers sew locally',
      globalContext: 'Australia retains workwear manufacturing due to safety certification requirements',
      dependencies: ['WW_CUT', 'WW_REFLECTIVE'],
      enables: ['WW_PRODUCT'],
      companies: [],
      articlesLinks: [],
      icon: '🧵',
      searchTerms: ['sewing', 'assembly', 'garment construction'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'WW_PRODUCT',
      name: 'Safety Workwear',
      level: 'finished_product',
      description: 'Certified protective clothing meeting AS/NZS safety standards',
      builtInAustralia: 'Y',
      australianCapacity: 'Australian manufacturers produce hi-vis, flame-resistant, and anti-static workwear for mining, construction, and emergency services. Niche but important domestic capability.',
      globalContext: 'Australia maintains local workwear production partly due to strict AS/NZS standards and rapid turnaround needs for mining sector',
      dependencies: ['WW_ASSEMBLY'],
      enables: [],
      companies: [],
      articlesLinks: [],
      icon: '🦺',
      searchTerms: ['workwear', 'safety clothing', 'hi-vis', 'PPE', 'protective'],
      lastVerified: '24/01/2026'
    }
  ],
  supplyChains: [
    {
      id: 'WW_MAIN',
      name: 'Workwear Production Chain',
      description: 'Technical fabrics to finished safety workwear',
      flow: ['WW_FABRIC', 'WW_CUT', 'WW_ASSEMBLY', 'WW_PRODUCT']
    }
  ]
};
