import type { ProductTaxonomy } from './taxonomy-types';

// Ghost Bat Drone (Boeing Australia)
export const GHOST_BAT_TAXONOMY: ProductTaxonomy = {
  productId: 'P0013',
  productName: 'Ghost Bat Drone',
  items: [
    // Raw Materials
    {
      id: 'GB_CARBON',
      name: 'Carbon Fiber Composites',
      level: 'raw_material',
      description: 'Advanced carbon fiber composite materials for airframe construction',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some domestic composite production, advanced prepreg imported',
      globalContext: 'Japan and USA lead in aerospace-grade carbon fiber',
      dependencies: [],
      enables: ['GB_AIRFRAME'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['carbon fiber', 'composite', 'prepreg', 'aerospace materials'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'GB_ALUMINUM',
      name: 'Aerospace Aluminum Alloys',
      level: 'raw_material',
      description: 'High-strength aluminum alloys for aerospace applications',
      builtInAustralia: 'Y',
      australianCapacity: 'Major aluminium producer with aerospace alloy capability',
      globalContext: 'Alcoa and others supply aerospace-grade alloys',
      dependencies: [],
      enables: ['GB_AIRFRAME'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminum', 'aluminium', 'aerospace alloy', 'aircraft aluminum'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'GB_TITANIUM',
      name: 'Titanium',
      level: 'raw_material',
      description: 'Titanium metal for high-stress airframe components',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Australia mines titanium minerals but limited metal processing',
      globalContext: 'Russia, China dominate titanium metal production',
      dependencies: [],
      enables: ['GB_AIRFRAME'],
      companies: [],
      articlesLinks: [],
      icon: '🔩',
      searchTerms: ['titanium', 'titanium alloy', 'aerospace metal'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'GB_AIRFRAME',
      name: 'Airframe/Fuselage',
      level: 'component',
      description: 'Composite and metal airframe structure for the Ghost Bat UAV',
      builtInAustralia: 'Y',
      australianCapacity: 'Designed and manufactured by Boeing Australia at Fishermans Bend',
      globalContext: 'First Australian-built combat aircraft in 50+ years',
      dependencies: ['GB_CARBON', 'GB_ALUMINUM', 'GB_TITANIUM'],
      enables: ['GB_UAV'],
      companies: ['C0016'],
      articlesLinks: [],
      icon: '🛩️',
      searchTerms: ['airframe', 'fuselage', 'aircraft structure', 'UAV body'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'GB_ENGINE',
      name: 'Turbofan Engine',
      level: 'component',
      description: 'Jet turbofan engine for UAV propulsion',
      builtInAustralia: 'N',
      australianCapacity: 'No domestic jet engine manufacturing',
      globalContext: 'GE, Pratt & Whitney, Rolls-Royce dominate',
      dependencies: [],
      enables: ['GB_UAV'],
      companies: [],
      articlesLinks: [],
      icon: '⚙️',
      searchTerms: ['turbofan', 'jet engine', 'aircraft engine', 'propulsion'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'GB_AVIONICS',
      name: 'Avionics & AI Systems',
      level: 'component',
      description: 'Advanced avionics, sensor fusion and autonomous flight control systems',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Boeing Australia develops AI autonomy software, some hardware imported',
      globalContext: 'Advanced sensor fusion and autonomous flight systems',
      dependencies: [],
      enables: ['GB_UAV'],
      companies: ['C0016'],
      articlesLinks: [],
      icon: '📡',
      searchTerms: ['avionics', 'AI', 'autonomy', 'sensor fusion', 'flight control'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'GB_UAV',
      name: 'MQ-28A Ghost Bat UAV',
      level: 'finished_product',
      description: 'AI-powered loyal wingman uncrewed combat aerial vehicle',
      builtInAustralia: 'Y',
      australianCapacity: 'Designed, developed and manufactured at Boeing Fishermans Bend facility',
      globalContext: 'First AI-powered loyal wingman combat drone, exported to US for evaluation',
      dependencies: ['GB_AIRFRAME', 'GB_ENGINE', 'GB_AVIONICS'],
      enables: [],
      companies: ['C0016'],
      articlesLinks: ['L0015'],
      icon: '✈️',
      searchTerms: ['Ghost Bat', 'MQ-28A', 'loyal wingman', 'UAV', 'drone', 'combat drone'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'GHOST_BAT_AIRFRAME',
      name: 'Airframe Assembly',
      description: 'Carbon fiber and metals to assembled airframe',
      flow: ['GB_CARBON', 'GB_AIRFRAME', 'GB_UAV']
    },
    {
      id: 'GHOST_BAT_PROPULSION',
      name: 'Propulsion Integration',
      description: 'Engine integration into finished UAV',
      flow: ['GB_ENGINE', 'GB_UAV']
    }
  ]
};

// Nulka Missile Decoy (BAE Systems Australia)
export const NULKA_TAXONOMY: ProductTaxonomy = {
  productId: 'P0014',
  productName: 'Nulka Missile Decoy',
  items: [
    // Raw Materials
    {
      id: 'NK_ALUMINUM',
      name: 'Aluminum Alloy',
      level: 'raw_material',
      description: 'Aluminum alloy for canister and structural components',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic aluminium alloy production',
      globalContext: 'Standard aerospace/defense material',
      dependencies: [],
      enables: ['NK_BODY'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminum', 'aluminium', 'alloy', 'defense material'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'NK_PROPELLANT',
      name: 'Solid Rocket Propellant',
      level: 'raw_material',
      description: 'Solid propellant for hovering rocket motor',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic propellant production capability',
      globalContext: 'Specialized defense chemical manufacturing',
      dependencies: [],
      enables: ['NK_MOTOR'],
      companies: [],
      articlesLinks: [],
      icon: '⛽',
      searchTerms: ['propellant', 'rocket fuel', 'solid propellant', 'defense chemical'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'NK_ELECTRONICS_RAW',
      name: 'Electronic Components',
      level: 'raw_material',
      description: 'Semiconductor and electronic components for RF emitter systems',
      builtInAustralia: 'N',
      australianCapacity: 'Semiconductor components imported',
      globalContext: 'Global electronics supply chain',
      dependencies: [],
      enables: ['NK_EMITTER'],
      companies: [],
      articlesLinks: [],
      icon: '💻',
      searchTerms: ['electronics', 'semiconductors', 'electronic components', 'RF components'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'NK_BODY',
      name: 'Canister/Body',
      level: 'component',
      description: 'Launch canister and structural body of the decoy',
      builtInAustralia: 'Y',
      australianCapacity: 'Manufactured at BAE Systems Edinburgh Parks',
      globalContext: 'Specialized defense manufacturing',
      dependencies: ['NK_ALUMINUM'],
      enables: ['NK_DECOY'],
      companies: ['C0017'],
      articlesLinks: [],
      icon: '🛢️',
      searchTerms: ['canister', 'body', 'launch canister', 'decoy body'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'NK_MOTOR',
      name: 'Rocket Motor',
      level: 'component',
      description: 'Hovering rocket motor for sustained flight',
      builtInAustralia: 'Y',
      australianCapacity: 'Hovering rocket motor designed and built in Australia',
      globalContext: 'Unique hovering capability for active decoy',
      dependencies: ['NK_PROPELLANT'],
      enables: ['NK_DECOY'],
      companies: ['C0017'],
      articlesLinks: [],
      icon: '🔥',
      searchTerms: ['rocket motor', 'hovering motor', 'propulsion', 'decoy motor'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'NK_EMITTER',
      name: 'RF Emitter/Seduction System',
      level: 'component',
      description: 'Radar frequency emitter for missile seduction and electronic warfare',
      builtInAustralia: 'Y',
      australianCapacity: 'Radar emitter designed and integrated by BAE Systems Australia',
      globalContext: 'World-leading active decoy technology',
      dependencies: ['NK_ELECTRONICS_RAW'],
      enables: ['NK_DECOY'],
      companies: ['C0017'],
      articlesLinks: [],
      icon: '📡',
      searchTerms: ['RF emitter', 'radar', 'electronic warfare', 'seduction system'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'NK_DECOY',
      name: 'Nulka Active Missile Decoy',
      level: 'finished_product',
      description: 'Hovering active missile decoy for naval ship defense',
      builtInAustralia: 'Y',
      australianCapacity: 'Designed and manufactured by BAE Systems at Edinburgh Parks, SA',
      globalContext: 'Used by US, Australian, and Canadian navies - world\'s only hovering active decoy',
      dependencies: ['NK_BODY', 'NK_MOTOR', 'NK_EMITTER'],
      enables: [],
      companies: ['C0017'],
      articlesLinks: [],
      icon: '🎯',
      searchTerms: ['Nulka', 'missile decoy', 'active decoy', 'naval defense', 'electronic warfare'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'NULKA_BODY',
      name: 'Body Assembly',
      description: 'Aluminum alloy to canister body assembly',
      flow: ['NK_ALUMINUM', 'NK_BODY', 'NK_DECOY']
    },
    {
      id: 'NULKA_PROPULSION',
      name: 'Propulsion System',
      description: 'Propellant to hovering rocket motor',
      flow: ['NK_PROPELLANT', 'NK_MOTOR', 'NK_DECOY']
    },
    {
      id: 'NULKA_ELECTRONICS',
      name: 'Electronic Warfare System',
      description: 'Electronic components to RF emitter system',
      flow: ['NK_ELECTRONICS_RAW', 'NK_EMITTER', 'NK_DECOY']
    }
  ]
};

// Bushmaster PMV (Thales Australia)
export const BUSHMASTER_TAXONOMY: ProductTaxonomy = {
  productId: 'P0015',
  productName: 'Bushmaster PMV',
  items: [
    // Raw Materials
    {
      id: 'BM_STEEL_ARMOUR',
      name: 'Armour Steel Plate',
      level: 'raw_material',
      description: 'Ballistic-grade armour steel plate for vehicle protection',
      builtInAustralia: 'Y',
      australianCapacity: 'Bisalloy Steel produces armour-grade plate in Unanderra, NSW',
      globalContext: 'Specialized ballistic steel for military vehicles',
      dependencies: [],
      enables: ['BM_HULL'],
      companies: [],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['armour steel', 'ballistic steel', 'steel plate', 'Bisalloy'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BM_ALUMINUM_DEF',
      name: 'Aluminum Alloy',
      level: 'raw_material',
      description: 'Aluminum alloy for structural vehicle components',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic aluminium production for structural components',
      globalContext: 'Standard vehicle construction material',
      dependencies: [],
      enables: ['BM_HULL'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminum', 'aluminium', 'vehicle alloy', 'structural alloy'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BM_GLASS_BALLISTIC',
      name: 'Ballistic Glass',
      level: 'raw_material',
      description: 'Multi-layer ballistic glass for vehicle windows',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Limited domestic ballistic glass capability',
      globalContext: 'Specialized multi-layer glass for blast protection',
      dependencies: [],
      enables: ['BM_PROTECTION'],
      companies: [],
      articlesLinks: [],
      icon: '🪟',
      searchTerms: ['ballistic glass', 'armoured glass', 'blast glass', 'vehicle glass'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'BM_HULL',
      name: 'V-shaped Hull/Chassis',
      level: 'component',
      description: 'V-shaped monocoque hull providing mine blast protection',
      builtInAustralia: 'Y',
      australianCapacity: 'Welded and assembled at Thales Bendigo facility',
      globalContext: 'V-hull design provides superior mine blast protection',
      dependencies: ['BM_STEEL_ARMOUR', 'BM_ALUMINUM_DEF'],
      enables: ['BM_PMV'],
      companies: ['C0018'],
      articlesLinks: [],
      icon: '🚙',
      searchTerms: ['hull', 'V-hull', 'chassis', 'monocoque', 'blast protection'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BM_ENGINE_DEF',
      name: 'Diesel Engine (Caterpillar)',
      level: 'component',
      description: 'Caterpillar 3126E turbocharged diesel engine',
      builtInAustralia: 'N',
      australianCapacity: 'Caterpillar engines imported from USA',
      globalContext: 'Caterpillar 3126E turbocharged diesel',
      dependencies: [],
      enables: ['BM_PMV'],
      companies: [],
      articlesLinks: [],
      icon: '⚙️',
      searchTerms: ['diesel engine', 'Caterpillar', '3126E', 'powertrain'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BM_PROTECTION',
      name: 'Protection Systems',
      level: 'component',
      description: 'Integrated armour and blast protection systems',
      builtInAustralia: 'Y',
      australianCapacity: 'Armour integration and blast protection systems assembled locally',
      globalContext: 'Mine-resistant design proven in combat',
      dependencies: ['BM_GLASS_BALLISTIC'],
      enables: ['BM_PMV'],
      companies: ['C0018'],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['protection', 'armour', 'blast protection', 'mine resistant'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BM_DRIVETRAIN',
      name: 'Drivetrain & Suspension',
      level: 'component',
      description: 'Drivetrain, axles, and suspension system',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some local assembly, key components imported',
      globalContext: 'Integrated with Caterpillar powertrain',
      dependencies: [],
      enables: ['BM_PMV'],
      companies: [],
      articlesLinks: [],
      icon: '🔧',
      searchTerms: ['drivetrain', 'suspension', 'axle', 'transmission'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'BM_PMV',
      name: 'Bushmaster Protected Mobility Vehicle',
      level: 'finished_product',
      description: 'Mine-resistant protected mobility vehicle for troop transport',
      builtInAustralia: 'Y',
      australianCapacity: 'Over 1,100 built at Thales Bendigo, exported to 7+ countries including Netherlands, UK, Japan',
      globalContext: 'One of Australia\'s most successful defense exports, combat-proven in Afghanistan and Iraq',
      dependencies: ['BM_HULL', 'BM_ENGINE_DEF', 'BM_PROTECTION', 'BM_DRIVETRAIN'],
      enables: [],
      companies: ['C0018'],
      articlesLinks: [],
      icon: '🚙',
      searchTerms: ['Bushmaster', 'PMV', 'protected vehicle', 'troop carrier', 'armoured vehicle'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'BUSH_HULL',
      name: 'Hull Fabrication',
      description: 'Armour steel to V-hull assembly',
      flow: ['BM_STEEL_ARMOUR', 'BM_HULL', 'BM_PMV']
    },
    {
      id: 'BUSH_POWER',
      name: 'Powertrain Integration',
      description: 'Engine and drivetrain integration',
      flow: ['BM_ENGINE_DEF', 'BM_DRIVETRAIN', 'BM_PMV']
    },
    {
      id: 'BUSH_PROTECTION',
      name: 'Protection System',
      description: 'Ballistic glass to protection system integration',
      flow: ['BM_GLASS_BALLISTIC', 'BM_PROTECTION', 'BM_PMV']
    }
  ]
};

// Boxer CRV (Rheinmetall Defence Australia)
export const BOXER_TAXONOMY: ProductTaxonomy = {
  productId: 'P0016',
  productName: 'Boxer CRV',
  items: [
    // Raw Materials
    {
      id: 'BX_STEEL_ARMOUR',
      name: 'High-Hardness Armour Steel',
      level: 'raw_material',
      description: 'NATO-standard high-hardness armour steel plate',
      builtInAustralia: 'Y',
      australianCapacity: 'Bisalloy Steel supplies armour plate domestically',
      globalContext: 'NATO-standard ballistic steel',
      dependencies: [],
      enables: ['BX_HULL'],
      companies: [],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['armour steel', 'high-hardness steel', 'Bisalloy', 'NATO steel'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BX_ALUMINUM_DEF',
      name: 'Aluminum Alloy',
      level: 'raw_material',
      description: 'Aluminum alloy for vehicle structural components',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic aluminium for vehicle structures',
      globalContext: 'Reduces vehicle weight for mobility',
      dependencies: [],
      enables: ['BX_HULL'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminum', 'aluminium', 'vehicle alloy', 'lightweight alloy'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'BX_HULL',
      name: 'Drive Module (Hull)',
      level: 'component',
      description: 'Modular armoured hull/drive module for the Boxer platform',
      builtInAustralia: 'Y',
      australianCapacity: 'Assembled at MILVEHCOE Redbank, Queensland',
      globalContext: 'Modular hull design allows mission module swaps',
      dependencies: ['BX_STEEL_ARMOUR', 'BX_ALUMINUM_DEF'],
      enables: ['BX_CRV'],
      companies: ['C0019'],
      articlesLinks: [],
      icon: '🚙',
      searchTerms: ['drive module', 'hull', 'armoured hull', 'modular hull'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BX_TURRET',
      name: 'Lance Turret',
      level: 'component',
      description: '30mm cannon turret weapon system',
      builtInAustralia: 'Y',
      australianCapacity: 'Turret integrated at Rheinmetall Australia facility',
      globalContext: '30mm cannon turret system',
      dependencies: [],
      enables: ['BX_CRV'],
      companies: ['C0019'],
      articlesLinks: [],
      icon: '🎯',
      searchTerms: ['turret', 'Lance turret', '30mm cannon', 'weapon system'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BX_ENGINE_DEF',
      name: 'MTU Diesel Engine',
      level: 'component',
      description: 'MTU 8V 199 TE21 diesel engine providing 720hp',
      builtInAustralia: 'N',
      australianCapacity: 'MTU engines imported from Germany',
      globalContext: 'MTU 8V 199 TE21 diesel engine, 720hp',
      dependencies: [],
      enables: ['BX_CRV'],
      companies: [],
      articlesLinks: [],
      icon: '⚙️',
      searchTerms: ['MTU', 'diesel engine', '720hp', 'powertrain'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BX_MISSION',
      name: 'Mission Systems & Electronics',
      level: 'component',
      description: 'Battle management, C4I, and situational awareness systems',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Australian integration of sensors and C4I systems',
      globalContext: 'Battle management and situational awareness systems',
      dependencies: [],
      enables: ['BX_CRV'],
      companies: ['C0019'],
      articlesLinks: [],
      icon: '📡',
      searchTerms: ['mission systems', 'C4I', 'battle management', 'electronics', 'sensors'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'BX_CRV',
      name: 'Boxer Combat Reconnaissance Vehicle',
      level: 'finished_product',
      description: '8x8 armoured combat reconnaissance vehicle',
      builtInAustralia: 'Y',
      australianCapacity: '211 vehicles to be built at MILVEHCOE Redbank, QLD. Australia\'s largest land vehicle program ($5.2B)',
      globalContext: '8x8 armoured vehicle used by Germany, Netherlands, Lithuania, UK, Australia',
      dependencies: ['BX_HULL', 'BX_TURRET', 'BX_ENGINE_DEF', 'BX_MISSION'],
      enables: [],
      companies: ['C0019'],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['Boxer', 'CRV', 'combat reconnaissance', '8x8', 'armoured vehicle', 'LAND 400'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'BOXER_HULL',
      name: 'Hull/Drive Module',
      description: 'Armour steel to drive module assembly',
      flow: ['BX_STEEL_ARMOUR', 'BX_HULL', 'BX_CRV']
    },
    {
      id: 'BOXER_TURRET',
      name: 'Weapons System',
      description: 'Lance turret integration',
      flow: ['BX_TURRET', 'BX_CRV']
    },
    {
      id: 'BOXER_POWER',
      name: 'Powertrain',
      description: 'MTU diesel engine integration',
      flow: ['BX_ENGINE_DEF', 'BX_CRV']
    }
  ]
};

// Patrol Boats (Austal)
export const PATROL_BOAT_TAXONOMY: ProductTaxonomy = {
  productId: 'P0017',
  productName: 'Patrol Boats',
  items: [
    // Raw Materials
    {
      id: 'PB_ALUMINUM',
      name: 'Marine-Grade Aluminium',
      level: 'raw_material',
      description: 'High-strength marine-grade aluminium alloy for hull construction',
      builtInAustralia: 'Y',
      australianCapacity: 'Major aluminium producer, smelting in VIC, QLD, NSW',
      globalContext: 'Australia is 6th largest global aluminium producer',
      dependencies: [],
      enables: ['PB_HULL'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminium', 'aluminum', 'marine grade', 'hull material'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'PB_STEEL',
      name: 'Marine Steel',
      level: 'raw_material',
      description: 'Marine-grade steel for structural components and fittings',
      builtInAustralia: 'Y',
      australianCapacity: 'BlueScope and InfraBuild produce marine-grade steel',
      globalContext: 'Standard structural material for naval vessels',
      dependencies: [],
      enables: ['PB_STRUCTURE'],
      companies: [],
      articlesLinks: [],
      icon: '🔩',
      searchTerms: ['marine steel', 'structural steel', 'naval steel'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'PB_HULL',
      name: 'Aluminium Hull',
      level: 'component',
      description: 'Fabricated aluminium hull for patrol vessel',
      builtInAustralia: 'Y',
      australianCapacity: 'Fabricated at Austal Henderson shipyard',
      globalContext: 'Austal is world leader in aluminium vessel construction',
      dependencies: ['PB_ALUMINUM'],
      enables: ['PB_PATROL'],
      companies: ['C0020'],
      articlesLinks: [],
      icon: '🚢',
      searchTerms: ['hull', 'aluminium hull', 'patrol hull', 'vessel hull'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'PB_STRUCTURE',
      name: 'Superstructure',
      level: 'component',
      description: 'Steel and aluminium superstructure assembly',
      builtInAustralia: 'Y',
      australianCapacity: 'Built and outfitted at Austal Henderson',
      globalContext: 'Aluminium and steel superstructure construction',
      dependencies: ['PB_STEEL'],
      enables: ['PB_PATROL'],
      companies: ['C0020'],
      articlesLinks: [],
      icon: '🏗️',
      searchTerms: ['superstructure', 'deckhouse', 'vessel structure'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'PB_PROPULSION',
      name: 'Propulsion System',
      level: 'component',
      description: 'Diesel propulsion system for patrol vessel',
      builtInAustralia: 'MIXED',
      australianCapacity: 'System integration local, diesel engines imported (MTU/Caterpillar)',
      globalContext: 'Standard naval diesel propulsion',
      dependencies: [],
      enables: ['PB_PATROL'],
      companies: [],
      articlesLinks: [],
      icon: '⚙️',
      searchTerms: ['propulsion', 'diesel engine', 'marine propulsion', 'MTU'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'PB_COMBAT',
      name: 'Combat/Communications Systems',
      level: 'component',
      description: 'Navigation, radar, and communications suite for patrol operations',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Australian integration, some equipment from US/European suppliers',
      globalContext: 'Navigation, radar, and communications suite',
      dependencies: [],
      enables: ['PB_PATROL'],
      companies: [],
      articlesLinks: [],
      icon: '📡',
      searchTerms: ['combat systems', 'communications', 'radar', 'navigation'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'PB_PATROL',
      name: 'Guardian-class Patrol Boat',
      level: 'finished_product',
      description: 'Steel-hulled patrol boat for Pacific maritime security',
      builtInAustralia: 'Y',
      australianCapacity: '22 vessels built at Austal Henderson for Pacific Island nations under SEA3036',
      globalContext: 'Gifted to 12 Pacific nations under Pacific Maritime Security Program',
      dependencies: ['PB_HULL', 'PB_STRUCTURE', 'PB_PROPULSION', 'PB_COMBAT'],
      enables: [],
      companies: ['C0020'],
      articlesLinks: [],
      icon: '🚤',
      searchTerms: ['Guardian-class', 'patrol boat', 'Pacific patrol', 'SEA3036', 'naval vessel'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'PB_HULL_CHAIN',
      name: 'Hull Construction',
      description: 'Marine aluminium to fabricated hull',
      flow: ['PB_ALUMINUM', 'PB_HULL', 'PB_PATROL']
    },
    {
      id: 'PB_SUPER_CHAIN',
      name: 'Superstructure',
      description: 'Marine steel to superstructure assembly',
      flow: ['PB_STEEL', 'PB_STRUCTURE', 'PB_PATROL']
    },
    {
      id: 'PB_PROP_CHAIN',
      name: 'Propulsion',
      description: 'Propulsion system integration',
      flow: ['PB_PROPULSION', 'PB_PATROL']
    }
  ]
};

// Autonomous Submarines (Anduril Australia)
export const AUTONOMOUS_SUB_TAXONOMY: ProductTaxonomy = {
  productId: 'P0055',
  productName: 'Autonomous Subs',
  items: [
    // Raw Materials
    {
      id: 'AS_COMPOSITE',
      name: 'Advanced Composites',
      level: 'raw_material',
      description: 'Advanced composite materials for underwater pressure vessel construction',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some domestic composite production, advanced materials imported',
      globalContext: 'Critical for underwater pressure vessel construction',
      dependencies: [],
      enables: ['AS_HULL'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['composite', 'advanced composite', 'pressure vessel material', 'underwater materials'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'AS_TITANIUM',
      name: 'Titanium Alloy',
      level: 'raw_material',
      description: 'Titanium alloy for deep-water pressure components',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Australia mines titanium minerals, limited alloy processing',
      globalContext: 'Essential for deep-water pressure components',
      dependencies: [],
      enables: ['AS_HULL'],
      companies: [],
      articlesLinks: [],
      icon: '🔩',
      searchTerms: ['titanium', 'titanium alloy', 'deep-water metal', 'pressure hull material'],
      lastVerified: '24/01/2026'
    },
    // Components
    {
      id: 'AS_HULL',
      name: 'Pressure Hull/Body',
      level: 'component',
      description: 'Extra-large autonomous underwater vehicle pressure hull',
      builtInAustralia: 'Y',
      australianCapacity: 'Manufactured by Anduril Australia in partnership with local industry',
      globalContext: 'Extra-large autonomous underwater vehicle (XL-AUV) hull',
      dependencies: ['AS_COMPOSITE', 'AS_TITANIUM'],
      enables: ['AS_UUV'],
      companies: ['C0053'],
      articlesLinks: [],
      icon: '🛢️',
      searchTerms: ['pressure hull', 'submarine hull', 'UUV body', 'XL-AUV hull'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'AS_PROPULSION',
      name: 'Electric Propulsion System',
      level: 'component',
      description: 'Silent electric drive system for stealth underwater operations',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Integration in Australia, some electric drive components imported',
      globalContext: 'Silent electric drive for stealth operations',
      dependencies: [],
      enables: ['AS_UUV'],
      companies: [],
      articlesLinks: [],
      icon: '⚙️',
      searchTerms: ['electric propulsion', 'silent drive', 'underwater propulsion', 'stealth drive'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'AS_SONAR',
      name: 'Sensors & Sonar Array',
      level: 'component',
      description: 'Advanced sonar, mine detection, and surveillance sensor suite',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Australian sensor integration, some sonar hardware imported',
      globalContext: 'Advanced mine detection and surveillance sensors',
      dependencies: [],
      enables: ['AS_UUV'],
      companies: [],
      articlesLinks: [],
      icon: '📡',
      searchTerms: ['sonar', 'sensors', 'mine detection', 'surveillance', 'sonar array'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'AS_AI',
      name: 'Autonomy & AI Software',
      level: 'component',
      description: 'Lattice AI platform for autonomous underwater navigation and mission planning',
      builtInAustralia: 'Y',
      australianCapacity: 'Anduril Lattice AI platform developed with Australian engineering team',
      globalContext: 'World-leading autonomous underwater navigation and mission planning',
      dependencies: [],
      enables: ['AS_UUV'],
      companies: ['C0053'],
      articlesLinks: [],
      icon: '🧠',
      searchTerms: ['AI', 'autonomy', 'Lattice', 'autonomous navigation', 'mission planning'],
      lastVerified: '24/01/2026'
    },
    // Finished Product
    {
      id: 'AS_UUV',
      name: 'Ghost Shark XL-AUV',
      level: 'finished_product',
      description: 'Extra-large autonomous underwater vehicle for mine warfare and surveillance',
      builtInAustralia: 'Y',
      australianCapacity: 'Developed under Project SEA1905, manufactured in Adelaide with Anduril and Australian partners',
      globalContext: 'One of the world\'s most advanced autonomous underwater vehicles, AUKUS collaboration',
      dependencies: ['AS_HULL', 'AS_PROPULSION', 'AS_SONAR', 'AS_AI'],
      enables: [],
      companies: ['C0053'],
      articlesLinks: [],
      icon: '🦈',
      searchTerms: ['Ghost Shark', 'XL-AUV', 'autonomous submarine', 'UUV', 'SEA1905', 'AUKUS'],
      lastVerified: '24/01/2026'
    }
  ],
  supplyChains: [
    {
      id: 'AS_HULL_CHAIN',
      name: 'Hull Construction',
      description: 'Composites and titanium to pressure hull',
      flow: ['AS_COMPOSITE', 'AS_HULL', 'AS_UUV']
    },
    {
      id: 'AS_AUTONOMY_CHAIN',
      name: 'Autonomy System',
      description: 'AI software to autonomous vehicle',
      flow: ['AS_AI', 'AS_UUV']
    },
    {
      id: 'AS_SENSOR_CHAIN',
      name: 'Sensor Suite',
      description: 'Sonar and sensors integration',
      flow: ['AS_SONAR', 'AS_UUV']
    }
  ]
};
