export interface Manufacturer {
  id: string;
  name: string;
  website: string;
  location?: string;
  relatedProductId: string;
  domesticVsExport?: string;
  dateOfAccess: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  builtInAustralia: 'Y' | 'N' | 'MIXED';
  companies: string[];
  articlesLinks: string[];
  whyNot?: string;
  lastVerified: string;
  manufacturers: Manufacturer[];
  icon?: string;
  image?: string;
  searchTerms: string[];
}

export interface Link {
  id: string;
  type: string;
  title: string;
  url: string;
  relatedProductId: string;
  note?: string;
}

export interface SearchLog {
  id: string;
  query: string;
  timestamp: string;
  found: boolean;
}

// Simplified to 6 core categories
export const PRODUCT_CATEGORIES = [
  'Housing',
  'Energy',
  'Space',
  'Storage',
  'Materials',
  'Power Systems'
];

// Simplified manufacturers - only those related to the 6 products
export const MANUFACTURERS: Manufacturer[] = [
  {
    id: 'M001',
    name: 'Metricon',
    website: 'https://www.metricon.com.au',
    relatedProductId: 'P001',
    location: 'Victoria',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M002',
    name: 'Henley Homes',
    website: 'https://www.henley.com.au',
    relatedProductId: 'P001',
    location: 'Victoria',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M003',
    name: 'Tindo Solar',
    website: 'https://tindosolar.com.au',
    relatedProductId: 'P002',
    location: 'South Australia',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M004',
    name: 'Gilmour Space',
    website: 'https://www.gspace.com',
    relatedProductId: 'P003',
    location: 'Queensland',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M005',
    name: 'Black Sky Industries',
    website: 'https://www.blackskyindustries.com.au',
    relatedProductId: 'P003',
    location: 'Queensland',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M006',
    name: 'Lithium Batteries Australia',
    website: 'https://lithbattoz.com.au',
    relatedProductId: 'P004',
    location: 'New South Wales',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M007',
    name: 'BlueScope',
    website: 'https://www.bluescope.com',
    relatedProductId: 'P005',
    location: 'New South Wales',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M008',
    name: 'Whyalla Steelworks',
    website: 'https://onesteelmanufacturing.com.au',
    relatedProductId: 'P005',
    location: 'South Australia',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M009',
    name: 'Snowy Hydro',
    website: 'https://www.snowyhydro.com.au',
    relatedProductId: 'P006',
    location: 'New South Wales/Victoria',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M010',
    name: 'AGL Energy',
    website: 'https://www.agl.com.au',
    relatedProductId: 'P006',
    location: 'National',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M011',
    name: 'Origin Energy',
    website: 'https://www.originenergy.com.au',
    relatedProductId: 'P006',
    location: 'National',
    dateOfAccess: '12/03/2026'
  },
  {
    id: 'M012',
    name: 'BHP',
    website: 'https://www.bhp.com',
    relatedProductId: 'P005',
    location: 'National',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M013',
    name: 'Rio Tinto',
    website: 'https://www.riotinto.com',
    relatedProductId: 'P005',
    location: 'National',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M014',
    name: 'Fortescue',
    website: 'https://www.fortescue.com',
    relatedProductId: 'P005',
    location: 'Western Australia',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M015',
    name: 'Boral',
    website: 'https://www.boral.com.au',
    relatedProductId: 'P001',
    location: 'National',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M016',
    name: 'CSR',
    website: 'https://www.csr.com.au',
    relatedProductId: 'P001',
    location: 'National',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M017',
    name: 'Brickworks',
    website: 'https://www.brickworks.com.au',
    relatedProductId: 'P001',
    location: 'New South Wales',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M018',
    name: 'Adbri',
    website: 'https://www.adbri.com.au',
    relatedProductId: 'P001',
    location: 'South Australia',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M019',
    name: 'Pilbara Minerals',
    website: 'https://www.pilbaraminerals.com.au',
    relatedProductId: 'P004',
    location: 'Western Australia',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M020',
    name: 'Woodside Energy',
    website: 'https://www.woodside.com',
    relatedProductId: 'P006',
    location: 'Western Australia',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M021',
    name: 'Santos',
    website: 'https://www.santos.com',
    relatedProductId: 'P006',
    location: 'South Australia',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M022',
    name: 'Alcoa of Australia',
    website: 'https://www.alcoa.com',
    relatedProductId: 'P001',
    location: 'Western Australia',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M023',
    name: 'Sims Limited',
    website: 'https://www.simsltd.com',
    relatedProductId: 'P005',
    location: 'New South Wales',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M024',
    name: 'Rheem Australia',
    website: 'https://www.rheem.com.au',
    relatedProductId: 'P001',
    location: 'New South Wales',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M025',
    name: 'South32',
    website: 'https://www.south32.net',
    relatedProductId: 'P005',
    location: 'Western Australia',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M026',
    name: 'Capral',
    website: 'https://www.capral.com.au',
    relatedProductId: 'P001',
    location: 'New South Wales',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M027',
    name: 'Hyne Timber',
    website: 'https://www.hynetimber.com.au',
    relatedProductId: 'P001',
    location: 'Queensland',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M028',
    name: 'Caroma',
    website: 'https://www.caroma.com.au',
    relatedProductId: 'P001',
    location: 'National',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M029',
    name: 'IGO Limited',
    website: 'https://www.igo.com.au',
    relatedProductId: 'P004',
    location: 'Western Australia',
    dateOfAccess: '08/04/2026'
  },
  {
    id: 'M030',
    name: 'Whitehaven Coal',
    website: 'https://www.whitehavencoal.com.au',
    relatedProductId: 'P006',
    location: 'New South Wales',
    dateOfAccess: '08/04/2026'
  }
];

