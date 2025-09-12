export interface Manufacturer {
  id: string;
  name: string;
  website: string;
  notes?: string;
  location?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  builtInAustralia: 'YES' | 'NO' | 'MIXED';
  context: string;
  manufacturers: Manufacturer[];
  icon?: string;
  searchTerms: string[];
  lastUpdated: string;
}

export interface SearchLog {
  id: string;
  query: string;
  timestamp: string;
  found: boolean;
}

export const PRODUCT_CATEGORIES = [
  'Furniture',
  'Vehicles',
  'Electronics',
  'Industrial',
  'Food & Beverage',
  'Textiles',
  'Building Materials',
  'Energy',
  'Medical',
  'Technology'
];

export const MANUFACTURERS: Manufacturer[] = [
  // Furniture manufacturers
  {
    id: 'aussie-timber',
    name: 'Aussie Timber Co.',
    website: 'https://aussietimber.example.com.au',
    notes: 'FSC-certified hardwood furniture',
    location: 'Melbourne, VIC'
  },
  {
    id: 'coastline-furniture',
    name: 'Coastline Furniture',
    website: 'https://coastline.example.com.au',
    notes: 'Hospitality-grade seating',
    location: 'Brisbane, QLD'
  },
  {
    id: 'urban-makers',
    name: 'UrbanMakers',
    website: 'https://urbanmakers.example.com.au',
    notes: 'Custom runs, short lead times',
    location: 'Sydney, NSW'
  },
  
  // Vehicle manufacturers
  {
    id: 'custom-coach-au',
    name: 'CustomCoach AU',
    website: 'https://customcoach.example.com.au',
    notes: 'Custom bus bodies and interiors',
    location: 'Adelaide, SA'
  },
  {
    id: 'southern-bus-works',
    name: 'Southern BusWorks',
    website: 'https://sbw.example.com.au',
    notes: 'Transit and school buses',
    location: 'Melbourne, VIC'
  },
  {
    id: 'metro-body',
    name: 'MetroBody',
    website: 'https://metrobody.example.com.au',
    notes: 'Public transport specialists',
    location: 'Perth, WA'
  },
  {
    id: 'suntransit',
    name: 'SunTransit',
    website: 'https://suntransit.example.com.au',
    notes: 'Electric bus conversion kits',
    location: 'Darwin, NT'
  },
  {
    id: 'riverline-vehicles',
    name: 'Riverline Vehicles',
    website: 'https://riverline.example.com.au',
    notes: 'Commercial vehicle modifications',
    location: 'Hobart, TAS'
  },

  // Solar panel manufacturers
  {
    id: 'solar-aussie',
    name: 'Solar Aussie',
    website: 'https://solaraussie.example.com.au',
    notes: 'High-efficiency residential panels',
    location: 'Newcastle, NSW'
  },
  {
    id: 'outback-solar',
    name: 'Outback Solar Systems',
    website: 'https://outbacksolar.example.com.au',
    notes: 'Industrial and mining applications',
    location: 'Alice Springs, NT'
  },
  {
    id: 'green-energy-au',
    name: 'Green Energy AU',
    website: 'https://greenenergy.example.com.au',
    notes: 'Commercial solar installations',
    location: 'Gold Coast, QLD'
  },
  {
    id: 'suntech-melbourne',
    name: 'SunTech Melbourne',
    website: 'https://suntechmelb.example.com.au',
    notes: 'R&D and prototype panels',
    location: 'Melbourne, VIC'
  },
  {
    id: 'pacific-solar',
    name: 'Pacific Solar Co.',
    website: 'https://pacificsolar.example.com.au',
    notes: 'Marine and offshore applications',
    location: 'Fremantle, WA'
  },
  {
    id: 'renewable-tasmania',
    name: 'Renewable Tasmania',
    website: 'https://rentasmania.example.com.au',
    notes: 'Cold-climate optimized panels',
    location: 'Launceston, TAS'
  },

  // Lithium battery manufacturers
  {
    id: 'aussie-batteries',
    name: 'Aussie Battery Co.',
    website: 'https://aussiebattery.example.com.au',
    notes: 'Automotive and grid storage',
    location: 'Adelaide, SA'
  },
  {
    id: 'redback-energy',
    name: 'Redback Energy',
    website: 'https://redbackenergy.example.com.au',
    notes: 'Home energy storage systems',
    location: 'Sydney, NSW'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'chairs',
    name: 'Chairs',
    category: 'Furniture',
    builtInAustralia: 'YES',
    context: 'Solid timber chairs widely manufactured locally; metal frames often imported.',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'aussie-timber')!,
      MANUFACTURERS.find(m => m.id === 'coastline-furniture')!,
      MANUFACTURERS.find(m => m.id === 'urban-makers')!
    ],
    icon: '🪑',
    searchTerms: ['chair', 'chairs', 'dining chair', 'office chair', 'seating', 'furniture'],
    lastUpdated: '2024-12-01'
  },
  
  {
    id: 'buses',
    name: 'Buses',
    category: 'Vehicles',
    builtInAustralia: 'MIXED',
    context: 'Final assembly and bodywork domestically; drivetrains typically imported.',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'custom-coach-au')!,
      MANUFACTURERS.find(m => m.id === 'southern-bus-works')!,
      MANUFACTURERS.find(m => m.id === 'metro-body')!,
      MANUFACTURERS.find(m => m.id === 'suntransit')!,
      MANUFACTURERS.find(m => m.id === 'riverline-vehicles')!
    ],
    icon: '🚌',
    searchTerms: ['bus', 'buses', 'public transport', 'coach', 'transit'],
    lastUpdated: '2024-12-01'
  },

  {
    id: 'cars',
    name: 'Cars',
    category: 'Vehicles',
    builtInAustralia: 'NO',
    context: 'Domestic car manufacturing ended in 2017. Some conversion and modification work continues.',
    manufacturers: [],
    icon: '🚗',
    searchTerms: ['car', 'cars', 'automobile', 'vehicle', 'sedan', 'suv'],
    lastUpdated: '2024-12-01'
  },

  {
    id: 'solar-panels',
    name: 'Solar Panels',
    category: 'Energy',
    builtInAustralia: 'MIXED',
    context: 'Several manufacturers produce panels locally, though many components are imported. Growing sector with government support.',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'solar-aussie')!,
      MANUFACTURERS.find(m => m.id === 'outback-solar')!,
      MANUFACTURERS.find(m => m.id === 'green-energy-au')!,
      MANUFACTURERS.find(m => m.id === 'suntech-melbourne')!,
      MANUFACTURERS.find(m => m.id === 'pacific-solar')!,
      MANUFACTURERS.find(m => m.id === 'renewable-tasmania')!
    ],
    icon: '☀️',
    searchTerms: ['solar panels', 'photovoltaic', 'pv panels', 'renewable energy', 'solar', 'panels'],
    lastUpdated: '2024-12-01'
  },

  {
    id: 'lithium-batteries',
    name: 'Lithium Batteries',
    category: 'Energy',
    builtInAustralia: 'MIXED',
    context: 'Growing local battery manufacturing, particularly for grid storage. Cell production limited but assembly and integration expanding.',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'aussie-batteries')!,
      MANUFACTURERS.find(m => m.id === 'redback-energy')!
    ],
    icon: '🔋',
    searchTerms: ['lithium batteries', 'battery', 'energy storage', 'grid storage', 'li-ion', 'batteries'],
    lastUpdated: '2024-12-01'
  },

  {
    id: 'microchips',
    name: 'Microchips (Logic)',
    category: 'Electronics',
    builtInAustralia: 'NO',
    context: 'No commercial semiconductor fabrication in Australia. Some R&D and design work occurs at universities and research institutes.',
    manufacturers: [],
    icon: '💾',
    searchTerms: ['microchips', 'chips', 'semiconductors', 'processors', 'cpu', 'electronics'],
    lastUpdated: '2024-12-01'
  }
];

