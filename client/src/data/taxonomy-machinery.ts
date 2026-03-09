import type { ProductTaxonomy } from './taxonomy-types';

export const AG_ROBOT_TAXONOMY: ProductTaxonomy = {
  productId: 'P0023',
  productName: 'Agricultural Robots',
  items: [
    // Raw Materials
    { id: 'AR_STEEL', name: 'Steel Chassis', level: 'raw_material', description: 'Domestic steel for robot platform frame', builtInAustralia: 'Y', dependencies: [], enables: ['AR_CHASSIS'], companies: [], articlesLinks: [], icon: '🏗️', searchTerms: ['steel', 'chassis steel', 'robot frame', 'platform steel'], lastVerified: '25/11/2025' },
    { id: 'AR_ELECTRONICS', name: 'Sensors & Computing Hardware', level: 'raw_material', description: 'GPS RTK modules, cameras, processors imported', builtInAustralia: 'N', dependencies: [], enables: ['AR_AUTONOMY'], companies: [], articlesLinks: [], icon: '💻', searchTerms: ['GPS RTK', 'sensors', 'cameras', 'processors', 'computing hardware'], lastVerified: '25/11/2025' },
    // Components
    { id: 'AR_CHASSIS', name: 'Robot Platform/Chassis', level: 'component', description: 'SwarmFarm builds platforms at Emerald, QLD workshop', builtInAustralia: 'Y', dependencies: ['AR_STEEL'], enables: ['AR_ROBOT'], companies: ['C0026'], articlesLinks: [], icon: '🚜', searchTerms: ['robot platform', 'chassis', 'SwarmFarm', 'Emerald'], lastVerified: '25/11/2025' },
    { id: 'AR_AUTONOMY', name: 'Autonomy & Navigation System', level: 'component', description: 'SwarmFarm develops proprietary SwarmConnect autonomy software in Australia', builtInAustralia: 'Y', dependencies: ['AR_ELECTRONICS'], enables: ['AR_ROBOT'], companies: ['C0026'], articlesLinks: [], icon: '🧠', searchTerms: ['autonomy', 'SwarmConnect', 'navigation', 'autonomous software', 'AI'], lastVerified: '25/11/2025' },
    { id: 'AR_IMPLEMENTS', name: 'Agricultural Implements', level: 'component', description: 'Spraying, weeding, sensing implements designed for robot mounting', builtInAustralia: 'Y', dependencies: [], enables: ['AR_ROBOT'], companies: ['C0026'], articlesLinks: [], icon: '🌾', searchTerms: ['spraying', 'weeding', 'farm implements', 'robot implements'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'AR_ROBOT', name: 'SwarmBot Agricultural Robot', level: 'finished_product', description: 'SwarmFarm builds autonomous farming robots at Emerald, QLD. Used by broadacre farmers for precision spraying, reducing chemical use by up to 80%.', builtInAustralia: 'Y', dependencies: ['AR_CHASSIS', 'AR_AUTONOMY', 'AR_IMPLEMENTS'], enables: [], companies: ['C0026'], articlesLinks: [], icon: '🚜', searchTerms: ['SwarmBot', 'SwarmFarm', 'agricultural robot', 'farm robot', 'precision spraying'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'AR_MAIN', name: 'Robot Platform Supply Chain', description: 'Steel chassis to robot platform to finished agricultural robot', flow: ['AR_STEEL', 'AR_CHASSIS', 'AR_ROBOT'] },
    { id: 'AR_AI', name: 'Autonomy Supply Chain', description: 'Sensors and computing hardware to autonomy system to finished agricultural robot', flow: ['AR_ELECTRONICS', 'AR_AUTONOMY', 'AR_ROBOT'] }
  ]
};

export const MINING_TRUCK_TAXONOMY: ProductTaxonomy = {
  productId: 'P0024',
  productName: 'Mining Trucks',
  items: [
    // Raw Materials
    { id: 'MK_STEEL', name: 'High-Strength Steel', level: 'raw_material', description: 'Domestic steel plate for truck chassis and tray', builtInAustralia: 'Y', dependencies: [], enables: ['MK_CHASSIS'], companies: [], articlesLinks: [], icon: '🏗️', searchTerms: ['steel plate', 'high-strength steel', 'truck steel', 'mining steel'], lastVerified: '25/11/2025' },
    { id: 'MK_HYDRAULICS_RAW', name: 'Hydraulic Components', level: 'raw_material', description: 'Some hydraulic cylinders domestic, pumps/valves often imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['MK_HYDRAULICS'], companies: [], articlesLinks: [], icon: '🔧', searchTerms: ['hydraulic cylinders', 'pumps', 'valves', 'hydraulic components'], lastVerified: '25/11/2025' },
    // Components
    { id: 'MK_CHASSIS', name: 'Truck Chassis & Tray', level: 'component', description: 'Haulmax fabricates heavy-duty chassis at Wynyard, Tasmania factory', builtInAustralia: 'Y', dependencies: ['MK_STEEL'], enables: ['MK_TRUCK'], companies: ['C0027'], articlesLinks: [], icon: '🚛', searchTerms: ['truck chassis', 'dump tray', 'Haulmax', 'Wynyard', 'Tasmania'], lastVerified: '25/11/2025' },
    { id: 'MK_HYDRAULICS', name: 'Hydraulic Tipping System', level: 'component', description: 'Integrated hydraulic systems for dump tray operation', builtInAustralia: 'Y', dependencies: ['MK_HYDRAULICS_RAW'], enables: ['MK_TRUCK'], companies: ['C0027'], articlesLinks: [], icon: '🔧', searchTerms: ['hydraulic tipping', 'dump system', 'tipping hydraulics', 'tray hydraulics'], lastVerified: '25/11/2025' },
    { id: 'MK_ENGINE', name: 'Diesel Engine', level: 'component', description: 'Caterpillar or Cummins diesel engines imported from USA', builtInAustralia: 'N', dependencies: [], enables: ['MK_TRUCK'], companies: [], articlesLinks: [], icon: '⚙️', searchTerms: ['diesel engine', 'Caterpillar', 'Cummins', 'truck engine'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'MK_TRUCK', name: 'Haulmax Mining Truck', level: 'finished_product', description: 'Haulmax designs and builds off-highway mining trucks (3900 series) in Wynyard, Tasmania. Niche Australian manufacturer competing with global giants.', builtInAustralia: 'Y', dependencies: ['MK_CHASSIS', 'MK_HYDRAULICS', 'MK_ENGINE'], enables: [], companies: ['C0027'], articlesLinks: [], icon: '🚛', searchTerms: ['Haulmax', 'mining truck', '3900 series', 'off-highway truck', 'Wynyard'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'MK_MAIN', name: 'Mining Truck Supply Chain', description: 'High-strength steel to chassis and tray to finished mining truck', flow: ['MK_STEEL', 'MK_CHASSIS', 'MK_TRUCK'] }
  ]
};

export const TRAILER_TAXONOMY: ProductTaxonomy = {
  productId: 'P0025',
  productName: 'Heavy Haulage Trailers',
  items: [
    // Raw Materials
    { id: 'HT_STEEL', name: 'High-Tensile Steel', level: 'raw_material', description: 'Domestic steel plate and section for trailer frames', builtInAustralia: 'Y', dependencies: [], enables: ['HT_FRAME'], companies: [], articlesLinks: [], icon: '🏗️', searchTerms: ['high-tensile steel', 'steel plate', 'steel section', 'trailer steel'], lastVerified: '25/11/2025' },
    { id: 'HT_AXLE_RAW', name: 'Axle & Suspension Components', level: 'raw_material', description: 'Some local axle assembly, specialty suspension imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['HT_RUNNING'], companies: [], articlesLinks: [], icon: '🔧', searchTerms: ['axle', 'suspension', 'trailer axle', 'suspension components'], lastVerified: '25/11/2025' },
    // Components
    { id: 'HT_FRAME', name: 'Trailer Frame/Deck', level: 'component', description: 'Drake fabricates and welds heavy trailer frames at Wacol, QLD', builtInAustralia: 'Y', dependencies: ['HT_STEEL'], enables: ['HT_TRAILER'], companies: ['C0028'], articlesLinks: [], icon: '🏗️', searchTerms: ['trailer frame', 'trailer deck', 'Drake', 'Wacol', 'welding'], lastVerified: '25/11/2025' },
    { id: 'HT_RUNNING', name: 'Running Gear (Axles/Suspension)', level: 'component', description: 'Axle assembly and suspension fitting at Wacol, some components imported', builtInAustralia: 'MIXED', dependencies: ['HT_AXLE_RAW'], enables: ['HT_TRAILER'], companies: ['C0028'], articlesLinks: [], icon: '🔧', searchTerms: ['running gear', 'axle assembly', 'suspension fitting', 'trailer axles'], lastVerified: '25/11/2025' },
    { id: 'HT_HYDRAULICS', name: 'Hydraulic Steering & Systems', level: 'component', description: 'Drake designs and integrates hydraulic systems for multi-axle low loaders', builtInAustralia: 'Y', dependencies: [], enables: ['HT_TRAILER'], companies: ['C0028'], articlesLinks: [], icon: '🔧', searchTerms: ['hydraulic steering', 'low loader hydraulics', 'multi-axle steering', 'Drake hydraulics'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'HT_TRAILER', name: 'Heavy Haulage Trailer', level: 'finished_product', description: 'Drake Group builds heavy-duty low loaders, platform trailers and mining trailers at Wacol, QLD. Capacity up to 200+ tonnes for mining and infrastructure projects.', builtInAustralia: 'Y', dependencies: ['HT_FRAME', 'HT_RUNNING', 'HT_HYDRAULICS'], enables: [], companies: ['C0028'], articlesLinks: [], icon: '🚒', searchTerms: ['Drake Group', 'low loader', 'heavy haulage', 'mining trailer', 'platform trailer'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'HT_MAIN', name: 'Trailer Supply Chain', description: 'High-tensile steel to trailer frame to finished heavy haulage trailer', flow: ['HT_STEEL', 'HT_FRAME', 'HT_TRAILER'] }
  ]
};

export const BOMB_ROBOT_TAXONOMY: ProductTaxonomy = {
  productId: 'P0026',
  productName: 'Bomb Disposal Robots',
  items: [
    // Raw Materials
    { id: 'BR_ALUMINUM', name: 'Aluminium Alloy', level: 'raw_material', description: 'Domestic aluminium for lightweight robot chassis', builtInAustralia: 'Y', dependencies: [], enables: ['BR_CHASSIS'], companies: [], articlesLinks: [], icon: '🔘', searchTerms: ['aluminium', 'aluminum', 'alloy', 'lightweight aluminium'], lastVerified: '25/11/2025' },
    { id: 'BR_ELECTRONICS', name: 'Electronics & Sensors', level: 'raw_material', description: 'Cameras, manipulator sensors, control electronics imported', builtInAustralia: 'N', dependencies: [], enables: ['BR_CONTROL'], companies: [], articlesLinks: [], icon: '💻', searchTerms: ['cameras', 'sensors', 'electronics', 'control electronics'], lastVerified: '25/11/2025' },
    // Components
    { id: 'BR_CHASSIS', name: 'Robot Chassis & Tracks', level: 'component', description: 'Tracked platform designed and assembled in Australia', builtInAustralia: 'Y', dependencies: ['BR_ALUMINUM'], enables: ['BR_ROBOT'], companies: [], articlesLinks: [], icon: '🤖', searchTerms: ['robot chassis', 'tracked platform', 'robot tracks', 'EOD platform'], lastVerified: '25/11/2025' },
    { id: 'BR_MANIPULATOR', name: 'Robotic Arm/Manipulator', level: 'component', description: 'Arm assembly local, precision components may be imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['BR_ROBOT'], companies: [], articlesLinks: [], icon: '🦾', searchTerms: ['robotic arm', 'manipulator', 'robot arm', 'EOD manipulator'], lastVerified: '25/11/2025' },
    { id: 'BR_CONTROL', name: 'Remote Control & Communications', level: 'component', description: 'Encrypted control systems and operator interfaces developed locally', builtInAustralia: 'Y', dependencies: ['BR_ELECTRONICS'], enables: ['BR_ROBOT'], companies: [], articlesLinks: [], icon: '📡', searchTerms: ['remote control', 'encrypted comms', 'operator interface', 'robot control'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'BR_ROBOT', name: 'Bomb Disposal Robot', level: 'finished_product', description: 'Australian companies (EPE, ECA Group Australia) provide bomb disposal and EOD robots to ADF and police forces. Integration and customization done locally.', builtInAustralia: 'Y', dependencies: ['BR_CHASSIS', 'BR_MANIPULATOR', 'BR_CONTROL'], enables: [], companies: [], articlesLinks: [], icon: '🤖', searchTerms: ['bomb disposal', 'EOD robot', 'EPE', 'ECA Group', 'explosive ordnance'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'BR_MAIN', name: 'Robot Chassis Supply Chain', description: 'Aluminium alloy to robot chassis and tracks to finished bomb disposal robot', flow: ['BR_ALUMINUM', 'BR_CHASSIS', 'BR_ROBOT'] },
    { id: 'BR_CONTROL_CHAIN', name: 'Control Systems Supply Chain', description: 'Electronics and sensors to remote control systems to finished bomb disposal robot', flow: ['BR_ELECTRONICS', 'BR_CONTROL', 'BR_ROBOT'] }
  ]
};

export const UNDERGROUND_LOADER_TAXONOMY: ProductTaxonomy = {
  productId: 'P0027',
  productName: 'Underground Loaders',
  items: [
    // Raw Materials
    { id: 'UL_STEEL', name: 'High-Strength Steel', level: 'raw_material', description: 'Domestic steel plate for heavy equipment frames', builtInAustralia: 'Y', dependencies: [], enables: ['UL_FRAME'], companies: [], articlesLinks: [], icon: '🏗️', searchTerms: ['high-strength steel', 'steel plate', 'equipment steel', 'heavy steel'], lastVerified: '25/11/2025' },
    { id: 'UL_HYDRAULICS_RAW', name: 'Hydraulic Components', level: 'raw_material', description: 'Some cylinders domestic, pumps/valves imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['UL_HYDRAULICS'], companies: [], articlesLinks: [], icon: '🔧', searchTerms: ['hydraulic cylinders', 'pumps', 'valves', 'hydraulic parts'], lastVerified: '25/11/2025' },
    // Components
    { id: 'UL_FRAME', name: 'Loader Frame & Bucket', level: 'component', description: 'Steel frames fabricated at Tasmanian workshops (Elphinstone)', builtInAustralia: 'Y', dependencies: ['UL_STEEL'], enables: ['UL_LOADER'], companies: [], articlesLinks: [], icon: '⛏️', searchTerms: ['loader frame', 'bucket', 'Elphinstone', 'Tasmania', 'fabrication'], lastVerified: '25/11/2025' },
    { id: 'UL_HYDRAULICS', name: 'Hydraulic System', level: 'component', description: 'Hydraulic boom and bucket systems assembled locally', builtInAustralia: 'Y', dependencies: ['UL_HYDRAULICS_RAW'], enables: ['UL_LOADER'], companies: [], articlesLinks: [], icon: '🔧', searchTerms: ['hydraulic boom', 'bucket hydraulics', 'loader hydraulics', 'hydraulic system'], lastVerified: '25/11/2025' },
    { id: 'UL_ENGINE_UL', name: 'Diesel Engine', level: 'component', description: 'Caterpillar or Cummins engines imported', builtInAustralia: 'N', dependencies: [], enables: ['UL_LOADER'], companies: [], articlesLinks: [], icon: '⚙️', searchTerms: ['diesel engine', 'Caterpillar', 'Cummins', 'underground engine'], lastVerified: '25/11/2025' },
    { id: 'UL_AUTOMATION', name: 'Automation & Tele-remote Systems', level: 'component', description: 'Australian mining tech companies develop autonomous and remote-control systems', builtInAustralia: 'Y', dependencies: [], enables: ['UL_LOADER'], companies: [], articlesLinks: [], icon: '🧠', searchTerms: ['automation', 'tele-remote', 'autonomous mining', 'remote control mining'], lastVerified: '25/11/2025' },
    // Finished Product
    { id: 'UL_LOADER', name: 'Underground Loader (LHD)', level: 'finished_product', description: 'Elphinstone (Tasmania) designs and builds underground loaders for hard-rock mining. Used in Australian and international mines. Also supplies to Caterpillar as OEM partner.', builtInAustralia: 'Y', dependencies: ['UL_FRAME', 'UL_HYDRAULICS', 'UL_ENGINE_UL', 'UL_AUTOMATION'], enables: [], companies: [], articlesLinks: [], icon: '⛏️', searchTerms: ['Elphinstone', 'underground loader', 'LHD', 'load-haul-dump', 'hard-rock mining'], lastVerified: '25/11/2025' }
  ],
  supplyChains: [
    { id: 'UL_MAIN', name: 'Loader Frame Supply Chain', description: 'High-strength steel to loader frame and bucket to finished underground loader', flow: ['UL_STEEL', 'UL_FRAME', 'UL_LOADER'] },
    { id: 'UL_AUTO', name: 'Automation Supply Chain', description: 'Automation and tele-remote systems to finished underground loader', flow: ['UL_AUTOMATION', 'UL_LOADER'] }
  ]
};