// Simplified links
export const LINKS: Link[] = [
  {
    id: 'L001',
    type: 'Report',
    title: 'Australian Housing Construction Statistics',
    url: 'https://www.abs.gov.au/statistics/industry/building-construction',
    relatedProductId: 'P001',
    note: 'ABS building activity data'
  },
  {
    id: 'L002',
    type: 'Article',
    title: 'Tindo Solar awarded $34.5M to scale manufacturing',
    url: 'https://arena.gov.au/news/45-5-million-to-supercharge-australian-solar-manufacturing',
    relatedProductId: 'P002',
    note: 'ARENA funding for domestic solar production'
  },
  {
    id: 'L003',
    type: 'Article',
    title: "Gilmour Space's Eris rocket test flight",
    url: 'https://www.nasaspaceflight.com/2025/05/eris-testflight1',
    relatedProductId: 'P003',
    note: 'First Australian orbital rocket attempt'
  },
  {
    id: 'L004',
    type: 'Article',
    title: 'Australian battery manufacturing landscape',
    url: 'https://www.afr.com/companies/energy/crying-shame-inside-the-demise-of-australia-s-only-battery-maker-20250901-p5mrl4',
    relatedProductId: 'P004',
    note: 'Energy Renaissance went into administration Sep 2025'
  },
  {
    id: 'L005',
    type: 'Media Release',
    title: '$2.4 billion package to save Whyalla Steelworks',
    url: 'https://www.pm.gov.au/media/albanese-malinauskas-labor-governments-saving-whyalla-steelworks-local-jobs-2-4billion-package',
    relatedProductId: 'P005',
    note: 'Federal and SA government rescue package'
  },
  {
    id: 'L006',
    type: 'Report',
    title: 'Australian Energy Statistics',
    url: 'https://www.energy.gov.au/publications/australian-energy-update',
    relatedProductId: 'P006',
    note: 'Official Australian energy data'
  }
];

