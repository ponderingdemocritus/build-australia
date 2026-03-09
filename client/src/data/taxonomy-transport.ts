import type { ProductTaxonomy } from './taxonomy-types';

export const ELECTRIC_BUS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0035',
  productName: 'Electric Buses',
  items: [
    { id: 'EB_STEEL', name: 'Steel Chassis Components', level: 'raw_material', description: 'Domestic steel for bus chassis frames', builtInAustralia: 'Y', dependencies: [], enables: ['EB_CHASSIS'], companies: [], articlesLinks: [], icon: '🏗️', searchTerms: ['steel', 'chassis steel', 'bus frame', 'structural steel'], lastVerified: '25/11/2025' },
    { id: 'EB_ALUMINUM', name: 'Aluminium Body Panels', level: 'raw_material', description: 'Domestic aluminium for lightweight bus body', builtInAustralia: 'Y', dependencies: [], enables: ['EB_BODY'], companies: [], articlesLinks: [], icon: '🔘', searchTerms: ['aluminium', 'aluminum', 'body panels', 'lightweight panels'], lastVerified: '25/11/2025' },
    { id: 'EB_BATTERY_CELLS', name: 'Lithium Battery Cells', level: 'raw_material', description: 'Battery cells imported from Chinese manufacturers (CATL)', builtInAustralia: 'N', dependencies: [], enables: ['EB_BATTERY'], companies: [], articlesLinks: [], icon: '🔋', searchTerms: ['lithium cells', 'battery cells', 'CATL', 'imported cells'], lastVerified: '25/11/2025' },
    { id: 'EB_CHASSIS', name: 'Bus Chassis', level: 'component', description: 'Chassis assembled at Foton Mobility Nowra facility', builtInAustralia: 'Y', dependencies: ['EB_STEEL'], enables: ['EB_BUS'], companies: ['C0034'], articlesLinks: [], icon: '🚌', searchTerms: ['bus chassis', 'chassis assembly', 'Foton chassis', 'Nowra'], lastVerified: '25/11/2025' },
    { id: 'EB_BODY', name: 'Bus Body/Shell', level: 'component', description: 'Aluminium body panels fabricated and fitted at Nowra', builtInAustralia: 'Y', dependencies: ['EB_ALUMINUM'], enables: ['EB_BUS'], companies: ['C0034'], articlesLinks: [], icon: '🚌', searchTerms: ['bus body', 'bus shell', 'body fabrication', 'aluminium bus body'], lastVerified: '25/11/2025' },
    { id: 'EB_BATTERY', name: 'Battery Pack System', level: 'component', description: 'Battery integration and BMS at Nowra, cells imported', builtInAustralia: 'MIXED', dependencies: ['EB_BATTERY_CELLS'], enables: ['EB_BUS'], companies: ['C0034'], articlesLinks: [], icon: '🔋', searchTerms: ['battery pack', 'BMS', 'battery integration', 'bus battery'], lastVerified: '25/11/2025' },
    { id: 'EB_MOTOR', name: 'Electric Drive Motor', level: 'component', description: 'Electric motors imported from Foton/CATL supply chain', builtInAustralia: 'N', dependencies: [], enables: ['EB_BUS'], companies: [], articlesLinks: [], icon: '⚡', searchTerms: ['electric motor', 'drive motor', 'traction motor', 'EV motor'], lastVerified: '25/11/2025' },
    { id: 'EB_INTERIOR', name: 'Interior Fit-out', level: 'component', description: 'Seating, handrails, accessibility features fitted locally to TfNSW specifications', builtInAustralia: 'Y', dependencies: [], enables: ['EB_BUS'], companies: ['C0034'], articlesLinks: [], icon: '💺', searchTerms: ['interior fitout', 'bus seating', 'accessibility', 'handrails'], lastVerified: '25/11/2025' },
    { id: 'EB_BUS', name: 'Electric Bus', level: 'finished_product', description: 'Foton Mobility assembles electric buses at Nowra, NSW for Transport for NSW. First Australian-built electric buses for public transit.', builtInAustralia: 'Y', australianCapacity: 'NSW Government committed to transitioning entire 8,000+ bus fleet to zero-emission', dependencies: ['EB_CHASSIS', 'EB_BODY', 'EB_BATTERY', 'EB_MOTOR', 'EB_INTERIOR'], enables: [], companies: ['C0034'], articlesLinks: ['L0020'], icon: '🚌', searchTerms: ['electric bus', 'zero emission bus', 'Foton Mobility', 'Nowra', 'TfNSW'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'EB_CHASSIS_CHAIN', name: 'Chassis Supply Chain', description: 'Steel processing to chassis assembly to finished electric bus', flow: ['EB_STEEL', 'EB_CHASSIS', 'EB_BUS'] },
    { id: 'EB_BODY_CHAIN', name: 'Body Supply Chain', description: 'Aluminium processing to body fabrication to finished electric bus', flow: ['EB_ALUMINUM', 'EB_BODY', 'EB_BUS'] },
    { id: 'EB_BATTERY_CHAIN', name: 'Battery Supply Chain', description: 'Imported battery cells to battery pack integration to finished electric bus', flow: ['EB_BATTERY_CELLS', 'EB_BATTERY', 'EB_BUS'] }
  ]
};