// Mock search logs for demonstration
export const SEARCH_LOGS: SearchLog[] = [
  {
    id: '1',
    query: '3D printed titanium hip',
    timestamp: '2024-12-11T10:30:00Z',
    found: false
  },
  {
    id: '2',
    query: 'electric vehicle batteries',
    timestamp: '2024-12-11T09:15:00Z',
    found: false
  },
  {
    id: '3',
    query: 'office desks',
    timestamp: '2024-12-11T08:45:00Z',
    found: false
  }
];

// Helper functions for searching and filtering
export function searchProducts(query: string): Product[] {
  if (!query.trim()) return [];
  
  const searchTerm = query.toLowerCase().trim();
  
  return PRODUCTS.filter(product => 
    product.searchTerms.some(term => term.toLowerCase().includes(searchTerm)) ||
    product.name.toLowerCase().includes(searchTerm) ||
    product.context.toLowerCase().includes(searchTerm) ||
    product.manufacturers.some(m => m.name.toLowerCase().includes(searchTerm))
  );
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter(p => p.category === category);
}

export function getProductsByBuildStatus(status: Product['builtInAustralia']): Product[] {
  return PRODUCTS.filter(p => p.builtInAustralia === status);
}

export function logSearch(query: string, found: boolean): void {
  const log: SearchLog = {
    id: Date.now().toString(),
    query,
    timestamp: new Date().toISOString(),
    found
  };
  
  // In a real app, this would persist to a database
  SEARCH_LOGS.unshift(log);
  
  // Keep only the last 100 searches
  if (SEARCH_LOGS.length > 100) {
    SEARCH_LOGS.splice(100);
  }
}

export function getPopularSearches(): string[] {
  return ['cars', 'chairs', 'solar panels', 'buses'];
}