import type { ProductTaxonomy } from './taxonomy-types';

export const LIGHT_AIRCRAFT_TAXONOMY: ProductTaxonomy = {
  productId: 'P0066',
  productName: 'Light Aircraft',
  items: [
    // Raw Materials
    { id: 'LA_COMPOSITE', name: 'Fiberglass Composite', level: 'raw_material', description: 'Some fiberglass layup domestic, resins often imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['LA_AIRFRAME'], companies: [], articlesLinks: [], icon: '🧪', searchTerms: ['fiberglass', 'composite', 'resin', 'layup'], lastVerified: '25/11/2025' },
    { id: 'LA_ALUMINUM', name: 'Aluminium Alloy', level: 'raw_material', description: 'Domestic aluminium for engine and fittings', builtInAustralia: 'Y', dependencies: [], enables: ['LA_ENGINE'], companies: [], articlesLinks: [], icon: '🔘', searchTerms: ['aluminium', 'aluminum', 'alloy', 'aircraft aluminium'], lastVerified: '25/11/2025' },
    // Components
    { id: 'LA_AIRFRAME', name: 'Composite Airframe', level: 'component', description: 'Jabiru lays up fiberglass fuselage and wings at Bundaberg factory', builtInAustralia: 'Y', dependencies: ['LA_COMPOSITE'], enables: ['LA_AIRCRAFT'], companies: ['C0044'], articlesLinks: [], icon: '🛩️', searchTerms: ['airframe', 'fuselage', 'wings', 'fiberglass airframe', 'Jabiru'], lastVerified: '25/11/2025' },
    { id: 'LA_ENGINE', name: 'Jabiru Engine', level: 'component', description: 'Jabiru designs and manufactures its own aircraft engines in Bundaberg - rare for light aircraft manufacturers', builtInAustralia: 'Y', dependencies: ['LA_ALUMINUM'], enables: ['LA_AIRCRAFT'], companies: ['C0044'], articlesLinks: [], icon: '⚙️', searchTerms: ['Jabiru engine', 'aircraft engine', 'light aircraft engine', 'Bundaberg'], lastVerified: '25/11/2025' },
    { id: 'LA_AVIONICS', name: 'Avionics & Instruments', level: 'component', description: 'Flight instruments and avionics from Garmin and other international suppliers', builtInAustralia: 'N', dependencies: [], enables: ['LA_AIRCRAFT'], companies: [], articlesLinks: [], icon: '📡', searchTerms: ['avionics', 'flight instruments', 'Garmin', 'cockpit instruments'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'LA_AIRCRAFT', name: 'Jabiru Light Sport Aircraft', level: 'finished_product', description: 'Jabiru builds complete aircraft and engines at Bundaberg, QLD. One of few companies worldwide that manufactures both airframe and engine. Over 2,000 aircraft delivered globally.', builtInAustralia: 'Y', dependencies: ['LA_AIRFRAME', 'LA_ENGINE', 'LA_AVIONICS'], enables: [], companies: ['C0044'], articlesLinks: [], icon: '🛩️', searchTerms: ['Jabiru', 'light sport aircraft', 'LSA', 'Bundaberg', 'light aircraft'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'LA_MAIN', name: 'Airframe Supply Chain', description: 'Fiberglass composite to airframe to finished light aircraft', flow: ['LA_COMPOSITE', 'LA_AIRFRAME', 'LA_AIRCRAFT'] },
    { id: 'LA_ENGINE_CHAIN', name: 'Engine Supply Chain', description: 'Aluminium alloy to Jabiru engine to finished light aircraft', flow: ['LA_ALUMINUM', 'LA_ENGINE', 'LA_AIRCRAFT'] }
  ]
};

export const AIRCRAFT_COMPONENTS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0067',
  productName: 'Aircraft Components',
  items: [
    // Raw Materials
    { id: 'AC_CARBON_FIBRE', name: 'Carbon Fibre Prepreg', level: 'raw_material', description: 'Aerospace-grade carbon fibre prepreg imported from Toray (Japan) and Hexcel (USA)', builtInAustralia: 'N', dependencies: [], enables: ['AC_LAYUP'], companies: [], articlesLinks: [], icon: '🧪', searchTerms: ['carbon fibre', 'prepreg', 'Toray', 'Hexcel', 'aerospace composite'], lastVerified: '25/11/2025' },
    { id: 'AC_TITANIUM', name: 'Titanium Fasteners', level: 'raw_material', description: 'Aerospace-grade titanium fasteners imported', builtInAustralia: 'N', dependencies: [], enables: ['AC_ASSEMBLY'], companies: [], articlesLinks: [], icon: '🔩', searchTerms: ['titanium', 'fasteners', 'aerospace fasteners', 'titanium bolts'], lastVerified: '25/11/2025' },
    // Components
    { id: 'AC_LAYUP', name: 'Carbon Fibre Layup & Cure', level: 'component', description: 'Boeing Australia performs automated fibre placement and autoclave curing at Fishermans Bend', builtInAustralia: 'Y', dependencies: ['AC_CARBON_FIBRE'], enables: ['AC_ASSEMBLY'], companies: ['C0045'], articlesLinks: [], icon: '🏭', searchTerms: ['fibre placement', 'autoclave', 'layup', 'Fishermans Bend', 'Boeing Australia'], lastVerified: '25/11/2025' },
    { id: 'AC_ASSEMBLY', name: 'Aerostructure Assembly', level: 'component', description: 'Trailing edge assemblies, flaps, and moveable surfaces assembled with precision tooling', builtInAustralia: 'Y', dependencies: ['AC_LAYUP', 'AC_TITANIUM'], enables: ['AC_PRODUCT'], companies: ['C0045'], articlesLinks: [], icon: '✈️', searchTerms: ['aerostructure', 'trailing edge', 'flaps', 'assembly', 'precision tooling'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'AC_PRODUCT', name: '787 Dreamliner Aerostructures', level: 'finished_product', description: 'Boeing Aerostructures Australia manufactures trailing edge components for every 787 Dreamliner at Fishermans Bend. Australia\'s largest aerospace export contract ($5B+ over 20 years).', builtInAustralia: 'Y', dependencies: ['AC_ASSEMBLY'], enables: [], companies: ['C0045'], articlesLinks: ['L0029'], icon: '✈️', searchTerms: ['787 Dreamliner', 'Boeing', 'aerostructures', 'Fishermans Bend', 'aerospace export'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'AC_MAIN', name: 'Aerostructures Supply Chain', description: 'Carbon fibre prepreg to layup and cure to assembly to finished 787 aerostructures', flow: ['AC_CARBON_FIBRE', 'AC_LAYUP', 'AC_ASSEMBLY', 'AC_PRODUCT'] }
  ]
};

export const AEROSPACE_COMPOSITES_TAXONOMY: ProductTaxonomy = {
  productId: 'P0078',
  productName: 'Aerospace Composites',
  items: [
    // Raw Materials
    { id: 'AE_CARBON', name: 'Carbon Fibre Tow', level: 'raw_material', description: 'Carbon fibre tow imported from Japan (Toray) and USA (Hexcel)', builtInAustralia: 'N', dependencies: [], enables: ['AE_PREPREG'], companies: [], articlesLinks: [], icon: '🧵', searchTerms: ['carbon fibre tow', 'Toray', 'Hexcel', 'carbon tow'], lastVerified: '25/11/2025' },
    { id: 'AE_RESIN', name: 'Aerospace Epoxy Resin', level: 'raw_material', description: 'Some resin systems blended locally, base resins imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['AE_PREPREG'], companies: [], articlesLinks: [], icon: '🧪', searchTerms: ['epoxy resin', 'aerospace resin', 'resin system', 'composite resin'], lastVerified: '25/11/2025' },
    // Components
    { id: 'AE_PREPREG', name: 'Prepreg / Pre-impregnated Composite', level: 'component', description: 'Some prepreg production at Quickstep Holdings (Sydney), much imported', builtInAustralia: 'MIXED', dependencies: ['AE_CARBON', 'AE_RESIN'], enables: ['AE_PART'], companies: [], articlesLinks: [], icon: '📜', searchTerms: ['prepreg', 'pre-impregnated', 'Quickstep', 'composite sheet'], lastVerified: '25/11/2025' },
    { id: 'AE_PART', name: 'Cured Composite Part', level: 'component', description: 'Australian aerospace composites manufacturers (Quickstep, ACS Australia) produce cured parts for Boeing, Lockheed Martin, JSF programs', builtInAustralia: 'Y', dependencies: ['AE_PREPREG'], enables: ['AE_PRODUCT'], companies: [], articlesLinks: [], icon: '✈️', searchTerms: ['cured composite', 'aerospace part', 'Quickstep', 'ACS Australia', 'JSF'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'AE_PRODUCT', name: 'Aerospace Composite Components', level: 'finished_product', description: 'Australian companies produce composite components for F-35 JSF, 787 Dreamliner, military UAVs. Quickstep Holdings is a key supplier to Lockheed Martin and Northrop Grumman.', builtInAustralia: 'Y', dependencies: ['AE_PART'], enables: [], companies: [], articlesLinks: [], icon: '🔩', searchTerms: ['F-35', 'JSF', 'Quickstep', 'Lockheed Martin', 'Northrop Grumman', 'aerospace composites'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'AE_MAIN', name: 'Aerospace Composites Supply Chain', description: 'Carbon fibre tow to prepreg to cured parts to finished aerospace composite components', flow: ['AE_CARBON', 'AE_PREPREG', 'AE_PART', 'AE_PRODUCT'] }
  ]
};
