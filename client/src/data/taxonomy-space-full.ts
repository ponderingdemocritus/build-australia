import type { ProductTaxonomy } from './taxonomy-types';

export const ROCKETS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0001',
  productName: 'Rockets',
  items: [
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
      image: '/rocks.png',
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
      image:'/rocks.png',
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

export const SATELLITE_TAXONOMY: ProductTaxonomy = {
  productId: 'P0033',
  productName: 'Satellites',
  items: [
    {
      id: 'SAT_ALUMINUM',
      name: 'Aerospace Aluminium Alloy',
      level: 'raw_material',
      description: 'Domestic aluminium for satellite bus structure',
      builtInAustralia: 'Y',
      australianCapacity: 'Major aluminium producer with aerospace-grade alloy capability',
      globalContext: 'Aluminium alloys are standard material for satellite structures',
      dependencies: [],
      enables: ['SAT_BUS'],
      companies: [],
      articlesLinks: [],
      icon: '🔘',
      searchTerms: ['aluminium', 'aluminum', 'alloy', 'aerospace metal', 'satellite structure'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SAT_SOLAR_CELLS',
      name: 'Solar Cells',
      level: 'raw_material',
      description: 'Space-grade triple-junction solar cells imported (Spectrolab/Azur Space)',
      builtInAustralia: 'N',
      australianCapacity: 'No domestic production of space-grade solar cells',
      globalContext: 'Dominated by Spectrolab (US) and Azur Space (EU)',
      dependencies: [],
      enables: ['SAT_POWER'],
      companies: [],
      articlesLinks: [],
      icon: '☀️',
      searchTerms: ['solar cell', 'photovoltaic', 'triple junction', 'space solar', 'spectrolab'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SAT_BUS',
      name: 'Satellite Bus/Structure',
      level: 'component',
      description: 'Space Machines designs and builds Optimus satellite bus in Botany, NSW',
      builtInAustralia: 'Y',
      australianCapacity: 'Space Machines Company manufactures satellite bus domestically',
      globalContext: 'Satellite bus is the core structural and functional platform',
      dependencies: ['SAT_ALUMINUM'],
      enables: ['SAT_VEHICLE'],
      companies: ['C0033'],
      articlesLinks: [],
      icon: '🛰️',
      searchTerms: ['satellite bus', 'spacecraft structure', 'satellite platform', 'optimus'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SAT_POWER',
      name: 'Power System (Solar Arrays)',
      level: 'component',
      description: 'Solar array integration local, cells imported',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Local integration and assembly of imported solar cells',
      globalContext: 'Solar arrays are critical for satellite power generation',
      dependencies: ['SAT_SOLAR_CELLS'],
      enables: ['SAT_VEHICLE'],
      companies: [],
      articlesLinks: [],
      icon: '⚡',
      searchTerms: ['solar array', 'power system', 'satellite power', 'solar panel'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SAT_COMMS',
      name: 'Communications & Avionics',
      level: 'component',
      description: 'Some Australian-designed avionics, key components imported',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Partial domestic avionics design capability',
      globalContext: 'Satellite communications and avionics are highly specialized',
      dependencies: [],
      enables: ['SAT_VEHICLE'],
      companies: [],
      articlesLinks: [],
      icon: '📡',
      searchTerms: ['communications', 'avionics', 'satellite comms', 'telemetry', 'radio'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SAT_PROPULSION',
      name: 'Propulsion Module',
      level: 'component',
      description: 'Space Machines develops green propulsion for orbital transfer',
      builtInAustralia: 'Y',
      australianCapacity: 'Space Machines Company develops green propulsion systems',
      globalContext: 'Green propulsion is an emerging trend in satellite maneuvering',
      dependencies: [],
      enables: ['SAT_VEHICLE'],
      companies: ['C0033'],
      articlesLinks: [],
      icon: '🔥',
      searchTerms: ['propulsion', 'green propellant', 'orbital transfer', 'thruster'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SAT_VEHICLE',
      name: 'Optimus Orbital Transfer Vehicle',
      level: 'finished_product',
      description: 'Space Machines builds Optimus in Sydney for in-orbit servicing and satellite deployment',
      builtInAustralia: 'Y',
      australianCapacity: 'Space Machines Company manufactures Optimus OTV in Botany, NSW',
      globalContext: 'Growing Australian space manufacturing sector with multiple startups',
      dependencies: ['SAT_BUS', 'SAT_POWER', 'SAT_COMMS', 'SAT_PROPULSION'],
      enables: [],
      companies: ['C0033'],
      articlesLinks: [],
      icon: '🛰️',
      searchTerms: ['optimus', 'orbital transfer vehicle', 'satellite deployment', 'in-orbit servicing', 'space machines'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'SAT_MAIN',
      name: 'Satellite Bus Assembly',
      description: 'Main structural path from aluminium to orbital transfer vehicle',
      flow: ['SAT_ALUMINUM', 'SAT_BUS', 'SAT_VEHICLE']
    },
    {
      id: 'SAT_POWER_CHAIN',
      name: 'Power System Supply Chain',
      description: 'Solar cell integration for satellite power',
      flow: ['SAT_SOLAR_CELLS', 'SAT_POWER', 'SAT_VEHICLE']
    }
  ]
};

export const SCRAMJET_TAXONOMY: ProductTaxonomy = {
  productId: 'P0034',
  productName: 'Scramjets',
  items: [
    {
      id: 'SJ_CERAMIC',
      name: 'Ceramic Matrix Composites',
      level: 'raw_material',
      description: 'Some domestic R&D, advanced heat-resistant materials often imported',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Limited domestic production, active research programs',
      globalContext: 'Critical material for hypersonic thermal protection systems',
      dependencies: [],
      enables: ['SJ_COMBUSTOR'],
      companies: [],
      articlesLinks: [],
      icon: '🧱',
      searchTerms: ['ceramic', 'composite', 'heat resistant', 'thermal protection', 'CMC'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SJ_TITANIUM',
      name: 'Titanium Alloy',
      level: 'raw_material',
      description: 'Australia mines titanium minerals, aerospace alloy processing limited',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Major titanium mineral producer, limited aerospace alloy processing',
      globalContext: 'Australia holds significant titanium mineral reserves',
      dependencies: [],
      enables: ['SJ_AIRFRAME'],
      companies: [],
      articlesLinks: [],
      icon: '🔩',
      searchTerms: ['titanium', 'alloy', 'aerospace metal', 'Ti-6Al-4V'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SJ_COMBUSTOR',
      name: 'Scramjet Combustion Chamber',
      level: 'component',
      description: 'Hypersonix designs and manufactures SPARTAN scramjet engine in Queensland',
      builtInAustralia: 'Y',
      australianCapacity: 'Hypersonix Launch Systems develops SPARTAN scramjet engine',
      globalContext: 'Operates at Mach 5+, air-breathing propulsion',
      dependencies: ['SJ_CERAMIC'],
      enables: ['SJ_VEHICLE'],
      companies: ['C0003'],
      articlesLinks: [],
      icon: '🔥',
      searchTerms: ['combustion chamber', 'scramjet engine', 'SPARTAN', 'hypersonic propulsion', 'Mach 5'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SJ_AIRFRAME',
      name: 'Hypersonic Airframe',
      level: 'component',
      description: '3D-printed hydrogen-cooled airframe designed by Hypersonix',
      builtInAustralia: 'Y',
      australianCapacity: 'Hypersonix designs and 3D-prints hypersonic airframes',
      globalContext: 'Advanced manufacturing techniques for extreme conditions',
      dependencies: ['SJ_TITANIUM'],
      enables: ['SJ_VEHICLE'],
      companies: ['C0003'],
      articlesLinks: [],
      icon: '🛩️',
      searchTerms: ['airframe', 'hypersonic', '3D printed', 'hydrogen cooled', 'aeroshell'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SJ_GUIDANCE',
      name: 'Guidance & Control Systems',
      level: 'component',
      description: 'Australian-designed flight control for hypersonic regime',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic design and integration of hypersonic flight control systems',
      globalContext: 'Hypersonic guidance is a cutting-edge capability held by few nations',
      dependencies: [],
      enables: ['SJ_VEHICLE'],
      companies: ['C0003'],
      articlesLinks: [],
      icon: '📡',
      searchTerms: ['guidance', 'flight control', 'navigation', 'hypersonic control', 'avionics'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'SJ_VEHICLE',
      name: 'DART Scramjet Vehicle',
      level: 'finished_product',
      description: 'Hypersonix DART AE hypersonic test vehicle under development for US Defense Innovation Unit (DIU)',
      builtInAustralia: 'Y',
      australianCapacity: 'Hypersonix Launch Systems developing DART AE in Queensland',
      globalContext: 'Australia is one of few nations with active scramjet development programs',
      dependencies: ['SJ_COMBUSTOR', 'SJ_AIRFRAME', 'SJ_GUIDANCE'],
      enables: [],
      companies: ['C0003'],
      articlesLinks: ['L0006'],
      icon: '☄️',
      searchTerms: ['DART', 'scramjet', 'hypersonic vehicle', 'Hypersonix', 'DIU', 'Mach 5'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'SJ_MAIN',
      name: 'Scramjet Propulsion Assembly',
      description: 'Main propulsion path from ceramics to scramjet vehicle',
      flow: ['SJ_CERAMIC', 'SJ_COMBUSTOR', 'SJ_VEHICLE']
    },
    {
      id: 'SJ_AIRFRAME_CHAIN',
      name: 'Hypersonic Airframe Supply Chain',
      description: 'Structural path from titanium to hypersonic airframe',
      flow: ['SJ_TITANIUM', 'SJ_AIRFRAME', 'SJ_VEHICLE']
    }
  ]
};

export const ROCKET_FUEL_TAXONOMY: ProductTaxonomy = {
  productId: 'P0056',
  productName: 'Rocket Fuel',
  items: [
    {
      id: 'RF_CHEMICALS',
      name: 'Precursor Chemicals',
      level: 'raw_material',
      description: 'Domestic industrial chemical supply for propellant production',
      builtInAustralia: 'Y',
      australianCapacity: 'Established domestic chemical industry for propellant precursors',
      globalContext: 'Industrial chemicals widely available globally',
      dependencies: [],
      enables: ['RF_OXIDIZER', 'RF_FUEL_BLEND'],
      companies: [],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['chemicals', 'precursor', 'propellant chemicals', 'industrial chemicals'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'RF_NITROUS',
      name: 'Nitrous Oxide',
      level: 'raw_material',
      description: 'Industrial gas available from domestic suppliers',
      builtInAustralia: 'Y',
      australianCapacity: 'Domestic industrial gas production and supply',
      globalContext: 'Standard industrial gas used in hybrid rocket engines',
      dependencies: [],
      enables: ['RF_OXIDIZER'],
      companies: [],
      articlesLinks: [],
      icon: '💨',
      searchTerms: ['nitrous oxide', 'N2O', 'oxidizer gas', 'industrial gas'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'RF_OXIDIZER',
      name: 'Liquid Oxidizer',
      level: 'component',
      description: 'Black Sky produces high-test peroxide and other oxidizers at Logan, QLD facility',
      builtInAustralia: 'Y',
      australianCapacity: 'Black Sky Industries produces oxidizers at Logan, Queensland',
      globalContext: 'High-test peroxide is a key oxidizer for hybrid and liquid rockets',
      dependencies: ['RF_CHEMICALS', 'RF_NITROUS'],
      enables: ['RF_PROPELLANT'],
      companies: ['C0002'],
      articlesLinks: [],
      icon: '💧',
      searchTerms: ['oxidizer', 'high-test peroxide', 'HTP', 'liquid oxidizer', 'rocket oxidizer'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'RF_FUEL_BLEND',
      name: 'Solid/Hybrid Fuel Formulation',
      level: 'component',
      description: 'Proprietary fuel blends developed and produced by Black Sky Industries',
      builtInAustralia: 'Y',
      australianCapacity: 'Black Sky Industries develops proprietary fuel formulations',
      globalContext: 'Custom fuel blends optimized for specific rocket engine designs',
      dependencies: ['RF_CHEMICALS'],
      enables: ['RF_PROPELLANT'],
      companies: ['C0002'],
      articlesLinks: [],
      icon: '⚙️',
      searchTerms: ['fuel blend', 'solid fuel', 'hybrid fuel', 'propellant formulation', 'fuel grain'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'RF_PROPELLANT',
      name: 'Rocket Propellant System',
      level: 'finished_product',
      description: 'Black Sky Industries produces rocket fuel at new Logan, Queensland facility - only Australian rocket fuel manufacturer',
      builtInAustralia: 'Y',
      australianCapacity: 'Black Sky Industries is Australia\'s only rocket fuel manufacturer',
      globalContext: 'Sovereign rocket fuel capability critical for independent space access',
      dependencies: ['RF_OXIDIZER', 'RF_FUEL_BLEND'],
      enables: [],
      companies: ['C0002'],
      articlesLinks: ['L0005'],
      icon: '⛽',
      searchTerms: ['rocket fuel', 'propellant', 'Black Sky', 'sovereign capability', 'rocket propellant'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'RF_MAIN',
      name: 'Oxidizer Production Chain',
      description: 'Chemical precursors to liquid oxidizer production',
      flow: ['RF_CHEMICALS', 'RF_OXIDIZER', 'RF_PROPELLANT']
    },
    {
      id: 'RF_FUEL',
      name: 'Fuel Formulation Chain',
      description: 'Chemical precursors to solid/hybrid fuel blends',
      flow: ['RF_CHEMICALS', 'RF_FUEL_BLEND', 'RF_PROPELLANT']
    }
  ]
};
