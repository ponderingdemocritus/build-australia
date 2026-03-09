import type { ProductTaxonomy } from './taxonomy-types';

export const FARM_MACHINERY_TAXONOMY: ProductTaxonomy = {
  productId: 'P0071',
  productName: 'Farm Tillage Machinery',
  items: [
    // Raw Materials
    { id: 'FM_STEEL', name: 'Steel Plate & Section', level: 'raw_material', description: 'Domestic steel for heavy-duty farm equipment', builtInAustralia: 'Y', dependencies: [], enables: ['FM_FRAME'], companies: [], articlesLinks: [], icon: '🏗️', searchTerms: ['steel plate', 'steel section', 'farm equipment steel', 'heavy-duty steel'], lastVerified: '24/01/2026' },
    { id: 'FM_WEAR_PARTS', name: 'Wear-Resistant Components', level: 'raw_material', description: 'Hardened steel tips and wear plates, some imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['FM_IMPLEMENTS'], companies: [], articlesLinks: [], icon: '🔩', searchTerms: ['wear parts', 'hardened steel', 'wear plates', 'steel tips'], lastVerified: '24/01/2026' },
    // Components
    { id: 'FM_FRAME', name: 'Equipment Frame', level: 'component', description: 'TTQ fabricates heavy-duty frames at Queensland workshop', builtInAustralia: 'Y', dependencies: ['FM_STEEL'], enables: ['FM_PRODUCT'], companies: ['C0050'], articlesLinks: [], icon: '🔧', searchTerms: ['equipment frame', 'TTQ', 'heavy-duty frame', 'Queensland workshop'], lastVerified: '24/01/2026' },
    { id: 'FM_IMPLEMENTS', name: 'Tillage Implements (Rippers, Mulchers)', level: 'component', description: 'Root cutters, mulchers, rippers manufactured by TTQ', builtInAustralia: 'Y', dependencies: ['FM_WEAR_PARTS'], enables: ['FM_PRODUCT'], companies: ['C0050'], articlesLinks: [], icon: '⛏️', searchTerms: ['rippers', 'mulchers', 'root cutters', 'tillage implements', 'TTQ'], lastVerified: '24/01/2026' },
    { id: 'FM_HYDRAULICS', name: 'Hydraulic System', level: 'component', description: 'Hydraulic cylinders and hoses, some imported components', builtInAustralia: 'MIXED', dependencies: [], enables: ['FM_PRODUCT'], companies: [], articlesLinks: [], icon: '🔧', searchTerms: ['hydraulic cylinders', 'hydraulic hoses', 'farm hydraulics', 'hydraulic system'], lastVerified: '24/01/2026' },
    // Finished Product
    { id: 'FM_PRODUCT', name: 'Farm Tillage Machinery', level: 'finished_product', description: 'TTQ builds heavy-duty rippers, mulchers, and root cutters in QLD for Australian broadacre and sugarcane farmers.', builtInAustralia: 'Y', dependencies: ['FM_FRAME', 'FM_IMPLEMENTS', 'FM_HYDRAULICS'], enables: [], companies: ['C0050'], articlesLinks: [], icon: '🚜', searchTerms: ['TTQ', 'farm machinery', 'tillage', 'rippers', 'broadacre', 'sugarcane'], lastVerified: '24/01/2026' }
  ],
  supplyChains: [
    { id: 'FM_MAIN', name: 'Farm Machinery Supply Chain', description: 'Steel plate and section to equipment frame to finished farm tillage machinery', flow: ['FM_STEEL', 'FM_FRAME', 'FM_PRODUCT'] }
  ]
};

export const FARM_IMPLEMENTS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0072',
  productName: 'Farm Implements',
  items: [
    // Raw Materials
    { id: 'FI_STEEL', name: 'Steel Tube & Plate', level: 'raw_material', description: 'Domestic steel for implement frames', builtInAustralia: 'Y', dependencies: [], enables: ['FI_FRAME'], companies: [], articlesLinks: [], icon: '🏗️', searchTerms: ['steel tube', 'steel plate', 'implement steel', 'domestic steel'], lastVerified: '24/01/2026' },
    { id: 'FI_DISCS', name: 'Disc Blades & Tines', level: 'raw_material', description: 'Some blades domestic, specialty hardened discs may be imported', builtInAustralia: 'MIXED', dependencies: [], enables: ['FI_WORKING'], companies: [], articlesLinks: [], icon: '🔩', searchTerms: ['disc blades', 'tines', 'hardened discs', 'tillage blades'], lastVerified: '24/01/2026' },
    // Components
    { id: 'FI_FRAME', name: 'Implement Frame', level: 'component', description: 'K-Line manufactures folding frames at Victorian factory', builtInAustralia: 'Y', dependencies: ['FI_STEEL'], enables: ['FI_PRODUCT'], companies: ['C0051'], articlesLinks: [], icon: '🔧', searchTerms: ['implement frame', 'folding frame', 'K-Line', 'Victorian factory'], lastVerified: '24/01/2026' },
    { id: 'FI_WORKING', name: 'Working Elements (Discs, Tines)', level: 'component', description: 'Disc assemblies and tine configurations fitted to frames', builtInAustralia: 'Y', dependencies: ['FI_DISCS'], enables: ['FI_PRODUCT'], companies: ['C0051'], articlesLinks: [], icon: '🌾', searchTerms: ['disc assemblies', 'tine configurations', 'working elements', 'tillage discs'], lastVerified: '24/01/2026' },
    { id: 'FI_WHEELS', name: 'Transport Wheels & Hydraulics', level: 'component', description: 'Wheel assemblies and hydraulic folding systems, some imported parts', builtInAustralia: 'MIXED', dependencies: [], enables: ['FI_PRODUCT'], companies: [], articlesLinks: [], icon: '🔧', searchTerms: ['transport wheels', 'hydraulic folding', 'wheel assemblies', 'implement wheels'], lastVerified: '24/01/2026' },
    // Finished Product
    { id: 'FI_PRODUCT', name: 'Farm Implements (Speedtiller)', level: 'finished_product', description: 'K-Line Ag manufactures the Speedtiller disc cultivator and other tillage implements in Victoria. Used across Australian broadacre cropping.', builtInAustralia: 'Y', dependencies: ['FI_FRAME', 'FI_WORKING', 'FI_WHEELS'], enables: [], companies: ['C0051'], articlesLinks: [], icon: '🌾', searchTerms: ['K-Line Ag', 'Speedtiller', 'disc cultivator', 'tillage implements', 'broadacre cropping'], lastVerified: '24/01/2026' }
  ],
  supplyChains: [
    { id: 'FI_MAIN', name: 'Farm Implements Supply Chain', description: 'Steel tube and plate to implement frame to finished farm implements', flow: ['FI_STEEL', 'FI_FRAME', 'FI_PRODUCT'] }
  ]
};