// Simplified to 6 core products
export const PRODUCTS: Product[] = [
  {
    id: 'P001',
    slug: 'houses',
    name: 'Houses',
    category: 'Housing',
    builtInAustralia: 'Y',
    companies: ['M001', 'M002'],
    articlesLinks: ['L001'],
    lastVerified: '12/03/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'M001')!,
      MANUFACTURERS.find(m => m.id === 'M002')!
    ],
    icon: '🏠',
    image: '/house.png',
    searchTerms: ['houses', 'homes', 'residential construction', 'housing', 'dwellings']
  },
  {
    id: 'P002',
    slug: 'solar-panels',
    name: 'Solar Panels',
    category: 'Energy',
    builtInAustralia: 'Y',
    companies: ['M003'],
    articlesLinks: ['L002'],
    lastVerified: '12/03/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'M003')!
    ],
    icon: '☀️',
    image: '/solar.png',
    searchTerms: ['solar panels', 'photovoltaic', 'pv', 'solar modules']
  },
  {
    id: 'P003',
    slug: 'rockets-and-satellites',
    name: 'Rockets and Satellites',
    category: 'Space',
    builtInAustralia: 'Y',
    companies: ['M004', 'M005'],
    articlesLinks: ['L003'],
    lastVerified: '12/03/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'M004')!,
      MANUFACTURERS.find(m => m.id === 'M005')!
    ],
    icon: '🚀',
    image: '/satellite.png',
    searchTerms: ['rockets', 'launch vehicles', 'spacecraft', 'orbital rockets']
  },
  {
    id: 'P004',
    slug: 'batteries',
    name: 'Batteries',
    category: 'Storage',
    builtInAustralia: 'MIXED',
    companies: ['M006'],
    articlesLinks: ['L004'],
    whyNot: 'Cell manufacturing largely imported; pack assembly and integration domestic',
    lastVerified: '12/03/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'M006')!
    ],
    icon: '🔋',
    image: '/battery.png',
    searchTerms: ['batteries', 'lithium batteries', 'energy storage', 'battery packs']
  },
  {
    id: 'P005',
    slug: 'steel',
    name: 'Steel',
    category: 'Materials',
    builtInAustralia: 'Y',
    companies: ['M007', 'M008'],
    articlesLinks: ['L005'],
    lastVerified: '12/03/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'M007')!,
      MANUFACTURERS.find(m => m.id === 'M008')!
    ],
    icon: '🏗️',
    image: '/steel.png',
    searchTerms: ['steel', 'steel products', 'metal', 'iron']
  },
  {
    id: 'P006',
    slug: 'energy',
    name: 'Energy',
    category: 'Power Systems',
    builtInAustralia: 'Y',
    companies: ['M009', 'M010', 'M011'],
    articlesLinks: ['L006'],
    lastVerified: '12/03/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'M009')!,
      MANUFACTURERS.find(m => m.id === 'M010')!,
      MANUFACTURERS.find(m => m.id === 'M011')!
    ],
    icon: '⚡',
    image: '/energy.png',
    searchTerms: ['energy', 'electricity', 'power', 'renewables', 'generation']
  }
];

// Helper functions for working with products
export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug);
}

export function getLinksByProductId(productId: string): Link[] {
  return LINKS.filter(l => l.relatedProductId === productId);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.searchTerms.some(term => term.toLowerCase().includes(lowerQuery)) ||
    p.category.toLowerCase().includes(lowerQuery)
  );
}

// Search logging
let searchLogs: SearchLog[] = [];

export function logSearch(query: string, found: boolean): void {
  searchLogs.push({
    id: `SL${Date.now()}`,
    query,
    timestamp: new Date().toISOString(),
    found
  });
}

export function getPopularSearches(limit: number = 10): { query: string; count: number }[] {
  const counts: Record<string, number> = {};
  for (const log of searchLogs) {
    counts[log.query] = (counts[log.query] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([query, count]) => ({ query, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