export const FERRY_TAXONOMY: ProductTaxonomy = {
  productId: 'P0036',
  productName: 'Ferries',
  items: [
    { id: 'FE_ALUMINUM', name: 'Marine-Grade Aluminium', level: 'raw_material', description: 'Domestic aluminium smelting, 5083 alloy for corrosion resistance', builtInAustralia: 'Y', dependencies: [], enables: ['FE_HULL'], companies: [], articlesLinks: [], icon: '🔘', searchTerms: ['marine aluminium', '5083 alloy', 'aluminium smelting', 'corrosion resistant'], lastVerified: '25/11/2025' },
    { id: 'FE_STEEL', name: 'Marine Steel', level: 'raw_material', description: 'BlueScope and InfraBuild produce marine-grade steel', builtInAustralia: 'Y', dependencies: [], enables: ['FE_STRUCTURE'], companies: [], articlesLinks: [], icon: '🔩', searchTerms: ['marine steel', 'BlueScope', 'InfraBuild', 'shipbuilding steel'], lastVerified: '25/11/2025' },
    { id: 'FE_HULL', name: 'Aluminium Hull', level: 'component', description: 'Fabricated at Austal Henderson shipyard in WA', builtInAustralia: 'Y', dependencies: ['FE_ALUMINUM'], enables: ['FE_VESSEL'], companies: ['C0020'], articlesLinks: [], icon: '🚢', searchTerms: ['aluminium hull', 'ship hull', 'Austal hull', 'Henderson shipyard'], lastVerified: '25/11/2025' },
    { id: 'FE_STRUCTURE', name: 'Superstructure & Fitout', level: 'component', description: 'Built and outfitted at Henderson with local trades', builtInAustralia: 'Y', dependencies: ['FE_STEEL'], enables: ['FE_VESSEL'], companies: ['C0020'], articlesLinks: [], icon: '🏗️', searchTerms: ['superstructure', 'ship fitout', 'vessel outfitting', 'Henderson'], lastVerified: '25/11/2025' },
    { id: 'FE_PROPULSION', name: 'Propulsion System', level: 'component', description: 'System integration local, diesel engines and waterjets imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['FE_VESSEL'], companies: [], articlesLinks: [], icon: '⚙️', searchTerms: ['propulsion', 'waterjet', 'diesel engine', 'marine propulsion'], lastVerified: '25/11/2025' },
    { id: 'FE_NAVIGATION', name: 'Navigation & Safety Systems', level: 'component', description: 'Bridge integration local, some electronics imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['FE_VESSEL'], companies: [], articlesLinks: [], icon: '📡', searchTerms: ['navigation', 'bridge systems', 'marine safety', 'marine electronics'], lastVerified: '25/11/2025' },
    { id: 'FE_VESSEL', name: 'Passenger/Vehicle Ferry', level: 'finished_product', description: 'Austal builds ferries at Henderson, WA for domestic operators and international export. Trimaran and catamaran designs.', builtInAustralia: 'Y', australianCapacity: 'Austal is one of the world\'s largest aluminium shipbuilders', dependencies: ['FE_HULL', 'FE_STRUCTURE', 'FE_PROPULSION', 'FE_NAVIGATION'], enables: [], companies: ['C0020'], articlesLinks: [], icon: '🛳️', searchTerms: ['ferry', 'passenger ferry', 'Austal', 'catamaran', 'trimaran'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'FE_HULL_CHAIN', name: 'Hull Supply Chain', description: 'Marine-grade aluminium to hull fabrication to finished ferry', flow: ['FE_ALUMINUM', 'FE_HULL', 'FE_VESSEL'] },
    { id: 'FE_STRUCTURE_CHAIN', name: 'Superstructure Supply Chain', description: 'Marine steel to superstructure and fitout to finished ferry', flow: ['FE_STEEL', 'FE_STRUCTURE', 'FE_VESSEL'] }
  ]
};

export const TRAIN_TAXONOMY: ProductTaxonomy = {
  productId: 'P0037',
  productName: 'Passenger Trains',
  items: [
    { id: 'TR_STEEL', name: 'Structural Steel', level: 'raw_material', description: 'Domestic steel for railcar body frames and bogies', builtInAustralia: 'Y', dependencies: [], enables: ['TR_BODY'], companies: [], articlesLinks: [], icon: '🏗️', searchTerms: ['structural steel', 'railcar steel', 'bogie steel', 'train frame'], lastVerified: '24/01/2026' },
    { id: 'TR_ALUMINUM', name: 'Aluminium Extrusions', level: 'raw_material', description: 'Domestic aluminium for lightweight car body panels', builtInAustralia: 'Y', dependencies: [], enables: ['TR_BODY'], companies: [], articlesLinks: [], icon: '🔘', searchTerms: ['aluminium extrusion', 'railcar aluminium', 'lightweight panels', 'train body panels'], lastVerified: '24/01/2026' },
    { id: 'TR_BODY', name: 'Railcar Body Shell', level: 'component', description: 'Alstom fabricates stainless steel/aluminium car bodies at Ballarat facility', builtInAustralia: 'Y', dependencies: ['TR_STEEL', 'TR_ALUMINUM'], enables: ['TR_TRAIN'], companies: ['C0049'], articlesLinks: [], icon: '🚃', searchTerms: ['railcar body', 'car shell', 'Alstom Ballarat', 'body fabrication'], lastVerified: '24/01/2026' },
    { id: 'TR_BOGIE', name: 'Bogie/Wheelset', level: 'component', description: 'Some bogie assembly local at Ballarat, key components imported from Alstom global supply chain', builtInAustralia: 'MIXED', dependencies: [], enables: ['TR_TRAIN'], companies: ['C0049'], articlesLinks: [], icon: '🔧', searchTerms: ['bogie', 'wheelset', 'train bogie', 'rail wheelset'], lastVerified: '24/01/2026' },
    { id: 'TR_TRACTION', name: 'Traction & Electrical Systems', level: 'component', description: 'Traction motors, transformers and power electronics imported from Alstom France/India', builtInAustralia: 'N', dependencies: [], enables: ['TR_TRAIN'], companies: [], articlesLinks: [], icon: '⚡', searchTerms: ['traction motor', 'power electronics', 'transformer', 'train electrical'], lastVerified: '24/01/2026' },
    { id: 'TR_INTERIOR', name: 'Interior Fit-out', level: 'component', description: 'Seating, flooring, accessibility features, HVAC installed at Ballarat using local suppliers', builtInAustralia: 'Y', dependencies: [], enables: ['TR_TRAIN'], companies: ['C0049'], articlesLinks: [], icon: '💺', searchTerms: ['train interior', 'railcar fitout', 'train seating', 'HVAC'], lastVerified: '24/01/2026' },
    { id: 'TR_SIGNALING', name: 'Signaling & Control Systems', level: 'component', description: 'Alstom provides signaling with local integration, some systems from European supply', builtInAustralia: 'MIXED', dependencies: [], enables: ['TR_TRAIN'], companies: [], articlesLinks: [], icon: '📡', searchTerms: ['signaling', 'train control', 'rail signaling', 'ETCS'], lastVerified: '24/01/2026' },
    { id: 'TR_TRAIN', name: "Passenger Train (X'Trapolis/Citadis)", level: 'finished_product', description: "Alstom Ballarat assembles X'Trapolis trains for Melbourne Metro and Citadis trams. Also produces rolling stock for Queensland Rail.", builtInAustralia: 'Y', australianCapacity: 'Ballarat facility employs 700+ workers, largest train manufacturing site in Australia', dependencies: ['TR_BODY', 'TR_BOGIE', 'TR_TRACTION', 'TR_INTERIOR', 'TR_SIGNALING'], enables: [], companies: ['C0049'], articlesLinks: [], icon: '🚆', searchTerms: ["X'Trapolis", 'Citadis', 'Alstom Ballarat', 'Melbourne Metro', 'passenger train'], lastVerified: '24/01/2026' }
  ],
  supplyChains: [
    { id: 'TR_BODY_CHAIN', name: 'Railcar Body Supply Chain', description: 'Structural steel and aluminium to body shell fabrication to finished train', flow: ['TR_STEEL', 'TR_BODY', 'TR_TRAIN'] },
    { id: 'TR_TRACTION_CHAIN', name: 'Traction Supply Chain', description: 'Imported traction and electrical systems to finished train', flow: ['TR_TRACTION', 'TR_TRAIN'] }
  ]
};
