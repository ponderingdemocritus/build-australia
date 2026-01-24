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

// Solar Panel Taxonomy Example
export const SOLAR_TAXONOMY: ProductTaxonomy = {
  productId: 'P0003',
  productName: 'Solar Panels',
  items: [
    // Raw Materials
    {
      id: 'SM_POLY',
      name: 'Polysilicon',
      level: 'raw_material',
      description: 'Ultra-pure silicon for semiconductor applications',
      builtInAustralia: 'N',
      australianCapacity: 'Zero production capacity - fully imported',
      globalContext: 'China dominates with 80%+ global production',
      dependencies: [],
      enables: ['SC_WAFER', 'SC_CELL'],
      companies: [],
      articlesLinks: [],
      icon: '⚛️',
      searchTerms: ['polysilicon', 'silicon', 'semiconductor grade silicon'],
      lastVerified: '25/09/2025'
    },
    {
      id: 'SM_SILVER',
      name: 'Silver',
      level: 'raw_material',
      description: 'Conductive metal for solar cell contacts',
      builtInAustralia: 'Y',
      australianCapacity: 'Significant mining production - 1,400+ tonnes annually',
      globalContext: 'Australia is 6th largest global producer',
      dependencies: [],
      enables: ['SC_CELL'],
      companies: [],
      articlesLinks: [],
      icon: '🥈',
      searchTerms: ['silver', 'precious metal', 'conductive metal'],
      lastVerified: '25/09/2025'
    },
    {
      id: 'SM_ALUMINUM',
      name: 'Aluminum',
      level: 'raw_material',
      description: 'Lightweight metal for frames and electrical contacts',
      builtInAustralia: 'Y',
      australianCapacity: 'Major producer - 1.6M tonnes annually',
      globalContext: 'Australia is 6th largest global producer',
      dependencies: [],
      enables: ['SC_FRAME'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminum', 'aluminium', 'metal', 'lightweight metal'],
      lastVerified: '25/09/2025'
    },
    {
      id: 'SM_GLASS',
      name: 'Glass Sand (Silica)',
      level: 'raw_material',
      description: 'High-purity silica for solar panel glass',
      builtInAustralia: 'Y',
      australianCapacity: 'Abundant reserves and production',
      globalContext: 'Australia has high-quality silica deposits',
      dependencies: [],
      enables: ['SC_GLASS'],
      companies: [],
      articlesLinks: [],
      icon: '🏖️',
      searchTerms: ['silica', 'glass sand', 'quartz', 'silicon dioxide'],
      lastVerified: '25/09/2025'
    },
    
    // Components
    {
      id: 'SC_WAFER',
      name: 'Solar Wafers',
      level: 'component',
      description: 'Thin silicon discs that form the base of solar cells',
      builtInAustralia: 'N',
      australianCapacity: 'No commercial wafer production',
      globalContext: 'China dominates with 95%+ global production',
      dependencies: ['SM_POLY'],
      enables: ['SC_CELL'],
      companies: [],
      articlesLinks: [],
      icon: '💿',
      searchTerms: ['solar wafer', 'silicon wafer', 'wafer'],
      lastVerified: '25/09/2025'
    },
    {
      id: 'SC_CELL',
      name: 'Solar Cells',
      level: 'component',
      description: 'Photovoltaic cells that convert sunlight to electricity',
      builtInAustralia: 'N',
      australianCapacity: 'No commercial cell production',
      globalContext: 'China dominates with 85%+ global production',
      dependencies: ['SC_WAFER', 'SM_SILVER', 'SM_ALUMINUM'],
      enables: ['FP_PANEL'],
      companies: [],
      articlesLinks: [],
      icon: '🔋',
      searchTerms: ['solar cell', 'photovoltaic cell', 'pv cell'],
      lastVerified: '25/09/2025'
    },
    {
      id: 'SC_GLASS',
      name: 'Solar Glass',
      level: 'component',
      description: 'Tempered low-iron glass for solar panel protection',
      builtInAustralia: 'N',
      australianCapacity: 'No specialized solar glass production',
      globalContext: 'China produces 60%+ of global solar glass',
      dependencies: ['SM_GLASS'],
      enables: ['FP_PANEL'],
      companies: [],
      articlesLinks: [],
      icon: '🪟',
      searchTerms: ['solar glass', 'tempered glass', 'low-iron glass'],
      lastVerified: '25/09/2025'
    },
    {
      id: 'SC_FRAME',
      name: 'Aluminum Frame',
      level: 'component',
      description: 'Structural frame for solar panel mounting',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic aluminum extrusion capability',
      globalContext: 'Relatively simple component with global supply',
      dependencies: ['SM_ALUMINUM'],
      enables: ['FP_PANEL'],
      companies: [],
      articlesLinks: [],
      icon: '🖼️',
      searchTerms: ['aluminum frame', 'solar frame', 'panel frame'],
      lastVerified: '25/09/2025'
    },
    
    // Finished Products
    {
      id: 'FP_PANEL',
      name: 'Solar Panel/Module',
      level: 'finished_product',
      description: 'Complete solar panel ready for installation',
      builtInAustralia: 'Y',
      australianCapacity: 'Tindo Solar produces 180MW annually (expanding)',
      globalContext: 'China dominates with 70%+ global production',
      dependencies: ['SC_CELL', 'SC_GLASS', 'SC_FRAME'],
      enables: ['FP_SYSTEM'],
      companies: ['C0011'],
      articlesLinks: ['L0007', 'L0008'],
      icon: '☀️',
      searchTerms: ['solar panel', 'solar module', 'pv panel'],
      lastVerified: '25/09/2025'
    },
    {
      id: 'FP_SYSTEM',
      name: 'Complete Solar System',
      level: 'finished_product',
      description: 'Full solar installation including panels, inverters, and mounting',
      builtInAustralia: 'MIXED',
      australianCapacity: 'System integration and installation widely available',
      globalContext: 'Local assembly common globally',
      dependencies: ['FP_PANEL'],
      enables: [],
      companies: [],
      articlesLinks: [],
      icon: '🏠',
      searchTerms: ['solar system', 'solar installation', 'rooftop solar'],
      lastVerified: '25/09/2025'
    }
  ],
  supplyChains: [
    {
      id: 'SOLAR_MAIN_CHAIN',
      name: 'Primary Solar Panel Supply Chain',
      description: 'Main path from raw materials to finished solar panel',
      flow: ['SM_POLY', 'SC_WAFER', 'SC_CELL', 'FP_PANEL']
    },
    {
      id: 'SOLAR_FRAME_CHAIN',
      name: 'Frame Supply Chain',
      description: 'Aluminum processing for panel frames',
      flow: ['SM_ALUMINUM', 'SC_FRAME', 'FP_PANEL']
    },
    {
      id: 'SOLAR_GLASS_CHAIN',
      name: 'Glass Supply Chain',
      description: 'Glass processing for panel protection',
      flow: ['SM_GLASS', 'SC_GLASS', 'FP_PANEL']
    }
  ]
};

// Rockets Taxonomy
export const ROCKETS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0001',
  productName: 'Rockets',
  items: [
    // Raw Materials
    {
      id: 'RM_ALUMINUM',
      name: 'Aluminum',
      level: 'raw_material',
      description: 'Lightweight metal for rocket structures',
      builtInAustralia: 'Y',
      australianCapacity: 'Major producer - 1.6M tonnes annually',
      globalContext: 'Australia is 6th largest global producer',
      dependencies: [],
      enables: ['RC_BODY'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminum', 'metal', 'alloy'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'RM_COMPOSITE',
      name: 'Carbon Composite Materials',
      level: 'raw_material',
      description: '3D-printable composite materials for solid fuel',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some domestic production, partnerships with manufacturers',
      globalContext: 'Advanced composites increasingly used in aerospace',
      dependencies: [],
      enables: ['RC_FUEL'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['composite', 'carbon fiber', '3d printing'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'RM_H2O2',
      name: 'Hydrogen Peroxide',
      level: 'raw_material',
      description: 'Liquid oxidizer for hybrid rocket engines',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic chemical production available',
      globalContext: 'Widely available industrial chemical',
      dependencies: [],
      enables: ['RC_ENGINE'],
      companies: [],
      articlesLinks: [],
      icon: '💧',
      searchTerms: ['hydrogen peroxide', 'oxidizer', 'propellant'],
      lastVerified: '03/11/2025'
    },
    // Components
    {
      id: 'RC_BODY',
      name: 'Rocket Body/Airframe',
      level: 'component',
      description: 'Structural body and tank assembly',
      builtInAustralia: 'Y',
      australianCapacity: 'Manufactured locally by Gilmour Space and others',
      globalContext: 'Most rocket companies manufacture their own airframes',
      dependencies: ['RM_ALUMINUM', 'RM_COMPOSITE'],
      enables: ['FP_ROCKET'],
      companies: ['C0001', 'C0002'],
      articlesLinks: ['L0004', 'L0005'],
      icon: '🛢️',
      searchTerms: ['airframe', 'rocket body', 'structure'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'RC_FUEL',
      name: '3D-Printed Solid Fuel Grain',
      level: 'component',
      description: 'Solid fuel manufactured via 3D printing',
      builtInAustralia: 'Y',
      australianCapacity: 'Proprietary Gilmour Space technology',
      globalContext: 'Innovative hybrid engine approach',
      dependencies: ['RM_COMPOSITE'],
      enables: ['RC_ENGINE'],
      companies: ['C0001'],
      articlesLinks: ['L0004'],
      icon: '⚙️',
      searchTerms: ['fuel grain', 'solid fuel', '3d printed'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'RC_ENGINE',
      name: 'Hybrid Rocket Engine',
      level: 'component',
      description: 'Sirius hybrid engine combining solid fuel and liquid oxidizer',
      builtInAustralia: 'Y',
      australianCapacity: 'Designed and manufactured by Australian companies',
      globalContext: 'Hybrid engines offer safety and performance benefits',
      dependencies: ['RC_FUEL', 'RM_H2O2'],
      enables: ['FP_ROCKET'],
      companies: ['C0001', 'C0002'],
      articlesLinks: ['L0004', 'L0005'],
      icon: '🔥',
      searchTerms: ['rocket engine', 'hybrid engine', 'sirius'],
      lastVerified: '03/11/2025'
    },
    // Finished Products
    {
      id: 'FP_ROCKET',
      name: 'Orbital Rocket',
      level: 'finished_product',
      description: 'Complete orbital-class launch vehicle',
      builtInAustralia: 'Y',
      australianCapacity: 'Multiple companies developing orbital rockets',
      globalContext: 'Growing commercial space launch market',
      dependencies: ['RC_BODY', 'RC_ENGINE'],
      enables: [],
      companies: ['C0001', 'C0002', 'C0003'],
      articlesLinks: ['L0004', 'L0005', 'L0006'],
      icon: '🚀',
      searchTerms: ['rocket', 'launch vehicle', 'orbital'],
      lastVerified: '03/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'ROCKET_MAIN',
      name: 'Primary Rocket Assembly',
      description: 'Main path from raw materials to finished rocket',
      flow: ['RM_ALUMINUM', 'RC_BODY', 'FP_ROCKET']
    },
    {
      id: 'ROCKET_ENGINE',
      name: 'Hybrid Engine Supply Chain',
      description: 'Propulsion system assembly',
      flow: ['RM_COMPOSITE', 'RC_FUEL', 'RC_ENGINE', 'FP_ROCKET']
    }
  ]
};

// Lithium Batteries Taxonomy
export const BATTERIES_TAXONOMY: ProductTaxonomy = {
  productId: 'P0005',
  productName: 'Lithium Batteries',
  items: [
    // Raw Materials
    {
      id: 'BM_LITHIUM',
      name: 'Lithium (Spodumene)',
      level: 'raw_material',
      description: 'Hard-rock lithium ore mined from pegmatites',
      builtInAustralia: 'Y',
      australianCapacity: 'World\'s largest producer - 47% of global production',
      globalContext: 'Australia leads in hard-rock lithium mining',
      dependencies: [],
      enables: ['BC_LITHIUM_CHEM'],
      companies: [],
      articlesLinks: ['L0002'],
      icon: '⛏️',
      searchTerms: ['lithium', 'spodumene', 'mining'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'BM_GRAPHITE',
      name: 'Graphite',
      level: 'raw_material',
      description: 'Carbon material for battery anodes',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Limited production, mostly imported',
      globalContext: 'China dominates graphite processing',
      dependencies: [],
      enables: ['BC_ANODE'],
      companies: [],
      articlesLinks: [],
      icon: '⬛',
      searchTerms: ['graphite', 'carbon', 'anode material'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'BM_NICKEL',
      name: 'Nickel',
      level: 'raw_material',
      description: 'Metal for high-energy battery cathodes',
      builtInAustralia: 'Y',
      australianCapacity: 'Significant nickel mining in WA',
      globalContext: 'Key material for EV batteries',
      dependencies: [],
      enables: ['BC_CATHODE'],
      companies: [],
      articlesLinks: [],
      icon: '🔩',
      searchTerms: ['nickel', 'metal', 'mining'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'BM_COBALT',
      name: 'Cobalt',
      level: 'raw_material',
      description: 'Metal for battery cathode stability',
      builtInAustralia: 'Y',
      australianCapacity: 'By-product of nickel mining',
      globalContext: 'DRC dominates, but Australia has reserves',
      dependencies: [],
      enables: ['BC_CATHODE'],
      companies: [],
      articlesLinks: [],
      icon: '🔷',
      searchTerms: ['cobalt', 'metal', 'mining'],
      lastVerified: '03/11/2025'
    },
    // Components
    {
      id: 'BC_LITHIUM_CHEM',
      name: 'Lithium Hydroxide/Carbonate',
      level: 'component',
      description: 'Processed lithium chemicals for batteries',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Growing processing capacity, historically exported concentrate',
      globalContext: '98% of spodumene exported for processing',
      dependencies: ['BM_LITHIUM'],
      enables: ['BC_CATHODE'],
      companies: [],
      articlesLinks: ['L0002'],
      icon: '⚗️',
      searchTerms: ['lithium hydroxide', 'lithium carbonate', 'processing'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'BC_CATHODE',
      name: 'Cathode Active Material',
      level: 'component',
      description: 'NMC or LFP cathode powder',
      builtInAustralia: 'MIXED',
      australianCapacity: 'First commercial plants under construction (2025-2026)',
      globalContext: 'China controls 85% of cathode production',
      dependencies: ['BC_LITHIUM_CHEM', 'BM_NICKEL', 'BM_COBALT'],
      enables: ['BC_CELL'],
      companies: [],
      articlesLinks: ['L0002'],
      icon: '➕',
      searchTerms: ['cathode', 'CAM', 'NMC', 'LFP'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'BC_ANODE',
      name: 'Anode Material',
      level: 'component',
      description: 'Graphite or LTO anode powder',
      builtInAustralia: 'MIXED',
      australianCapacity: 'VSPC now producing LTO anode, graphite mostly imported',
      globalContext: 'China dominates anode production',
      dependencies: ['BM_GRAPHITE'],
      enables: ['BC_CELL'],
      companies: [],
      articlesLinks: ['L0002'],
      icon: '➖',
      searchTerms: ['anode', 'graphite', 'LTO'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'BC_CELL',
      name: 'Battery Cell',
      level: 'component',
      description: 'Individual lithium-ion cell',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Limited cell production, Energy Renaissance collapsed 2025',
      globalContext: 'China, Japan, Korea dominate cell manufacturing',
      dependencies: ['BC_CATHODE', 'BC_ANODE'],
      enables: ['FP_BATTERY'],
      companies: ['C0007', 'C0008'],
      articlesLinks: ['L0002'],
      icon: '🔋',
      searchTerms: ['battery cell', 'lithium ion', 'cell'],
      lastVerified: '03/11/2025'
    },
    // Finished Products
    {
      id: 'FP_BATTERY',
      name: 'Battery Pack/Module',
      level: 'finished_product',
      description: 'Complete battery system with BMS',
      builtInAustralia: 'Y',
      australianCapacity: 'Pack assembly and integration available',
      globalContext: 'Pack assembly less capital intensive than cells',
      dependencies: ['BC_CELL'],
      enables: [],
      companies: ['C0007', 'C0008'],
      articlesLinks: ['L0002'],
      icon: '🔋',
      searchTerms: ['battery pack', 'battery module', 'energy storage'],
      lastVerified: '03/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'BATTERY_MAIN',
      name: 'Lithium Battery Supply Chain',
      description: 'Full chain from mining to battery pack',
      flow: ['BM_LITHIUM', 'BC_LITHIUM_CHEM', 'BC_CATHODE', 'BC_CELL', 'FP_BATTERY']
    },
    {
      id: 'BATTERY_ANODE',
      name: 'Anode Supply Chain',
      description: 'Graphite processing to anode',
      flow: ['BM_GRAPHITE', 'BC_ANODE', 'BC_CELL', 'FP_BATTERY']
    }
  ]
};

// Chips/Semiconductors Taxonomy
export const CHIPS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0006',
  productName: 'Chips',
  items: [
    // Raw Materials
    {
      id: 'CM_SILICON',
      name: 'Silicon Metal',
      level: 'raw_material',
      description: 'Metallurgical-grade silicon',
      builtInAustralia: 'Y',
      australianCapacity: 'Government investing $39.8M in Simcoa for expansion',
      globalContext: 'China dominates silicon production',
      dependencies: [],
      enables: ['CC_POLYSILICON'],
      companies: [],
      articlesLinks: ['L0003', 'L0011'],
      icon: '⚫',
      searchTerms: ['silicon', 'silicon metal', 'raw silicon'],
      lastVerified: '03/11/2025'
    },
    // Components
    {
      id: 'CC_POLYSILICON',
      name: 'Polysilicon',
      level: 'component',
      description: 'Ultra-pure silicon for semiconductors',
      builtInAustralia: 'N',
      australianCapacity: 'No domestic polysilicon production',
      globalContext: 'China and US dominate production',
      dependencies: ['CM_SILICON'],
      enables: ['CC_WAFER'],
      companies: [],
      articlesLinks: [],
      icon: '⚪',
      searchTerms: ['polysilicon', 'semiconductor grade silicon'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'CC_WAFER',
      name: 'Silicon Wafer',
      level: 'component',
      description: 'Thin crystalline silicon disc',
      builtInAustralia: 'N',
      australianCapacity: 'No commercial wafer fabrication',
      globalContext: 'Taiwan, Japan, South Korea dominate',
      dependencies: ['CC_POLYSILICON'],
      enables: ['CC_CHIP'],
      companies: [],
      articlesLinks: [],
      icon: '💿',
      searchTerms: ['wafer', 'silicon wafer', 'substrate'],
      lastVerified: '03/11/2025'
    },
    {
      id: 'CC_CHIP',
      name: 'Semiconductor Chip',
      level: 'component',
      description: 'Fabricated integrated circuit',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Design strong (Morse Micro), no large-scale fab, Queensland building first foundry',
      globalContext: 'Taiwan (TSMC) dominates advanced chip manufacturing',
      dependencies: ['CC_WAFER'],
      enables: ['FP_CHIP'],
      companies: ['C0010'],
      articlesLinks: ['L0003', 'L0011'],
      icon: '💻',
      searchTerms: ['chip', 'integrated circuit', 'IC'],
      lastVerified: '03/11/2025'
    },
    // Finished Products
    {
      id: 'FP_CHIP',
      name: 'Packaged Chip/Module',
      level: 'finished_product',
      description: 'Tested and packaged semiconductor ready for integration',
      builtInAustralia: 'Y',
      australianCapacity: 'Morse Micro designs Wi-Fi chips, some packaging capability',
      globalContext: 'Packaging often done in Southeast Asia',
      dependencies: ['CC_CHIP'],
      enables: [],
      companies: ['C0010'],
      articlesLinks: ['L0003', 'L0011'],
      icon: '💾',
      searchTerms: ['packaged chip', 'semiconductor module', 'Wi-Fi chip'],
      lastVerified: '03/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'CHIP_MAIN',
      name: 'Semiconductor Supply Chain',
      description: 'Silicon to finished chip',
      flow: ['CM_SILICON', 'CC_POLYSILICON', 'CC_WAFER', 'CC_CHIP', 'FP_CHIP']
    }
  ]
};

// Steel Taxonomy
export const STEEL_TAXONOMY: ProductTaxonomy = {
  productId: 'P0004',
  productName: 'Steel',
  items: [
    // Raw Materials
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
    // Components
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
    // Finished Products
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

// Shipbuilding Taxonomy (Aluminium Ferries - Austal/Incat)
export const SHIPBUILDING_TAXONOMY: ProductTaxonomy = {
  productId: 'P0076',
  productName: 'Aluminium Ferries',
  items: [
    // Raw Materials
    {
      id: 'SH_ALUMINUM',
      name: 'Marine-Grade Aluminium',
      level: 'raw_material',
      description: 'High-strength aluminium alloy (5000/6000 series) for hull construction',
      builtInAustralia: 'Y',
      australianCapacity: 'Major aluminium producer - 1.6M tonnes annually, smelting in VIC, QLD, NSW',
      globalContext: 'Australia is 6th largest global aluminium producer',
      dependencies: [],
      enables: ['SH_HULL_PLATE', 'SH_EXTRUSION'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminium', 'aluminum', 'marine grade', '5083', '6061'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_STEEL',
      name: 'Marine Steel',
      level: 'raw_material',
      description: 'High-tensile steel for structural components and fittings',
      builtInAustralia: 'Y',
      australianCapacity: 'BlueScope, InfraBuild produce marine-grade steel',
      globalContext: 'Specialized marine steel grades widely available',
      dependencies: [],
      enables: ['SH_STRUCTURE'],
      companies: ['C0004', 'C0005'],
      articlesLinks: [],
      icon: '🔩',
      searchTerms: ['steel', 'marine steel', 'structural steel'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_COMPOSITES',
      name: 'Marine Composites',
      level: 'raw_material',
      description: 'Fiberglass, carbon fiber and resins for lightweight structures',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some composite production, advanced materials often imported',
      globalContext: 'Increasing use in high-performance vessels',
      dependencies: [],
      enables: ['SH_INTERIOR'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['composite', 'fiberglass', 'carbon fiber', 'GRP'],
      lastVerified: '24/01/2026'
    },
    // Components
    {
      id: 'SH_HULL_PLATE',
      name: 'Hull Plating',
      level: 'component',
      description: 'Cut and formed aluminium plates for hull shell',
      builtInAustralia: 'Y',
      australianCapacity: 'Austal and Incat fabricate hulls in-house',
      globalContext: 'Large-scale aluminium fabrication capability',
      dependencies: ['SH_ALUMINUM'],
      enables: ['SH_HULL'],
      companies: ['C0016', 'C0038'],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['hull plate', 'aluminium plate', 'hull fabrication'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_EXTRUSION',
      name: 'Aluminium Extrusions',
      level: 'component',
      description: 'Extruded aluminium profiles for structural framing',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic extrusion capability for marine profiles',
      globalContext: 'Critical for lightweight catamaran construction',
      dependencies: ['SH_ALUMINUM'],
      enables: ['SH_STRUCTURE'],
      companies: [],
      articlesLinks: [],
      icon: '📏',
      searchTerms: ['extrusion', 'aluminium profile', 'T-section'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_STRUCTURE',
      name: 'Structural Framework',
      level: 'component',
      description: 'Welded structural skeleton of the vessel',
      builtInAustralia: 'Y',
      australianCapacity: 'World-class welding and fabrication at Austal/Incat',
      globalContext: 'Critical skill for high-speed vessel construction',
      dependencies: ['SH_EXTRUSION', 'SH_STEEL'],
      enables: ['SH_HULL'],
      companies: ['C0016', 'C0038'],
      articlesLinks: [],
      icon: '🏗️',
      searchTerms: ['structure', 'framework', 'welding'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_HULL',
      name: 'Complete Hull',
      level: 'component',
      description: 'Assembled hull with watertight compartments',
      builtInAustralia: 'Y',
      australianCapacity: 'Austal Henderson, Incat Hobart - world-leading facilities',
      globalContext: 'Australia leads in high-speed aluminium vessel hulls',
      dependencies: ['SH_HULL_PLATE', 'SH_STRUCTURE'],
      enables: ['FP_FERRY'],
      companies: ['C0016', 'C0038'],
      articlesLinks: [],
      icon: '🚢',
      searchTerms: ['hull', 'catamaran hull', 'vessel hull'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_ENGINE',
      name: 'Marine Engines',
      level: 'component',
      description: 'Diesel engines or gas turbines for propulsion',
      builtInAustralia: 'N',
      australianCapacity: 'No domestic marine engine manufacturing',
      globalContext: 'MTU, Caterpillar, Rolls-Royce dominate marine engines',
      dependencies: [],
      enables: ['SH_PROPULSION'],
      companies: [],
      articlesLinks: [],
      icon: '⚙️',
      searchTerms: ['engine', 'diesel', 'gas turbine', 'MTU'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_PROPULSION',
      name: 'Propulsion System',
      level: 'component',
      description: 'Waterjets, propellers, shafting and gearboxes',
      builtInAustralia: 'MIXED',
      australianCapacity: 'System integration local, components mostly imported',
      globalContext: 'Waterjets common for high-speed ferries',
      dependencies: ['SH_ENGINE'],
      enables: ['FP_FERRY'],
      companies: [],
      articlesLinks: [],
      icon: '🔄',
      searchTerms: ['propulsion', 'waterjet', 'propeller'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_ELECTRONICS',
      name: 'Marine Electronics & Navigation',
      level: 'component',
      description: 'Radar, GPS, communications, and bridge systems',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some local integration, most hardware imported',
      globalContext: 'Specialized marine electronics market',
      dependencies: [],
      enables: ['FP_FERRY'],
      companies: [],
      articlesLinks: [],
      icon: '📡',
      searchTerms: ['electronics', 'navigation', 'radar', 'bridge'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'SH_INTERIOR',
      name: 'Interior Fit-out',
      level: 'component',
      description: 'Seating, fixtures, HVAC, and passenger amenities',
      builtInAustralia: 'Y',
      australianCapacity: 'Local fit-out and upholstery capability',
      globalContext: 'Often customized to operator requirements',
      dependencies: ['SH_COMPOSITES'],
      enables: ['FP_FERRY'],
      companies: [],
      articlesLinks: [],
      icon: '💺',
      searchTerms: ['interior', 'fit-out', 'seating', 'HVAC'],
      lastVerified: '24/01/2026'
    },
    // Finished Products
    {
      id: 'FP_FERRY',
      name: 'High-Speed Aluminium Ferry',
      level: 'finished_product',
      description: 'Complete passenger/vehicle ferry ready for operation',
      builtInAustralia: 'Y',
      australianCapacity: 'World leaders - Austal and Incat export globally, 100+ vessels delivered',
      globalContext: 'Australia dominates high-speed aluminium ferry market globally',
      dependencies: ['SH_HULL', 'SH_PROPULSION', 'SH_ELECTRONICS', 'SH_INTERIOR'],
      enables: [],
      companies: ['C0016', 'C0038'],
      articlesLinks: [],
      icon: '⛴️',
      searchTerms: ['ferry', 'catamaran', 'high-speed vessel', 'passenger ferry'],
      lastVerified: '24/01/2026'
    }
  ],
  supplyChains: [
    {
      id: 'SHIP_HULL_CHAIN',
      name: 'Hull Fabrication Chain',
      description: 'Aluminium to assembled hull',
      flow: ['SH_ALUMINUM', 'SH_HULL_PLATE', 'SH_HULL', 'FP_FERRY']
    },
    {
      id: 'SHIP_STRUCTURE_CHAIN',
      name: 'Structural Framework Chain',
      description: 'Extrusions and steel to vessel structure',
      flow: ['SH_ALUMINUM', 'SH_EXTRUSION', 'SH_STRUCTURE', 'SH_HULL', 'FP_FERRY']
    },
    {
      id: 'SHIP_PROPULSION_CHAIN',
      name: 'Propulsion System Chain',
      description: 'Engines to propulsion system',
      flow: ['SH_ENGINE', 'SH_PROPULSION', 'FP_FERRY']
    }
  ]
};

// Blood Plasma Products Taxonomy (CSL)
export const BLOOD_PRODUCTS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0068',
  productName: 'Blood Plasma Products',
  items: [
    // Raw Materials
    {
      id: 'BP_PLASMA',
      name: 'Human Blood Plasma',
      level: 'raw_material',
      description: 'Plasma collected from voluntary blood donors',
      builtInAustralia: 'Y',
      australianCapacity: 'Australian Red Cross Lifeblood collects ~700,000 donations annually',
      globalContext: 'Australia has strong voluntary donor system',
      dependencies: [],
      enables: ['BP_CRYO'],
      companies: [],
      articlesLinks: [],
      icon: '🩸',
      searchTerms: ['plasma', 'blood plasma', 'donor plasma', 'source plasma'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_CHEMICALS',
      name: 'Fractionation Chemicals',
      level: 'raw_material',
      description: 'Ethanol, glycine, and other reagents for plasma separation',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some chemicals domestic, pharmaceutical-grade may be imported',
      globalContext: 'Specialized pharmaceutical reagents',
      dependencies: [],
      enables: ['BP_FRACTION'],
      companies: [],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['ethanol', 'reagent', 'fractionation chemical'],
      lastVerified: '24/01/2026'
    },
    // Components
    {
      id: 'BP_CRYO',
      name: 'Cryoprecipitate',
      level: 'component',
      description: 'Cold-precipitated plasma proteins (clotting factors)',
      builtInAustralia: 'Y',
      australianCapacity: 'Produced at CSL Broadmeadows facility',
      globalContext: 'First step in plasma fractionation process',
      dependencies: ['BP_PLASMA'],
      enables: ['BP_FRACTION'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '❄️',
      searchTerms: ['cryoprecipitate', 'cryo', 'clotting factors'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_FRACTION',
      name: 'Plasma Fractionation',
      level: 'component',
      description: 'Cohn ethanol fractionation process to separate protein fractions',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL Broadmeadows - largest plasma fractionation facility in Southern Hemisphere',
      globalContext: 'Complex manufacturing process requiring specialized facilities',
      dependencies: ['BP_CRYO', 'BP_CHEMICALS'],
      enables: ['BP_IGG', 'BP_ALBUMIN', 'BP_FACTOR8'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '🏭',
      searchTerms: ['fractionation', 'Cohn process', 'plasma processing'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_IGG',
      name: 'Immunoglobulin (IgG)',
      level: 'component',
      description: 'Concentrated antibodies for immune deficiency treatment',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL produces Intragam, Privigen locally',
      globalContext: 'High-value product, global demand exceeds supply',
      dependencies: ['BP_FRACTION'],
      enables: ['FP_PLASMA'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['immunoglobulin', 'IgG', 'IVIG', 'antibodies'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_ALBUMIN',
      name: 'Human Albumin',
      level: 'component',
      description: 'Purified albumin for fluid resuscitation and liver disease',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL Behring produces Albumex',
      globalContext: 'Essential critical care medicine',
      dependencies: ['BP_FRACTION'],
      enables: ['FP_PLASMA'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '💧',
      searchTerms: ['albumin', 'human albumin', 'Albumex'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_FACTOR8',
      name: 'Clotting Factors (Factor VIII/IX)',
      level: 'component',
      description: 'Concentrated clotting factors for haemophilia treatment',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL produces plasma-derived factors, also recombinant',
      globalContext: 'Critical for haemophilia patients',
      dependencies: ['BP_FRACTION'],
      enables: ['FP_PLASMA'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '🩹',
      searchTerms: ['factor VIII', 'factor IX', 'clotting factor', 'haemophilia'],
      lastVerified: '24/01/2026'
    },
    // Finished Products
    {
      id: 'FP_PLASMA',
      name: 'Finished Plasma Products',
      level: 'finished_product',
      description: 'Sterile, packaged plasma-derived therapies ready for clinical use',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL Behring Broadmeadows supplies Australian healthcare and exports globally',
      globalContext: 'CSL is one of world\'s largest plasma product manufacturers',
      dependencies: ['BP_IGG', 'BP_ALBUMIN', 'BP_FACTOR8'],
      enables: [],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '💉',
      searchTerms: ['plasma products', 'blood products', 'biologics'],
      lastVerified: '24/01/2026'
    }
  ],
  supplyChains: [
    {
      id: 'BLOOD_MAIN_CHAIN',
      name: 'Plasma Fractionation Chain',
      description: 'Donor plasma to finished plasma products',
      flow: ['BP_PLASMA', 'BP_CRYO', 'BP_FRACTION', 'BP_IGG', 'FP_PLASMA']
    },
    {
      id: 'BLOOD_ALBUMIN_CHAIN',
      name: 'Albumin Production Chain',
      description: 'Plasma to albumin products',
      flow: ['BP_PLASMA', 'BP_CRYO', 'BP_FRACTION', 'BP_ALBUMIN', 'FP_PLASMA']
    },
    {
      id: 'BLOOD_FACTOR_CHAIN',
      name: 'Clotting Factor Chain',
      description: 'Plasma to clotting factors',
      flow: ['BP_PLASMA', 'BP_CRYO', 'BP_FRACTION', 'BP_FACTOR8', 'FP_PLASMA']
    }
  ]
};

// Mining Explosives Taxonomy (Orica)
export const EXPLOSIVES_TAXONOMY: ProductTaxonomy = {
  productId: 'P0062',
  productName: 'Mining Explosives',
  items: [
    // Raw Materials
    {
      id: 'EX_AMMONIA',
      name: 'Ammonia',
      level: 'raw_material',
      description: 'Anhydrous ammonia produced from natural gas',
      builtInAustralia: 'Y',
      australianCapacity: 'Incitec Pivot and others produce ammonia domestically',
      globalContext: 'Base chemical for ammonium nitrate production',
      dependencies: [],
      enables: ['EX_AN'],
      companies: ['C0042'],
      articlesLinks: [],
      icon: '💨',
      searchTerms: ['ammonia', 'anhydrous ammonia', 'NH3'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'EX_NITRIC',
      name: 'Nitric Acid',
      level: 'raw_material',
      description: 'Strong acid produced from ammonia oxidation',
      builtInAustralia: 'Y',
      australianCapacity: 'Produced at Orica and Incitec Pivot facilities',
      globalContext: 'Essential intermediate for explosives manufacturing',
      dependencies: [],
      enables: ['EX_AN'],
      companies: ['C0041', 'C0042'],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['nitric acid', 'HNO3', 'acid'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'EX_FUEL_OIL',
      name: 'Fuel Oil (Diesel)',
      level: 'raw_material',
      description: 'Diesel fuel as sensitizer in bulk explosives',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic refining capacity available',
      globalContext: 'Standard industrial fuel',
      dependencies: [],
      enables: ['EX_ANFO', 'EX_EMULSION'],
      companies: [],
      articlesLinks: [],
      icon: '⛽',
      searchTerms: ['fuel oil', 'diesel', 'sensitizer'],
      lastVerified: '24/01/2026'
    },
    // Components
    {
      id: 'EX_AN',
      name: 'Ammonium Nitrate (AN)',
      level: 'component',
      description: 'Oxidizer for explosive mixtures - prill and solution forms',
      builtInAustralia: 'Y',
      australianCapacity: 'Orica Kooragang Island (Newcastle) produces 750,000 tonnes annually',
      globalContext: 'Primary explosive oxidizer globally',
      dependencies: ['EX_AMMONIA', 'EX_NITRIC'],
      enables: ['EX_ANFO', 'EX_EMULSION'],
      companies: ['C0041'],
      articlesLinks: [],
      icon: '⚪',
      searchTerms: ['ammonium nitrate', 'AN', 'AN prill', 'oxidizer'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'EX_ANFO',
      name: 'ANFO (Ammonium Nitrate Fuel Oil)',
      level: 'component',
      description: 'Simple bulk explosive mixture for dry conditions',
      builtInAustralia: 'Y',
      australianCapacity: 'Mixed at mine sites using Orica mobile manufacturing units',
      globalContext: 'Most widely used bulk explosive in mining',
      dependencies: ['EX_AN', 'EX_FUEL_OIL'],
      enables: ['FP_EXPLOSIVE'],
      companies: ['C0041'],
      articlesLinks: [],
      icon: '💥',
      searchTerms: ['ANFO', 'bulk explosive', 'blasting agent'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'EX_EMULSION',
      name: 'Emulsion Explosives',
      level: 'component',
      description: 'Water-resistant explosive emulsion for wet conditions',
      builtInAustralia: 'Y',
      australianCapacity: 'Orica manufactures at multiple Australian sites',
      globalContext: 'Premium product for underground and wet mining',
      dependencies: ['EX_AN', 'EX_FUEL_OIL'],
      enables: ['FP_EXPLOSIVE'],
      companies: ['C0041'],
      articlesLinks: [],
      icon: '🧴',
      searchTerms: ['emulsion', 'water gel', 'slurry explosive'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'EX_DETONATOR',
      name: 'Electronic Detonators',
      level: 'component',
      description: 'Precision timing detonators for blast initiation',
      builtInAustralia: 'Y',
      australianCapacity: 'Orica manufactures i-kon and WebGen wireless detonators',
      globalContext: 'Orica leads in electronic detonator technology globally',
      dependencies: [],
      enables: ['FP_EXPLOSIVE'],
      companies: ['C0041'],
      articlesLinks: [],
      icon: '⏱️',
      searchTerms: ['detonator', 'electronic detonator', 'i-kon', 'WebGen'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'EX_BOOSTER',
      name: 'Boosters/Primers',
      level: 'component',
      description: 'High-energy initiating explosives to detonate bulk product',
      builtInAustralia: 'Y',
      australianCapacity: 'Orica produces boosters at Australian facilities',
      globalContext: 'Essential component of blasting system',
      dependencies: [],
      enables: ['FP_EXPLOSIVE'],
      companies: ['C0041'],
      articlesLinks: [],
      icon: '🔴',
      searchTerms: ['booster', 'primer', 'cast booster', 'pentolite'],
      lastVerified: '24/01/2026'
    },
    // Finished Products
    {
      id: 'FP_EXPLOSIVE',
      name: 'Complete Blasting System',
      level: 'finished_product',
      description: 'Integrated mining explosive system with digital blast management',
      builtInAustralia: 'Y',
      australianCapacity: 'Orica is world\'s largest commercial explosives company, HQ in Melbourne',
      globalContext: 'Australia-based Orica supplies mining operations in 100+ countries',
      dependencies: ['EX_ANFO', 'EX_EMULSION', 'EX_DETONATOR', 'EX_BOOSTER'],
      enables: [],
      companies: ['C0041'],
      articlesLinks: [],
      icon: '⛏️',
      searchTerms: ['blasting', 'mining explosives', 'commercial explosives'],
      lastVerified: '24/01/2026'
    }
  ],
  supplyChains: [
    {
      id: 'EXPLOSIVE_ANFO_CHAIN',
      name: 'ANFO Production Chain',
      description: 'Ammonia to bulk ANFO explosive',
      flow: ['EX_AMMONIA', 'EX_AN', 'EX_ANFO', 'FP_EXPLOSIVE']
    },
    {
      id: 'EXPLOSIVE_EMULSION_CHAIN',
      name: 'Emulsion Production Chain',
      description: 'Raw materials to emulsion explosive',
      flow: ['EX_NITRIC', 'EX_AN', 'EX_EMULSION', 'FP_EXPLOSIVE']
    },
    {
      id: 'EXPLOSIVE_INITIATION_CHAIN',
      name: 'Initiation System Chain',
      description: 'Detonators and boosters for blast initiation',
      flow: ['EX_DETONATOR', 'EX_BOOSTER', 'FP_EXPLOSIVE']
    }
  ]
};

// Helper function to get taxonomy by product ID
export function getTaxonomyByProductId(productId: string): ProductTaxonomy | undefined {
  switch (productId) {
    case 'P0001':
      return ROCKETS_TAXONOMY;
    case 'P0003':
      return SOLAR_TAXONOMY;
    case 'P0004':
      return STEEL_TAXONOMY;
    case 'P0005':
      return BATTERIES_TAXONOMY;
    case 'P0006':
      return CHIPS_TAXONOMY;
    case 'P0062':
      return EXPLOSIVES_TAXONOMY;
    case 'P0068':
      return BLOOD_PRODUCTS_TAXONOMY;
    case 'P0076':
      return SHIPBUILDING_TAXONOMY;
    default:
      return undefined;
  }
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