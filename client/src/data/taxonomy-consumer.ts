import type { ProductTaxonomy } from './taxonomy-types';

// Leather Boots (R.M.Williams, Salisbury, SA)
export const BOOTS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0028',
  productName: 'Leather Boots',
  items: [
    // Raw Materials
    {
      id: 'LB_HIDE',
      name: 'Yearling Cattle Hide',
      level: 'raw_material',
      description: 'Australian cattle hides sourced from domestic tanneries',
      builtInAustralia: 'Y',
      dependencies: [],
      enables: ['LB_LEATHER'],
      companies: [],
      articlesLinks: [],
      icon: '🐄',
      searchTerms: ['cattle hide', 'yearling hide', 'leather hide', 'tannery'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'LB_RUBBER',
      name: 'Rubber (Sole Material)',
      level: 'raw_material',
      description: 'Natural and synthetic rubber imported',
      builtInAustralia: 'N',
      dependencies: [],
      enables: ['LB_SOLE'],
      companies: [],
      articlesLinks: [],
      icon: '🔲',
      searchTerms: ['rubber', 'sole rubber', 'synthetic rubber', 'natural rubber'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'LB_LEATHER',
      name: 'Tanned Leather',
      level: 'component',
      description: 'Hides tanned to produce signature saddle leather at Australian tanneries',
      builtInAustralia: 'Y',
      dependencies: ['LB_HIDE'],
      enables: ['LB_BOOT'],
      companies: ['C0029'],
      articlesLinks: [],
      icon: '🟫',
      searchTerms: ['tanned leather', 'saddle leather', 'leather tanning', 'boot leather'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'LB_SOLE',
      name: 'Boot Sole',
      level: 'component',
      description: 'Some leather soles local, rubber/composite soles may be imported',
      builtInAustralia: 'MIXED',
      dependencies: ['LB_RUBBER'],
      enables: ['LB_BOOT'],
      companies: [],
      articlesLinks: [],
      icon: '👟',
      searchTerms: ['boot sole', 'leather sole', 'rubber sole', 'composite sole'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'LB_LAST',
      name: 'Lasted Upper',
      level: 'component',
      description: 'Single piece of leather pulled over a last - signature R.M.Williams one-piece construction',
      builtInAustralia: 'Y',
      dependencies: ['LB_LEATHER'],
      enables: ['LB_BOOT'],
      companies: ['C0029'],
      articlesLinks: [],
      icon: '👢',
      searchTerms: ['lasted upper', 'one-piece construction', 'boot upper', 'leather lasting'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'LB_BOOT',
      name: 'R.M.Williams Chelsea Boot',
      level: 'finished_product',
      description: 'Handcrafted at R.M.Williams Salisbury, SA workshop (and new second Adelaide workshop opened 2025). Each boot takes 80+ hand operations.',
      builtInAustralia: 'Y',
      australianCapacity: 'Iconic Australian brand, exported globally. One of few premium boot makers still manufacturing domestically.',
      dependencies: ['LB_LAST', 'LB_SOLE'],
      enables: [],
      companies: ['C0029'],
      articlesLinks: ['L0017'],
      icon: '👢',
      searchTerms: ['R.M.Williams', 'Chelsea boot', 'leather boots', 'Salisbury', 'handcrafted boots'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'LB_MAIN',
      name: 'Leather Boot Main Chain',
      description: 'Cattle hide to tanned leather to lasted upper to finished boot',
      flow: ['LB_HIDE', 'LB_LEATHER', 'LB_LAST', 'LB_BOOT']
    },
    {
      id: 'LB_SOLE_CHAIN',
      name: 'Boot Sole Chain',
      description: 'Rubber to boot sole to finished boot',
      flow: ['LB_RUBBER', 'LB_SOLE', 'LB_BOOT']
    }
  ]
};

// Office Furniture (Schiavello, Tullamarine, Victoria)
export const FURNITURE_TAXONOMY: ProductTaxonomy = {
  productId: 'P0029',
  productName: 'Office Furniture',
  items: [
    // Raw Materials
    {
      id: 'OF_STEEL',
      name: 'Steel Tube & Sheet',
      level: 'raw_material',
      description: 'Domestic steel for desk frames and cabinet structures',
      builtInAustralia: 'Y',
      dependencies: [],
      enables: ['OF_FRAME'],
      companies: [],
      articlesLinks: [],
      icon: '🏗️',
      searchTerms: ['steel tube', 'steel sheet', 'desk frame steel', 'cabinet steel'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'OF_TIMBER',
      name: 'Timber & MDF',
      level: 'raw_material',
      description: 'Australian plantation timber and MDF board',
      builtInAustralia: 'Y',
      dependencies: [],
      enables: ['OF_TOP'],
      companies: [],
      articlesLinks: [],
      icon: '🪵',
      searchTerms: ['timber', 'MDF', 'plantation timber', 'medium density fibreboard'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'OF_FABRIC',
      name: 'Upholstery Fabric',
      level: 'raw_material',
      description: 'Some domestic textile production, performance fabrics often imported',
      builtInAustralia: 'MIXED',
      dependencies: [],
      enables: ['OF_CHAIR'],
      companies: [],
      articlesLinks: [],
      icon: '🧵',
      searchTerms: ['upholstery fabric', 'textile', 'performance fabric', 'chair fabric'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'OF_FRAME',
      name: 'Metal Frame/Base',
      level: 'component',
      description: 'Schiavello fabricates steel frames at Tullamarine factory',
      builtInAustralia: 'Y',
      dependencies: ['OF_STEEL'],
      enables: ['OF_PRODUCT'],
      companies: ['C0030'],
      articlesLinks: [],
      icon: '🔧',
      searchTerms: ['metal frame', 'desk frame', 'steel base', 'furniture frame'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'OF_TOP',
      name: 'Desktop/Surface',
      level: 'component',
      description: 'Timber and laminate worktops cut and finished locally',
      builtInAustralia: 'Y',
      dependencies: ['OF_TIMBER'],
      enables: ['OF_PRODUCT'],
      companies: ['C0030'],
      articlesLinks: [],
      icon: '🪵',
      searchTerms: ['desktop', 'worktop', 'laminate surface', 'desk surface'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'OF_CHAIR',
      name: 'Chair Assembly',
      level: 'component',
      description: 'Ergonomic chairs assembled at Tullamarine with local and imported components',
      builtInAustralia: 'Y',
      dependencies: ['OF_FABRIC'],
      enables: ['OF_PRODUCT'],
      companies: ['C0030'],
      articlesLinks: [],
      icon: '🪑',
      searchTerms: ['chair assembly', 'ergonomic chair', 'office chair', 'Tullamarine'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'OF_PRODUCT',
      name: 'Office Furniture Systems',
      level: 'finished_product',
      description: 'Schiavello designs and manufactures desks, chairs, storage, and fitout systems at Tullamarine, VIC. Supplies major Australian corporate and government offices.',
      builtInAustralia: 'Y',
      dependencies: ['OF_FRAME', 'OF_TOP', 'OF_CHAIR'],
      enables: [],
      companies: ['C0030'],
      articlesLinks: [],
      icon: '🪑',
      searchTerms: ['Schiavello', 'office furniture', 'desk systems', 'Tullamarine', 'corporate fitout'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'OF_MAIN',
      name: 'Office Furniture Main Chain',
      description: 'Steel to metal frame to finished office furniture',
      flow: ['OF_STEEL', 'OF_FRAME', 'OF_PRODUCT']
    },
    {
      id: 'OF_SURFACE',
      name: 'Office Surface Chain',
      description: 'Timber to desktop surface to finished office furniture',
      flow: ['OF_TIMBER', 'OF_TOP', 'OF_PRODUCT']
    }
  ]
};

// Papaw Ointment (Lucas' Papaw Remedies, Acacia Ridge, Queensland)
export const PAPAW_TAXONOMY: ProductTaxonomy = {
  productId: 'P0030',
  productName: 'Papaw Ointment',
  items: [
    // Raw Materials
    {
      id: 'PO_PAPAW',
      name: 'Fresh Papaw (Pawpaw) Fruit',
      level: 'raw_material',
      description: 'Queensland-grown papaw fruit from tropical North QLD farms',
      builtInAustralia: 'Y',
      dependencies: [],
      enables: ['PO_FERMENT'],
      companies: [],
      articlesLinks: [],
      icon: '🍈',
      searchTerms: ['papaw', 'pawpaw', 'Queensland papaw', 'tropical fruit'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'PO_PETROLATUM',
      name: 'Pharmaceutical Petrolatum',
      level: 'raw_material',
      description: 'Petroleum jelly base imported from refined petroleum suppliers',
      builtInAustralia: 'N',
      dependencies: [],
      enables: ['PO_BLEND'],
      companies: [],
      articlesLinks: [],
      icon: '🧴',
      searchTerms: ['petrolatum', 'petroleum jelly', 'ointment base', 'pharmaceutical petrolatum'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'PO_FERMENT',
      name: 'Fermented Papaw Extract',
      level: 'component',
      description: 'Papaw fermented using proprietary process dating back to 1906 at Acacia Ridge, QLD',
      builtInAustralia: 'Y',
      dependencies: ['PO_PAPAW'],
      enables: ['PO_BLEND'],
      companies: ['C0031'],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['fermented papaw', 'papaw extract', 'proprietary fermentation', 'Acacia Ridge'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'PO_BLEND',
      name: 'Ointment Blending & Filling',
      level: 'component',
      description: 'Extract blended with petrolatum base and tube-filled at Acacia Ridge factory',
      builtInAustralia: 'Y',
      dependencies: ['PO_FERMENT', 'PO_PETROLATUM'],
      enables: ['PO_PRODUCT'],
      companies: ['C0031'],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['ointment blending', 'tube filling', 'papaw blend', 'formulation'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'PO_PRODUCT',
      name: "Lucas' Papaw Ointment",
      level: 'finished_product',
      description: 'Made at same Acacia Ridge, QLD factory since 1906. Cult beauty product exported to 20+ countries. Same original formula for 118+ years.',
      builtInAustralia: 'Y',
      dependencies: ['PO_BLEND'],
      enables: [],
      companies: ['C0031'],
      articlesLinks: [],
      icon: '🧴',
      searchTerms: ["Lucas' Papaw", 'papaw ointment', 'Acacia Ridge', 'cult beauty', 'Australian ointment'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'PO_MAIN',
      name: 'Papaw Ointment Main Chain',
      description: 'Fresh papaw to fermented extract to blended ointment to finished product',
      flow: ['PO_PAPAW', 'PO_FERMENT', 'PO_BLEND', 'PO_PRODUCT']
    }
  ]
};

// Microphones (RØDE, Silverwater, NSW)
export const MICROPHONE_TAXONOMY: ProductTaxonomy = {
  productId: 'P0031',
  productName: 'Microphones',
  items: [
    // Raw Materials
    {
      id: 'MC_ALUMINUM',
      name: 'Machined Aluminium',
      level: 'raw_material',
      description: 'Domestic aluminium for mic bodies and mounts',
      builtInAustralia: 'Y',
      dependencies: [],
      enables: ['MC_BODY'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminium', 'machined aluminium', 'mic body material', 'mount material'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'MC_CAPSULE_RAW',
      name: 'Condenser Capsule Components',
      level: 'raw_material',
      description: 'Gold-sputtered diaphragms and backplates imported',
      builtInAustralia: 'N',
      dependencies: [],
      enables: ['MC_CAPSULE'],
      companies: [],
      articlesLinks: [],
      icon: '⚡',
      searchTerms: ['condenser capsule', 'gold diaphragm', 'backplate', 'capsule components'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'MC_ELECTRONICS',
      name: 'Electronic Components',
      level: 'raw_material',
      description: 'Capacitors, FETs, transformers from global suppliers',
      builtInAustralia: 'N',
      dependencies: [],
      enables: ['MC_PCB'],
      companies: [],
      articlesLinks: [],
      icon: '💻',
      searchTerms: ['electronic components', 'capacitors', 'FET', 'transformers'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'MC_BODY',
      name: 'Machined Microphone Body',
      level: 'component',
      description: "CNC-machined aluminium bodies at RØDE's 22,000sqm Silverwater factory",
      builtInAustralia: 'Y',
      dependencies: ['MC_ALUMINUM'],
      enables: ['MC_MIC'],
      companies: ['C0032'],
      articlesLinks: [],
      icon: '🔧',
      searchTerms: ['microphone body', 'CNC machined', 'aluminium body', 'Silverwater'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'MC_CAPSULE',
      name: 'Condenser Capsule',
      level: 'component',
      description: 'RØDE manufactures condenser capsules in-house - key IP and quality differentiator',
      builtInAustralia: 'Y',
      dependencies: ['MC_CAPSULE_RAW'],
      enables: ['MC_MIC'],
      companies: ['C0032'],
      articlesLinks: [],
      icon: '🎤',
      searchTerms: ['condenser capsule', 'microphone capsule', 'RØDE capsule', 'in-house capsule'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'MC_PCB',
      name: 'Audio Electronics PCB',
      level: 'component',
      description: 'SMT circuit board assembly at Silverwater, custom preamp designs',
      builtInAustralia: 'Y',
      dependencies: ['MC_ELECTRONICS'],
      enables: ['MC_MIC'],
      companies: ['C0032'],
      articlesLinks: [],
      icon: '💻',
      searchTerms: ['audio PCB', 'circuit board', 'SMT assembly', 'preamp'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'MC_MIC',
      name: 'RØDE Microphone',
      level: 'finished_product',
      description: 'RØDE designs and manufactures microphones at Silverwater, NSW. Over 1 million mics sold per year. Used by podcasters, musicians, filmmakers worldwide.',
      builtInAustralia: 'Y',
      australianCapacity: 'Rare example of a global consumer electronics brand that manufactures in Australia',
      dependencies: ['MC_BODY', 'MC_CAPSULE', 'MC_PCB'],
      enables: [],
      companies: ['C0032'],
      articlesLinks: [],
      icon: '🎙️',
      searchTerms: ['RØDE', 'microphone', 'Silverwater', 'condenser mic', 'Australian microphone'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'MC_BODY_CHAIN',
      name: 'Microphone Body Chain',
      description: 'Aluminium to machined body to finished microphone',
      flow: ['MC_ALUMINUM', 'MC_BODY', 'MC_MIC']
    },
    {
      id: 'MC_CAPSULE_CHAIN',
      name: 'Capsule Chain',
      description: 'Capsule components to condenser capsule to finished microphone',
      flow: ['MC_CAPSULE_RAW', 'MC_CAPSULE', 'MC_MIC']
    },
    {
      id: 'MC_ELECTRONICS_CHAIN',
      name: 'Electronics Chain',
      description: 'Electronic components to audio PCB to finished microphone',
      flow: ['MC_ELECTRONICS', 'MC_PCB', 'MC_MIC']
    }
  ]
};

// Skincare (Aesop reference, Melbourne, VIC)
export const SKINCARE_TAXONOMY: ProductTaxonomy = {
  productId: 'P0032',
  productName: 'Skincare',
  items: [
    // Raw Materials
    {
      id: 'SK_BOTANICALS',
      name: 'Australian Botanicals',
      level: 'raw_material',
      description: 'Native Australian plant extracts (tea tree, eucalyptus, kakadu plum)',
      builtInAustralia: 'Y',
      dependencies: [],
      enables: ['SK_EXTRACT'],
      companies: [],
      articlesLinks: [],
      icon: '🌿',
      searchTerms: ['Australian botanicals', 'tea tree', 'eucalyptus', 'kakadu plum', 'native plants'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SK_OILS',
      name: 'Essential Oils & Carrier Oils',
      level: 'raw_material',
      description: 'Some essential oils distilled domestically, others imported',
      builtInAustralia: 'MIXED',
      dependencies: [],
      enables: ['SK_FORMULATION'],
      companies: [],
      articlesLinks: [],
      icon: '🫙',
      searchTerms: ['essential oils', 'carrier oils', 'distilled oils', 'botanical oils'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SK_PACKAGING',
      name: 'Glass & Plastic Packaging',
      level: 'raw_material',
      description: 'Some glass bottles domestic, specialty packaging imported',
      builtInAustralia: 'MIXED',
      dependencies: [],
      enables: ['SK_FILL'],
      companies: [],
      articlesLinks: [],
      icon: '🍶',
      searchTerms: ['glass packaging', 'plastic packaging', 'cosmetic bottles', 'skincare packaging'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'SK_EXTRACT',
      name: 'Botanical Extracts',
      level: 'component',
      description: 'Extraction and concentration of active botanical ingredients at Australian labs',
      builtInAustralia: 'Y',
      dependencies: ['SK_BOTANICALS'],
      enables: ['SK_FORMULATION'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['botanical extract', 'plant extract', 'active ingredients', 'extraction'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SK_FORMULATION',
      name: 'Product Formulation',
      level: 'component',
      description: 'R&D and formulation at Australian laboratories',
      builtInAustralia: 'Y',
      dependencies: ['SK_EXTRACT', 'SK_OILS'],
      enables: ['SK_FILL'],
      companies: [],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['product formulation', 'skincare R&D', 'cosmetic formulation', 'laboratory'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SK_FILL',
      name: 'Fill & Packaging',
      level: 'component',
      description: 'Products filled and packaged at Australian manufacturing sites',
      builtInAustralia: 'Y',
      dependencies: ['SK_FORMULATION', 'SK_PACKAGING'],
      enables: ['SK_PRODUCT'],
      companies: [],
      articlesLinks: [],
      icon: '📦',
      searchTerms: ['fill and pack', 'cosmetic packaging', 'product filling', 'manufacturing'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'SK_PRODUCT',
      name: 'Premium Skincare Products',
      level: 'finished_product',
      description: 'Australian skincare brands (Aesop, Sukin, Grown Alchemist) formulate and manufacture in Melbourne. Aesop alone operates 400+ stores globally.',
      builtInAustralia: 'Y',
      dependencies: ['SK_FILL'],
      enables: [],
      companies: [],
      articlesLinks: [],
      icon: '🧼',
      searchTerms: ['Aesop', 'Sukin', 'Grown Alchemist', 'Australian skincare', 'premium skincare'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'SK_MAIN',
      name: 'Skincare Main Chain',
      description: 'Australian botanicals to extracts to formulation to fill and packaging to finished skincare',
      flow: ['SK_BOTANICALS', 'SK_EXTRACT', 'SK_FORMULATION', 'SK_FILL', 'SK_PRODUCT']
    }
  ]
};

// Reef-Safe Sunscreen
export const SUNSCREEN_TAXONOMY: ProductTaxonomy = {
  productId: 'P0047',
  productName: 'Reef-Safe Sunscreen',
  items: [
    // Raw Materials
    {
      id: 'SS_ZINC',
      name: 'Zinc Oxide',
      level: 'raw_material',
      description: 'Australia mines zinc, some oxide processing domestic',
      builtInAustralia: 'Y',
      dependencies: [],
      enables: ['SS_FORMULATION'],
      companies: [],
      articlesLinks: [],
      icon: '⚪',
      searchTerms: ['zinc oxide', 'zinc', 'mineral sunscreen', 'zinc processing'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SS_CARRIER',
      name: 'Carrier Oils & Emulsifiers',
      level: 'raw_material',
      description: 'Some oils domestic, cosmetic-grade emulsifiers often imported',
      builtInAustralia: 'MIXED',
      dependencies: [],
      enables: ['SS_FORMULATION'],
      companies: [],
      articlesLinks: [],
      icon: '🫙',
      searchTerms: ['carrier oil', 'emulsifier', 'cosmetic oil', 'sunscreen base'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'SS_FORMULATION',
      name: 'Sunscreen Formulation',
      level: 'component',
      description: 'Zinc-based reef-safe formulations developed by Australian cosmetic chemists',
      builtInAustralia: 'Y',
      dependencies: ['SS_ZINC', 'SS_CARRIER'],
      enables: ['SS_PRODUCT'],
      companies: [],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['sunscreen formulation', 'zinc formulation', 'reef-safe formula', 'cosmetic chemistry'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SS_TESTING',
      name: 'TGA Testing & SPF Certification',
      level: 'component',
      description: 'SPF testing and TGA regulatory compliance done in Australia',
      builtInAustralia: 'Y',
      dependencies: ['SS_FORMULATION'],
      enables: ['SS_PRODUCT'],
      companies: [],
      articlesLinks: [],
      icon: '🔬',
      searchTerms: ['TGA testing', 'SPF certification', 'sunscreen regulation', 'SPF testing'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'SS_PRODUCT',
      name: 'Reef-Safe Sunscreen',
      level: 'finished_product',
      description: 'Australian brands (Cancer Council, Invisible Zinc, Sun Bum AU) manufacture zinc-based reef-safe sunscreens domestically. Australia has world\'s strictest sunscreen regulations (TGA).',
      builtInAustralia: 'Y',
      dependencies: ['SS_TESTING'],
      enables: [],
      companies: [],
      articlesLinks: [],
      icon: '☀️',
      searchTerms: ['reef-safe sunscreen', 'Cancer Council', 'Invisible Zinc', 'zinc sunscreen', 'TGA sunscreen'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'SS_MAIN',
      name: 'Sunscreen Main Chain',
      description: 'Zinc oxide to formulation to TGA testing to finished reef-safe sunscreen',
      flow: ['SS_ZINC', 'SS_FORMULATION', 'SS_TESTING', 'SS_PRODUCT']
    }
  ]
};

// Mattresses (Sleepmaker/Sealy reference)
export const MATTRESS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0048',
  productName: 'Mattresses',
  items: [
    // Raw Materials
    {
      id: 'MT_FOAM',
      name: 'Polyurethane Foam',
      level: 'raw_material',
      description: 'Some foam production domestic (Joyce Foam), raw chemicals often imported since Qenos closure',
      builtInAustralia: 'MIXED',
      dependencies: [],
      enables: ['MT_COMFORT'],
      companies: [],
      articlesLinks: [],
      icon: '🧽',
      searchTerms: ['polyurethane foam', 'Joyce Foam', 'mattress foam', 'PU foam'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'MT_STEEL_WIRE',
      name: 'Steel Spring Wire',
      level: 'raw_material',
      description: 'Domestic steel wire production for pocket springs',
      builtInAustralia: 'Y',
      dependencies: [],
      enables: ['MT_SPRING'],
      companies: [],
      articlesLinks: [],
      icon: '🔩',
      searchTerms: ['steel wire', 'spring wire', 'pocket spring wire', 'mattress wire'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'MT_FABRIC',
      name: 'Mattress Ticking Fabric',
      level: 'raw_material',
      description: 'Some textile production local, specialty fabrics imported',
      builtInAustralia: 'MIXED',
      dependencies: [],
      enables: ['MT_COVER'],
      companies: [],
      articlesLinks: [],
      icon: '🧵',
      searchTerms: ['mattress ticking', 'ticking fabric', 'mattress textile', 'quilting fabric'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'MT_SPRING',
      name: 'Pocket Spring Unit',
      level: 'component',
      description: 'Spring units manufactured at Australian factories',
      builtInAustralia: 'Y',
      dependencies: ['MT_STEEL_WIRE'],
      enables: ['MT_MATTRESS'],
      companies: [],
      articlesLinks: [],
      icon: '🔧',
      searchTerms: ['pocket spring', 'spring unit', 'mattress spring', 'coil spring'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'MT_COMFORT',
      name: 'Comfort Layers (Foam/Latex)',
      level: 'component',
      description: 'Foam cutting and latex processing partially domestic, some layers imported',
      builtInAustralia: 'MIXED',
      dependencies: ['MT_FOAM'],
      enables: ['MT_MATTRESS'],
      companies: [],
      articlesLinks: [],
      icon: '🛋️',
      searchTerms: ['comfort layer', 'foam layer', 'latex layer', 'mattress topper'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'MT_COVER',
      name: 'Quilted Cover',
      level: 'component',
      description: 'Quilting and cover assembly done at Australian mattress factories',
      builtInAustralia: 'Y',
      dependencies: ['MT_FABRIC'],
      enables: ['MT_MATTRESS'],
      companies: [],
      articlesLinks: [],
      icon: '🧵',
      searchTerms: ['quilted cover', 'mattress cover', 'mattress quilting', 'cover assembly'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'MT_MATTRESS',
      name: 'Mattress',
      level: 'finished_product',
      description: 'A.H. Beard, Sleepmaker, and other manufacturers produce mattresses at factories across Australia. Majority of mattresses sold in Australia are still made locally.',
      builtInAustralia: 'Y',
      dependencies: ['MT_SPRING', 'MT_COMFORT', 'MT_COVER'],
      enables: [],
      companies: [],
      articlesLinks: [],
      icon: '🛏️',
      searchTerms: ['mattress', 'A.H. Beard', 'Sleepmaker', 'Australian mattress', 'bed mattress'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'MT_SPRING_CHAIN',
      name: 'Mattress Spring Chain',
      description: 'Steel wire to pocket spring unit to finished mattress',
      flow: ['MT_STEEL_WIRE', 'MT_SPRING', 'MT_MATTRESS']
    },
    {
      id: 'MT_FOAM_CHAIN',
      name: 'Mattress Foam Chain',
      description: 'Polyurethane foam to comfort layers to finished mattress',
      flow: ['MT_FOAM', 'MT_COMFORT', 'MT_MATTRESS']
    }
  ]
};
