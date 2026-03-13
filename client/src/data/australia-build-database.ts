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
  builtInAustralia: 'Y' | 'N';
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

export const PRODUCT_CATEGORIES = [
  'Space',
  'Transport',
  'Energy',
  'Materials',
  'Electronics',
  'Medical & Biotech',
  'Defense',
  'Food & Beverage',
  'Machinery & Robotics',
  'Consumer Goods',
  'Shipbuilding & Marine',
  'Aerospace & Aviation',
  'Chemicals',
  'Textiles & Apparel',
  'Agriculture'
];

export const MANUFACTURERS: Manufacturer[] = [
  {
    id: 'C0001',
    name: 'Gilmour Space',
    website: 'https://www.gspace.com/',
    relatedProductId: 'P0001',
    location: 'Queensland',
    dateOfAccess: '22/09/2025'
  },
  {
    id: 'C0002',
    name: 'Black Sky Industries',
    website: 'https://www.blackskyindustries.com.au/',
    relatedProductId: 'P0001',
    location: 'Queensland',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0003',
    name: 'Hypersonix Launch Systems',
    website: 'https://www.hypersonix.com/',
    relatedProductId: 'P0001',
    location: 'Queensland',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0004',
    name: 'BlueScope',
    website: 'https://www.bluescope.com/',
    relatedProductId: 'P0004',
    location: 'Victoria',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0005',
    name: 'Whyalla Steelworks',
    website: 'https://www.whyalla.com/steel-works',
    relatedProductId: 'P0004',
    location: 'South Australia',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0006',
    name: 'InfraBuild',
    website: 'https://www.infrabuild.com/',
    relatedProductId: 'P0004',
    location: 'New South Wales',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0007',
    name: 'Lithium Batteries Australia',
    website: 'https://lithbattoz.com.au/',
    relatedProductId: 'P0005',
    location: 'New South Wales',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0008',
    name: 'Battery Energy',
    website: 'https://www.batteryenergy.com.au/',
    relatedProductId: 'P0005',
    location: 'New South Wales',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0009',
    name: 'CAP-XX',
    website: 'https://www.cap-xx.com/',
    relatedProductId: 'P0007',
    location: 'New South Wales',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0010',
    name: 'Morse Micro',
    website: 'https://www.morsemicro.com/',
    relatedProductId: 'P0006',
    location: 'New South Wales',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0011',
    name: 'Tindo Solar',
    website: 'https://tindosolar.com.au/',
    relatedProductId: 'P0003',
    location: 'South Australia',
    dateOfAccess: '24/09/2025'
  },
  {
    id: 'C0012',
    name: 'Cochlear',
    website: 'https://www.cochlear.com/',
    location: 'Brisbane, Queensland',
    relatedProductId: 'P0008',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0013',
    name: 'Vaxxas',
    website: 'https://www.vaxxas.com/',
    location: 'Brisbane, Queensland',
    relatedProductId: 'P0009',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0014',
    name: 'Telix Pharmaceuticals',
    website: 'https://telixpharma.com/',
    location: 'Melbourne, Victoria',
    relatedProductId: 'P0010',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0015',
    name: 'Anatomics',
    website: 'https://anatomics.com/',
    location: 'Melbourne, Victoria',
    relatedProductId: 'P0011',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0016',
    name: 'Boeing Australia',
    website: 'https://www.boeing.com.au/',
    location: 'Fishermans Bend, Victoria',
    relatedProductId: 'P0013',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0017',
    name: 'BAE Systems Australia',
    website: 'https://www.baesystems.com/en-aus/home',
    location: 'Edinburgh Parks, South Australia',
    relatedProductId: 'P0014',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0018',
    name: 'Thales Australia',
    website: 'https://www.thalesgroup.com/en/countries/asia-pacific/australia',
    location: 'Bendigo, Victoria',
    relatedProductId: 'P0015',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0019',
    name: 'Rheinmetall Defence Australia',
    website: 'https://www.rheinmetall.com/en/company/subsidiaries/rheinmetall-defence-australia',
    location: 'Redbank, Queensland',
    relatedProductId: 'P0016',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0020',
    name: 'Austal',
    website: 'https://www.austal.com/',
    location: 'Henderson, Western Australia',
    relatedProductId: 'P0017',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0021',
    name: 'v2food',
    website: 'https://v2food.com/',
    location: 'Wodonga, Victoria',
    relatedProductId: 'P0018',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0022',
    name: 'SunPork Fresh Foods',
    website: 'https://sunporkfreshfoods.com.au/',
    location: 'Eagle Farm, Queensland',
    relatedProductId: 'P0019',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0023',
    name: 'Mumamoo',
    website: 'https://mumamoo.com.au/',
    location: 'South Australia',
    relatedProductId: 'P0020',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0024',
    name: 'Bega Group',
    website: 'https://begagroup.com.au/',
    location: 'Bega, New South Wales',
    relatedProductId: 'P0021',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0025',
    name: 'Bundaberg Brewed Drinks',
    website: 'https://www.bundaberg.com/',
    location: 'Bundaberg, Queensland',
    relatedProductId: 'P0022',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0026',
    name: 'SwarmFarm Robotics',
    website: 'https://www.swarmfarm.com/',
    location: 'Emerald, Queensland',
    relatedProductId: 'P0023',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0027',
    name: 'Haulmax',
    website: 'https://www.haulmax.com/',
    location: 'Wynyard, Tasmania',
    relatedProductId: 'P0024',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0028',
    name: 'The Drake Group',
    website: 'https://www.thedrakegroup.com.au/',
    location: 'Wacol, Queensland',
    relatedProductId: 'P0025',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0029',
    name: 'R.M.Williams',
    website: 'https://www.rmwilliams.com.au/',
    location: 'Salisbury, South Australia',
    relatedProductId: 'P0028',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0030',
    name: 'Schiavello',
    website: 'https://www.schiavello.com/',
    location: 'Tullamarine, Victoria',
    relatedProductId: 'P0029',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0031',
    name: "Lucas' Papaw Remedies",
    website: 'https://lucaspapaw.com.au/',
    location: 'Acacia Ridge, Queensland',
    relatedProductId: 'P0030',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0032',
    name: 'RØDE',
    website: 'https://rode.com/',
    location: 'Silverwater, New South Wales',
    relatedProductId: 'P0031',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0033',
    name: 'Space Machines Company',
    website: 'https://www.spacemachines.co/',
    location: 'Botany, New South Wales',
    relatedProductId: 'P0033',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0034',
    name: 'Foton Mobility Distribution',
    website: 'https://fotonmobility.com.au/',
    location: 'Nowra, New South Wales',
    relatedProductId: 'P0035',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0035',
    name: 'Magellan Power',
    website: 'https://magellanpower.com.au/',
    location: 'Bibra Lake, Western Australia',
    relatedProductId: 'P0039',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0036',
    name: 'REDARC Electronics',
    website: 'https://www.redarcelectronics.com/',
    location: 'Lonsdale, South Australia',
    relatedProductId: 'P0042',
    dateOfAccess: '25/11/2025'
  },
  {
    id: 'C0037',
    name: 'Blackmagic Design',
    website: 'https://www.blackmagicdesign.com/',
    location: 'Port Melbourne, Victoria',
    relatedProductId: 'P0043',
    dateOfAccess: '25/11/2025'
  },
  // New manufacturers added January 2026
  {
    id: 'C0038',
    name: 'Incat',
    website: 'https://www.incat.com.au/',
    location: 'Hobart, Tasmania',
    relatedProductId: 'P0058',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0039',
    name: 'ASC Shipbuilding',
    website: 'https://www.asc.com.au/',
    location: 'Osborne, South Australia',
    relatedProductId: 'P0059',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0040',
    name: 'Orica',
    website: 'https://www.orica.com/',
    location: 'Melbourne, Victoria',
    relatedProductId: 'P0062',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0041',
    name: 'Incitec Pivot',
    website: 'https://www.incitecpivot.com.au/',
    location: 'Brisbane, Queensland',
    relatedProductId: 'P0063',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0042',
    name: 'Alpha HPA',
    website: 'https://www.alphahpa.com.au/',
    location: 'Gladstone, Queensland',
    relatedProductId: 'P0064',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0043',
    name: 'Coogee Chemicals',
    website: 'https://www.coogee.com.au/',
    location: 'Kwinana, Western Australia',
    relatedProductId: 'P0065',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0044',
    name: 'Jabiru Aircraft',
    website: 'https://www.jabiru.net.au/',
    location: 'Bundaberg, Queensland',
    relatedProductId: 'P0066',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0045',
    name: 'Boeing Aerostructures Australia',
    website: 'https://www.boeing.com.au/',
    location: 'Fishermans Bend, Victoria',
    relatedProductId: 'P0067',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0046',
    name: 'CSL Behring',
    website: 'https://www.cslbehring.com/',
    location: 'Broadmeadows, Victoria',
    relatedProductId: 'P0068',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0047',
    name: 'CSL Seqirus',
    website: 'https://www.seqirus.com/',
    location: 'Parkville, Victoria',
    relatedProductId: 'P0069',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0048',
    name: 'Nanosonics',
    website: 'https://www.nanosonics.com.au/',
    location: 'Sydney, New South Wales',
    relatedProductId: 'P0070',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0049',
    name: 'Alstom Transport Australia',
    website: 'https://www.alstom.com/',
    location: 'Ballarat, Victoria',
    relatedProductId: 'P0037',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0050',
    name: 'TTQ Agricultural Equipment',
    website: 'https://www.ttq.net.au/',
    location: 'Queensland',
    relatedProductId: 'P0071',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0051',
    name: 'K-Line Ag',
    website: 'https://k-line.net.au/',
    location: 'Victoria',
    relatedProductId: 'P0072',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0052',
    name: 'ANSTO',
    website: 'https://www.ansto.gov.au/',
    location: 'Lucas Heights, New South Wales',
    relatedProductId: 'P0054',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0053',
    name: 'Anduril Australia',
    website: 'https://www.anduril.com/',
    location: 'Sydney, New South Wales',
    relatedProductId: 'P0055',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0054',
    name: 'Silicon Quantum Computing',
    website: 'https://sqc.com.au/',
    location: 'Sydney, New South Wales',
    relatedProductId: 'P0050',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0055',
    name: 'Tasmanian Alkaloids',
    website: 'https://www.jnj.com/',
    location: 'Latrobe, Tasmania',
    relatedProductId: 'P0073',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0056',
    name: 'Australian Wool Innovation',
    website: 'https://www.wool.com/',
    location: 'Sydney, New South Wales',
    relatedProductId: 'P0074',
    dateOfAccess: '24/01/2026'
  },
  {
    id: 'C0057',
    name: 'Bionic Vision Technologies',
    website: 'https://bionicvision.com/',
    location: 'Melbourne, Victoria',
    relatedProductId: 'P0075',
    dateOfAccess: '24/01/2026'
  }
];

export const LINKS: Link[] = [
  {
    id: 'L0001',
    type: 'Report',
    title: 'Australian automotive industry report',
    url: 'https://www.industry.gov.au/publications/australian-automotive-industry-report',
    relatedProductId: 'P0002',
    note: 'Evidence of OEMs leaving Australia'
  },
  {
    id: 'L0002',
    type: 'Article',
    title: "'Crying shame': Inside the demise of Australia's only battery maker",
    url: 'https://www.afr.com/companies/energy/crying-shame-inside-the-demise-of-australia-s-only-battery-maker-20250901-p5mrl4',
    relatedProductId: 'P0005',
    note: 'Energy Renaissance went into administration Sep 2025'
  },
  {
    id: 'L0003',
    type: 'Article',
    title: 'Aussie chipmaker worth $500m as government, big name investors buy in',
    url: 'https://www.afr.com/technology/aussie-chipmaker-worth-500m-as-government-big-name-investors-buy-in-20250919-p5mwgv',
    relatedProductId: 'P0006',
    note: 'New funding into Morse Micro'
  },
  {
    id: 'L0004',
    type: 'Article',
    title: "Gilmour Space's Eris rocket fails initial test flight from Australia",
    url: 'https://www.nasaspaceflight.com/2025/05/eris-testflight1/',
    relatedProductId: 'P0001',
    note: 'First Australian orbital rocket launch attempt in July 2025'
  },
  {
    id: 'L0005',
    type: 'Article',
    title: 'Black Sky Industries launches rocket engine test and manufacturing facility in Queensland',
    url: 'https://psnews.com.au/black-sky-industries-launches-rocket-engine-test-and-manufacturing-facility-in-queensland/142132/',
    relatedProductId: 'P0001',
    note: 'New headquarters in Logan, Queensland with rocket fuel production'
  },
  {
    id: 'L0006',
    type: 'Article',
    title: "Navy League 2024: Australia's Hypersonix Launch Systems prepares to demonstrate DART scramjet-powered aircraft for DIU",
    url: 'https://www.janes.com/osint-insights/defence-news/air/navy-league-2024-australias-hypersonix-launch-systems-prepares-to-demonstrate-dart-scramjet-powered-aircraft-for-diu',
    relatedProductId: 'P0001',
    note: 'Hypersonic test vehicle development for US Defense Innovation Unit'
  },
  {
    id: 'L0007',
    type: 'Article',
    title: 'Tindo awarded $34.5M to scale Australian solar panel manufacturing',
    url: 'https://www.australianmanufacturing.com.au/tindo-awarded-34-5m-to-scale-australian-solar-panel-manufacturing/',
    relatedProductId: 'P0003',
    note: 'ARENA Solar Sunshot Program funding to scale from 20MW to 180MW production'
  },
  {
    id: 'L0008',
    type: 'Article',
    title: '$45.5 million to supercharge Australian solar manufacturing',
    url: 'https://arena.gov.au/news/45-5-million-to-supercharge-australian-solar-manufacturing/',
    relatedProductId: 'P0003',
    note: 'ARENA funding announcement including Tindo Solar and feasibility studies'
  },
  {
    id: 'L0009',
    type: 'Media Release',
    title: 'Albanese and Malinauskas Labor Governments saving Whyalla Steelworks and local jobs with $2.4 billion package',
    url: 'https://www.pm.gov.au/media/albanese-malinauskas-labor-governments-saving-whyalla-steelworks-local-jobs-2-4billion-package',
    relatedProductId: 'P0004',
    note: 'Federal and SA government rescue package for critical steel manufacturing'
  },
  {
    id: 'L0010',
    type: 'Article',
    title: 'BlueScope forms global consortium to explore Whyalla Steelworks acquisition',
    url: 'https://www.australianmanufacturing.com.au/bluescope-forms-global-consortium-to-explore-whyalla-steelworks-acquisition/',
    relatedProductId: 'P0004',
    note: 'International consortium with Nippon Steel, JSW Steel and POSCO'
  },
  {
    id: 'L0011',
    type: 'Article',
    title: 'Morse Micro raises $88 million for long-range Wi-Fi chips',
    url: 'https://www.smartcompany.com.au/startupsmart/morse-micro-raises-88-million-long-range-wi-fi-chips-nrfc/',
    relatedProductId: 'P0006',
    note: 'Series C funding with $35M from National Reconstruction Fund'
  },
  {
    id: 'L0012',
    type: 'Article',
    title: 'CAP-XX and Ionic Industries to develop graphene-enhanced supercapacitors',
    url: 'https://www.graphene-info.com/cap-xx-and-ionic-industries-develop-graphene-enhanced-supercapacitors',
    relatedProductId: 'P0007',
    note: 'Joint venture to commercialize graphene technology in supercapacitors'
  },
  {
    id: 'L0013',
    type: 'Article',
    title: 'Cochlear completes final phase of new Brisbane site',
    url: 'https://biotechdispatch.com.au/news/cochlear-completes-final-phase-of-new-brisbane-site',
    relatedProductId: 'P0008',
    note: 'Expansion of manufacturing for Nucleus Nexa implants in 2025'
  },
  {
    id: 'L0014',
    type: 'Press Release',
    title: 'Vaxxas Secures New U.S. Patent For its Needle-Free Vaccination Manufacturing Technology',
    url: 'https://www.vaxxas.com/news',
    relatedProductId: 'P0009',
    note: 'Commercial scale manufacturing facility in Brisbane operational 2025'
  },
  {
    id: 'L0015',
    type: 'Article',
    title: 'Ghost Bat drone successfully completes 2025 test activities',
    url: 'https://www.defence.gov.au/news',
    relatedProductId: 'P0013',
    note: 'First Australian combat aircraft in 50 years, manufacturing at Fishermans Bend'
  },
  {
    id: 'L0016',
    type: 'Report',
    title: 'Bega Group to close Strathmerton plant in efficiency drive',
    url: 'https://insidefmcg.com.au/2025/05/07/bega-to-close-strathmerton-plant-in-efficiency-drive/',
    relatedProductId: 'P0021',
    note: 'Consolidating manufacturing to Bega, NSW in May 2025'
  },
  {
    id: 'L0017',
    type: 'Article',
    title: 'R.M.Williams opens second Adelaide workshop to boost capacity',
    url: 'https://www.manmonthly.com.au/r-m-williams-opens-second-adelaide-workshop/',
    relatedProductId: 'P0028',
    note: 'New facility opened late 2025 to meet export demand'
  },
  {
    id: 'L0018',
    type: 'Article',
    title: 'Storage company Redflow goes out of business',
    url: 'https://tamarindo.global/stories/storage-company-redflow-goes-out-of-business/',
    relatedProductId: 'P0038',
    note: 'Major loss of sovereign battery capability in late 2024/2025'
  },
  {
    id: 'L0019',
    type: 'Article',
    title: 'Qenos closure leaves Australia without plastic manufacturing',
    url: 'https://www.macrobusiness.com.au/2025/08/australian-manufacturing-is-dying/',
    relatedProductId: 'P0040',
    note: 'Closure of last major plastics facility in 2024/25 creates supply chain gap'
  },
  {
    id: 'L0020',
    type: 'Article',
    title: 'The next generation of NSW Electric Buses will be built in Nowra',
    url: 'https://www.nsw.gov.au/ministerial-releases/next-generation-of-nsw-electric-buses-will-be-built-nowra',
    relatedProductId: 'P0035',
    note: 'Foton Mobility facility confirmed for 2025 production start'
  },
  {
    id: 'L0021',
    type: 'Article',
    title: 'Anatomics 3D printed ribs: The Australian tech rebuilding bodies',
    url: 'https://anatomics.com/news',
    relatedProductId: 'P0011',
    note: "Addresses the '3D printed titanium hip' search log"
  },
  // ========== SHIPBUILDING & MARINE ==========
  {
    id: 'L0022',
    type: 'Article',
    title: "World's largest battery-electric ship launched in Tasmania",
    url: 'https://www.pv-magazine-australia.com/2024/11/26/worlds-largest-battery-electric-ferry-launched-in-tasmania/',
    relatedProductId: 'P0061',
    note: 'Incat Hull 096, 130m battery-electric ferry launched November 2024'
  },
  {
    id: 'L0023',
    type: 'Article',
    title: "Tasmania's Incat launches the world's largest battery-electric ferry",
    url: 'https://thedriven.io/2024/11/26/tasmanias-incat-launches-the-worlds-largest-battery-electric-ferry/',
    relatedProductId: 'P0058',
    note: 'Detailed coverage of Incat catamaran technology'
  },
  {
    id: 'L0024',
    type: 'Article',
    title: 'Austal delivers 10th Guardian-class patrol boat to Australia',
    url: 'https://www.navalnews.com/naval-news/2024/09/austal-delivers-10th-guardian-class-patrol-boat/',
    relatedProductId: 'P0076',
    note: 'Ongoing patrol boat production at Henderson, WA'
  },
  {
    id: 'L0025',
    type: 'Article',
    title: 'Australia advances nuclear submarine program under AUKUS',
    url: 'https://www.submarineagency.gov.au/our-program',
    relatedProductId: 'P0059',
    note: 'Australian Submarine Agency official program page'
  },
  {
    id: 'L0026',
    type: 'Article',
    title: 'Hunter class frigate program reaches construction milestone',
    url: 'https://www.baesystems.com/en-aus/product/hunter-class-frigate-program',
    relatedProductId: 'P0060',
    note: 'BAE Systems Hunter class program page with construction updates'
  },
  // ========== CHEMICALS ==========
  {
    id: 'L0027',
    type: 'Article',
    title: 'Orica reports record mining services growth',
    url: 'https://www.mining.com.au/orica-reports-record-mining-services-growth/',
    relatedProductId: 'P0062',
    note: 'Orica mining explosives market leadership and expansion'
  },
  {
    id: 'L0028',
    type: 'Article',
    title: 'Alpha HPA receives $400 million government loan for Gladstone facility',
    url: 'https://www.mining-technology.com/news/alpha-hpa-government-loan/',
    relatedProductId: 'P0064',
    note: 'April 2024 government investment in high-purity alumina production'
  },
  // ========== AEROSPACE & AVIATION ==========
  {
    id: 'L0029',
    type: 'Article',
    title: "Boeing Australia's 787 Dreamliner work marks 20 years",
    url: 'https://australianaviation.com.au/2024/10/boeings-787-dreamliner-australia-manufacturing/',
    relatedProductId: 'P0067',
    note: "Australia's largest aerospace contract - $5B over 20 years"
  },
  // ========== MEDICAL & BIOTECH ==========
  {
    id: 'L0030',
    type: 'Article',
    title: 'CSL Behring Broadmeadows facility wins ISPE Facility of the Year',
    url: 'https://ispe.org/facility-year-awards/winners/2025',
    relatedProductId: 'P0068',
    note: 'Southern Hemisphere largest plasma fractionation facility recognized 2025'
  },
  {
    id: 'L0031',
    type: 'Article',
    title: 'Nanosonics Trophon device achieves global hospital adoption',
    url: 'https://www.nanosonics.com.au/news/',
    relatedProductId: 'P0070',
    note: 'Australian-made ultrasound probe disinfection technology'
  },
  {
    id: 'L0032',
    type: 'Article',
    title: "Tasmania produces half the world's legal opiate supply",
    url: 'https://en.wikipedia.org/wiki/Tasmanian_Alkaloids',
    relatedProductId: 'P0073',
    note: 'Tasmanian Alkaloids supplies ~50% of global pharmaceutical opiates'
  },
  {
    id: 'L0033',
    type: 'Article',
    title: 'Cochlear launches Nucleus Nexa cochlear implant system',
    url: 'https://www.cochlear.com/au/en/about-us/media-centre/news',
    relatedProductId: 'P0008',
    note: 'Latest cochlear implant technology manufactured in Brisbane, 2025'
  },
  {
    id: 'L0034',
    type: 'Article',
    title: "Q-VAX: World's only commercially available Q fever vaccine",
    url: 'https://www.csl.com/our-businesses/csl-seqirus',
    relatedProductId: 'P0083',
    note: 'CSL Seqirus manufactures the only Q fever vaccine globally'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'P0001',
    slug: 'rockets',
    name: 'Rockets',
    category: 'Space',
    builtInAustralia: 'Y',
    companies: ['C0001', 'C0002', 'C0003'],
    articlesLinks: ['L0004', 'L0005', 'L0006'],
    lastVerified: '22/09/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0001')!,
      MANUFACTURERS.find(m => m.id === 'C0002')!,
      MANUFACTURERS.find(m => m.id === 'C0003')!
    ],
    icon: '🚀',
    image: '/rocks.png',
    searchTerms: ['rockets', 'space', 'launch', 'spacecraft', 'satellites']
  },
  {
    id: 'P0002',
    slug: 'cars',
    name: 'Cars',
    category: 'Transport',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: ['L0001'],
    whyNot: 'OEMs (e.g. Ford, Holden, Toyota) shut down local vehicle assembly and manufacturing by end of 2017',
    lastVerified: '22/09/2025',
    manufacturers: [],
    icon: '🚗',
    searchTerms: ['cars', 'vehicles', 'automobiles', 'transport']
  },
  {
    id: 'P0003',
    slug: 'solar-panels',
    name: 'Solar Panels',
    category: 'Energy',
    builtInAustralia: 'Y',
    companies: ['C0011'],
    articlesLinks: ['L0007', 'L0008'],
    lastVerified: '24/09/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0011')!
    ],
    icon: '☀️',
    searchTerms: ['solar panels', 'photovoltaic', 'renewable energy', 'solar', 'panels']
  },
  {
    id: 'P0004',
    slug: 'steel',
    name: 'Steel',
    category: 'Materials',
    builtInAustralia: 'Y',
    companies: ['C0004', 'C0005', 'C0006'],
    articlesLinks: ['L0009', 'L0010'],
    lastVerified: '24/09/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0004')!,
      MANUFACTURERS.find(m => m.id === 'C0005')!,
      MANUFACTURERS.find(m => m.id === 'C0006')!
    ],
    icon: '🏗️',
    image: '/rocks.png',
    searchTerms: ['steel', 'metal', 'materials', 'construction', 'manufacturing']
  },
  {
    id: 'P0005',
    slug: 'lithium-batteries',
    name: 'Lithium Batteries',
    category: 'Energy',
    builtInAustralia: 'Y',
    companies: ['C0007', 'C0008'],
    articlesLinks: ['L0002'],
    lastVerified: '24/09/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0007')!,
      MANUFACTURERS.find(m => m.id === 'C0008')!
    ],
    icon: '🔋',
    searchTerms: ['lithium batteries', 'batteries', 'energy storage', 'battery']
  },
  {
    id: 'P0006',
    slug: 'chips',
    name: 'Chips',
    category: 'Electronics',
    builtInAustralia: 'Y',
    companies: ['C0010'],
    articlesLinks: ['L0003', 'L0011'],
    lastVerified: '24/09/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0010')!
    ],
    icon: '💻',
    searchTerms: ['chips', 'microchips', 'semiconductors', 'electronics', 'processors']
  },
  {
    id: 'P0007',
    slug: 'supercapacitors',
    name: 'Supercapacitors',
    category: 'Energy',
    builtInAustralia: 'Y',
    companies: ['C0009'],
    articlesLinks: ['L0012'],
    lastVerified: '24/09/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0009')!
    ],
    icon: '⚡',
    searchTerms: ['supercapacitors', 'capacitors', 'energy storage', 'power storage']
  },
  {
    id: 'P0008',
    slug: 'bionic-ear',
    name: 'Bionic Ear (Implants)',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0012'],
    articlesLinks: ['L0013', 'L0033'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0012')!
    ],
    icon: '👂',
    searchTerms: ['hearing aid', 'cochlear', 'bionic ear', 'medical device']
  },
  {
    id: 'P0009',
    slug: 'vaccine-patches',
    name: 'Vaccine Patches',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0013'],
    articlesLinks: ['L0014'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0013')!
    ],
    icon: '🩹',
    searchTerms: ['vaccine', 'needle free', 'vaxxas', 'biotech']
  },
  {
    id: 'P0010',
    slug: 'radiopharmaceuticals',
    name: 'Radiopharmaceuticals',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0014'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0014')!
    ],
    icon: '☢️',
    searchTerms: ['cancer treatment', 'nuclear medicine', 'telix', 'illuccix']
  },
  {
    id: 'P0011',
    slug: '3d-printed-implants',
    name: '3D Printed Implants',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0015'],
    articlesLinks: ['L0021'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0015')!
    ],
    icon: '🦴',
    searchTerms: ['titanium hip', '3d printed ribs', 'implants', 'anatomics']
  },
  {
    id: 'P0012',
    slug: 'cpap-machines',
    name: 'CPAP Machines',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '💤',
    searchTerms: ['sleep apnea', 'resmed', 'cpap', 'breathing']
  },
  {
    id: 'P0013',
    slug: 'ghost-bat-drone',
    name: 'Ghost Bat Drone',
    category: 'Defense',
    builtInAustralia: 'Y',
    companies: ['C0016'],
    articlesLinks: ['L0015'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0016')!
    ],
    icon: '✈️',
    searchTerms: ['drone', 'military', 'ghost bat', 'boeing', 'aircraft']
  },
  {
    id: 'P0014',
    slug: 'nulka-missile-decoy',
    name: 'Nulka Missile Decoy',
    category: 'Defense',
    builtInAustralia: 'Y',
    companies: ['C0017'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0017')!
    ],
    icon: '🎯',
    searchTerms: ['missile decoy', 'active decoy', 'nulka', 'bae systems']
  },
  {
    id: 'P0015',
    slug: 'bushmaster-pmv',
    name: 'Bushmaster PMV',
    category: 'Defense',
    builtInAustralia: 'Y',
    companies: ['C0018'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0018')!
    ],
    icon: '🚙',
    searchTerms: ['bushmaster', 'armoured vehicle', 'military truck', 'thales']
  },
  {
    id: 'P0016',
    slug: 'boxer-crv',
    name: 'Boxer CRV',
    category: 'Defense',
    builtInAustralia: 'Y',
    companies: ['C0019'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0019')!
    ],
    icon: '🛡️',
    searchTerms: ['tank', 'boxer', 'combat vehicle', 'rheinmetall', 'export']
  },
  {
    id: 'P0017',
    slug: 'patrol-boats',
    name: 'Patrol Boats',
    category: 'Defense',
    builtInAustralia: 'Y',
    companies: ['C0020'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0020')!
    ],
    icon: '🚤',
    searchTerms: ['navy ships', 'patrol boat', 'austal', 'maritime']
  },
  {
    id: 'P0018',
    slug: 'plant-based-meat',
    name: 'Plant-Based Meat',
    category: 'Food & Beverage',
    builtInAustralia: 'Y',
    companies: ['C0021'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0021')!
    ],
    icon: '🍔',
    searchTerms: ['fake meat', 'plant protein', 'v2food', 'burger']
  },
  {
    id: 'P0019',
    slug: 'processed-pork',
    name: 'Processed Pork',
    category: 'Food & Beverage',
    builtInAustralia: 'Y',
    companies: ['C0022'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0022')!
    ],
    icon: '🍖',
    searchTerms: ['pork', 'bacon', 'sunpork', 'ham']
  },
  {
    id: 'P0020',
    slug: 'infant-formula',
    name: 'Infant Formula',
    category: 'Food & Beverage',
    builtInAustralia: 'Y',
    companies: ['C0023'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0023')!
    ],
    icon: '🍼',
    searchTerms: ['baby formula', 'milk powder', 'mumamoo', 'dairy']
  },
  {
    id: 'P0021',
    slug: 'cheese-and-vegemite',
    name: 'Cheese & Vegemite',
    category: 'Food & Beverage',
    builtInAustralia: 'Y',
    companies: ['C0024'],
    articlesLinks: ['L0016'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0024')!
    ],
    icon: '🧀',
    searchTerms: ['cheese', 'vegemite', 'bega', 'spread']
  },
  {
    id: 'P0022',
    slug: 'ginger-beer',
    name: 'Ginger Beer',
    category: 'Food & Beverage',
    builtInAustralia: 'Y',
    companies: ['C0025'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0025')!
    ],
    icon: '🍺',
    searchTerms: ['ginger beer', 'soft drink', 'bundaberg', 'brewed']
  },
  {
    id: 'P0023',
    slug: 'ag-robots',
    name: 'Ag-Robots',
    category: 'Machinery & Robotics',
    builtInAustralia: 'Y',
    companies: ['C0026'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0026')!
    ],
    icon: '🚜',
    searchTerms: ['farm robot', 'autonomous tractor', 'swarmfarm', 'agriculture']
  },
  {
    id: 'P0024',
    slug: 'mining-trucks',
    name: 'Mining Trucks',
    category: 'Machinery & Robotics',
    builtInAustralia: 'Y',
    companies: ['C0027'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0027')!
    ],
    icon: '🚛',
    searchTerms: ['mining truck', 'haulmax', 'dump truck', 'resources']
  },
  {
    id: 'P0025',
    slug: 'heavy-trailers',
    name: 'Heavy Trailers',
    category: 'Machinery & Robotics',
    builtInAustralia: 'Y',
    companies: ['C0028'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0028')!
    ],
    icon: '🚒',
    searchTerms: ['trailers', 'low loader', 'drake', 'transport']
  },
  {
    id: 'P0026',
    slug: 'bomb-disposal-robots',
    name: 'Bomb Disposal Robots',
    category: 'Machinery & Robotics',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🤖',
    searchTerms: ['robot', 'explosive', 'epe', 'safety']
  },
  {
    id: 'P0027',
    slug: 'underground-loaders',
    name: 'Underground Loaders',
    category: 'Machinery & Robotics',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '⛏️',
    searchTerms: ['mining', 'loader', 'elphinstone', 'underground']
  },
  {
    id: 'P0028',
    slug: 'leather-boots',
    name: 'Leather Boots',
    category: 'Consumer Goods',
    builtInAustralia: 'Y',
    companies: ['C0029'],
    articlesLinks: ['L0017'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0029')!
    ],
    icon: '👢',
    image: '/rocks.png',
    searchTerms: ['boots', 'rm williams', 'shoes', 'leather']
  },
  {
    id: 'P0029',
    slug: 'office-furniture',
    name: 'Office Furniture',
    category: 'Consumer Goods',
    builtInAustralia: 'Y',
    companies: ['C0030'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0030')!
    ],
    icon: '🪑',
    searchTerms: ['office desks', 'chairs', 'schiavello', 'furniture']
  },
  {
    id: 'P0030',
    slug: 'papaw-ointment',
    name: 'Papaw Ointment',
    category: 'Consumer Goods',
    builtInAustralia: 'Y',
    companies: ['C0031'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0031')!
    ],
    icon: '🧴',
    searchTerms: ['ointment', 'lucas papaw', 'lip balm', 'cream']
  },
  {
    id: 'P0031',
    slug: 'microphones',
    name: 'Microphones',
    category: 'Consumer Goods',
    builtInAustralia: 'Y',
    companies: ['C0032'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0032')!
    ],
    icon: '🎙️',
    searchTerms: ['microphone', 'audio', 'rode', 'recording']
  },
  {
    id: 'P0032',
    slug: 'skincare',
    name: 'Skincare',
    category: 'Consumer Goods',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🧼',
    searchTerms: ['aesop', 'skincare', 'cosmetics', 'beauty']
  },
  {
    id: 'P0033',
    slug: 'satellites',
    name: 'Satellites',
    category: 'Space',
    builtInAustralia: 'Y',
    companies: ['C0033'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0033')!
    ],
    icon: '🛰️',
    searchTerms: ['satellite', 'space machines', 'optimus', 'payload']
  },
  {
    id: 'P0034',
    slug: 'scramjets',
    name: 'Scramjets',
    category: 'Space',
    builtInAustralia: 'Y',
    companies: ['C0003'],
    articlesLinks: ['L0006'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0003')!
    ],
    icon: '☄️',
    searchTerms: ['scramjet', 'hypersonix', 'engine', 'hypersonic']
  },
  {
    id: 'P0035',
    slug: 'electric-buses',
    name: 'Electric Buses',
    category: 'Transport',
    builtInAustralia: 'Y',
    companies: ['C0034'],
    articlesLinks: ['L0020'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0034')!
    ],
    icon: '🚌',
    searchTerms: ['bus', 'electric vehicle', 'foton', 'public transport']
  },
  {
    id: 'P0036',
    slug: 'ferries',
    name: 'Ferries',
    category: 'Transport',
    builtInAustralia: 'Y',
    companies: ['C0020'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0020')!
    ],
    icon: '🛳️',
    searchTerms: ['ferry', 'catamaran', 'austal', 'boat']
  },
  {
    id: 'P0037',
    slug: 'passenger-trains',
    name: 'Passenger Trains',
    category: 'Transport',
    builtInAustralia: 'Y',
    companies: ['C0049'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0049')!
    ],
    icon: '🚆',
    searchTerms: ['train', 'rail', 'alstom', 'metronet', 'ballarat', 'queensland']
  },
  {
    id: 'P0038',
    slug: 'flow-batteries',
    name: 'Flow Batteries',
    category: 'Energy',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: ['L0018'],
    whyNot: 'Redflow, the primary Australian manufacturer of zinc-bromine flow batteries, entered administration and ceased trading in late 2024.',
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '❌',
    searchTerms: ['flow battery', 'redflow', 'energy storage', 'zinc bromine']
  },
  {
    id: 'P0039',
    slug: 'stand-alone-power-systems',
    name: 'Stand-alone Power Systems',
    category: 'Energy',
    builtInAustralia: 'Y',
    companies: ['C0035'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0035')!
    ],
    icon: '🔋',
    searchTerms: ['saps', 'magellan power', 'remote power', 'battery']
  },
  {
    id: 'P0040',
    slug: 'plastics',
    name: 'Plastics (Polymers)',
    category: 'Materials',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: ['L0019'],
    whyNot: "Qenos, Australia's sole manufacturer of polyethylene and polypropylene, closed its botany and Altona plants in 2024/2025.",
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🥤',
    searchTerms: ['plastic', 'polymer', 'qenos', 'polyethylene']
  },
  {
    id: 'P0041',
    slug: 'architectural-glass',
    name: 'Architectural Glass',
    category: 'Materials',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: ['L0019'],
    whyNot: "Oceania Glass, the country's only manufacturer of flat glass, closed in early 2025 due to energy costs.",
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🪟',
    searchTerms: ['glass', 'windows', 'oceania glass', 'building materials']
  },
  {
    id: 'P0042',
    slug: 'defense-electronics',
    name: 'Defense Electronics',
    category: 'Electronics',
    builtInAustralia: 'Y',
    companies: ['C0036'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0036')!
    ],
    icon: '📟',
    searchTerms: ['redarc', 'circuit board', 'defense', 'electronics']
  },
  {
    id: 'P0043',
    slug: 'video-editing-hardware',
    name: 'Video Editing Hardware',
    category: 'Electronics',
    builtInAustralia: 'Y',
    companies: ['C0037'],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0037')!
    ],
    icon: '📹',
    searchTerms: ['blackmagic', 'camera', 'editing', 'video']
  },
  {
    id: 'P0044',
    slug: 'wi-fi-chips',
    name: 'Wi-Fi Chips',
    category: 'Electronics',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'Companies like Morse Micro design world-leading chips in Sydney, but physical fabrication (wafer manufacturing) occurs in Taiwan.',
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '💻',
    searchTerms: ['morse micro', 'chip', 'semiconductor', 'wifi']
  },
  {
    id: 'P0045',
    slug: 'ev-chargers',
    name: 'EV Chargers',
    category: 'Energy',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'Tritium closed its Brisbane manufacturing plant in late 2023 to consolidate in the USA, marking a significant loss of capability.',
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🔌',
    searchTerms: ['tritium', 'charger', 'ev', 'car charger']
  },
  {
    id: 'P0046',
    slug: 'smartphones',
    name: 'Smartphones',
    category: 'Electronics',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'No mass-market consumer smartphones are manufactured in Australia.',
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '📱',
    searchTerms: ['phone', 'mobile', 'apple', 'samsung']
  },
  {
    id: 'P0047',
    slug: 'reef-safe-sunscreen',
    name: 'Reef-Safe Sunscreen',
    category: 'Consumer Goods',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '☀️',
    searchTerms: ['sunscreen', 'zinc', 'reef safe', 'sunseeker']
  },
  {
    id: 'P0048',
    slug: 'mattresses',
    name: 'Mattresses',
    category: 'Consumer Goods',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🛏️',
    searchTerms: ['mattress', 'bed', 'sleepmaker', 'foam']
  },
  {
    id: 'P0049',
    slug: 'green-steel',
    name: 'Green Steel',
    category: 'Materials',
    builtInAustralia: 'Y',
    companies: ['C0005'],
    articlesLinks: ['L0009'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0005')!
    ],
    icon: '🏗️',
    searchTerms: ['green steel', 'hydrogen', 'whyalla', 'metal']
  },
  {
    id: 'P0050',
    slug: 'quantum-hardware',
    name: 'Quantum Hardware',
    category: 'Electronics',
    builtInAustralia: 'Y',
    companies: ['C0054'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0054')!
    ],
    icon: '⚛️',
    searchTerms: ['quantum', 'sqc', 'computing', 'silicon', 'quantum computing']
  },
  {
    id: 'P0051',
    slug: 'vanadium-electrolyte',
    name: 'Vanadium Electrolyte',
    category: 'Energy',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🔋',
    searchTerms: ['vanadium', 'electrolyte', 'mining', 'battery']
  },
  {
    id: 'P0052',
    slug: 'textiles',
    name: 'Textiles',
    category: 'Consumer Goods',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'Mass-market textile production (t-shirts, denim) has almost entirely ceased; only niche high-value items (e.g. merino wool gear) remain.',
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '👕',
    searchTerms: ['clothing', 'fabric', 'textiles', 'fashion']
  },
  {
    id: 'P0053',
    slug: 'frozen-vegetables',
    name: 'Frozen Vegetables',
    category: 'Food & Beverage',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🥦',
    searchTerms: ['vegetables', 'simplot', 'farming', 'food processing']
  },
  {
    id: 'P0054',
    slug: 'radioisotopes',
    name: 'Radioisotopes',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0052'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0052')!
    ],
    icon: '☢️',
    searchTerms: ['ansto', 'nuclear', 'medicine', 'isotope', 'lucas heights']
  },
  {
    id: 'P0055',
    slug: 'autonomous-subs',
    name: 'Autonomous Subs',
    category: 'Defense',
    builtInAustralia: 'Y',
    companies: ['C0053'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0053')!
    ],
    icon: '🦈',
    searchTerms: ['ghost shark', 'submarine', 'drone', 'anduril', 'underwater', 'uuv']
  },
  {
    id: 'P0056',
    slug: 'rocket-fuel',
    name: 'Rocket Fuel',
    category: 'Space',
    builtInAustralia: 'Y',
    companies: ['C0002'],
    articlesLinks: ['L0005'],
    lastVerified: '25/11/2025',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0002')!
    ],
    icon: '⛽',
    searchTerms: ['fuel', 'propellant', 'black sky', 'oxidizer']
  },
  {
    id: 'P0057',
    slug: 'rare-earth-magnets',
    name: 'Rare Earth Magnets',
    category: 'Materials',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'While Australia mines rare earths (Lynas), the manufacturing of the final permanent magnets largely happens offshore (Japan/China).',
    lastVerified: '25/11/2025',
    manufacturers: [],
    icon: '🧲',
    searchTerms: ['magnets', 'rare earth', 'lynas', 'mining']
  },
  // ========== SHIPBUILDING & MARINE ==========
  {
    id: 'P0058',
    slug: 'high-speed-catamarans',
    name: 'High-Speed Catamarans',
    category: 'Shipbuilding & Marine',
    builtInAustralia: 'Y',
    companies: ['C0038'],
    articlesLinks: ['L0023'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0038')!
    ],
    icon: '⛴️',
    searchTerms: ['catamaran', 'ferry', 'incat', 'fast ferry', 'wave piercing']
  },
  {
    id: 'P0059',
    slug: 'submarines',
    name: 'Submarines',
    category: 'Shipbuilding & Marine',
    builtInAustralia: 'Y',
    companies: ['C0039'],
    articlesLinks: ['L0025'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0039')!
    ],
    icon: '🚢',
    searchTerms: ['submarine', 'collins class', 'asc', 'aukus', 'naval']
  },
  {
    id: 'P0060',
    slug: 'frigates',
    name: 'Frigates (Hunter-class)',
    category: 'Shipbuilding & Marine',
    builtInAustralia: 'Y',
    companies: ['C0039'],
    articlesLinks: ['L0026'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0039')!
    ],
    icon: '🛥️',
    searchTerms: ['frigate', 'hunter class', 'warship', 'bae systems', 'osborne']
  },
  {
    id: 'P0061',
    slug: 'battery-electric-ships',
    name: 'Battery-Electric Ships',
    category: 'Shipbuilding & Marine',
    builtInAustralia: 'Y',
    companies: ['C0038'],
    articlesLinks: ['L0022'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0038')!
    ],
    icon: '🔋',
    searchTerms: ['electric ship', 'battery ferry', 'incat', 'zero emission', 'green shipping']
  },
  {
    id: 'P0076',
    slug: 'aluminium-ferries',
    name: 'Aluminium Ferries',
    category: 'Shipbuilding & Marine',
    builtInAustralia: 'Y',
    companies: ['C0020'],
    articlesLinks: ['L0024'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0020')!
    ],
    icon: '🚢',
    searchTerms: ['ferry', 'aluminium', 'austal', 'passenger vessel', 'henderson']
  },
  // ========== CHEMICALS ==========
  {
    id: 'P0062',
    slug: 'mining-explosives',
    name: 'Mining Explosives',
    category: 'Chemicals',
    builtInAustralia: 'Y',
    companies: ['C0040'],
    articlesLinks: ['L0027'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0040')!
    ],
    icon: '💥',
    searchTerms: ['explosives', 'orica', 'ammonium nitrate', 'blasting', 'mining chemicals']
  },
  {
    id: 'P0063',
    slug: 'fertilizers',
    name: 'Fertilizers',
    category: 'Chemicals',
    builtInAustralia: 'Y',
    companies: ['C0041'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0041')!
    ],
    icon: '🌱',
    searchTerms: ['fertilizer', 'incitec pivot', 'ammonia', 'agriculture', 'urea']
  },
  {
    id: 'P0064',
    slug: 'high-purity-alumina',
    name: 'High-Purity Alumina',
    category: 'Chemicals',
    builtInAustralia: 'Y',
    companies: ['C0042'],
    articlesLinks: ['L0028'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0042')!
    ],
    icon: '💎',
    searchTerms: ['alumina', 'hpa', 'alpha hpa', 'semiconductor', 'led', 'battery materials']
  },
  {
    id: 'P0065',
    slug: 'chlor-alkali-chemicals',
    name: 'Chlor-Alkali Chemicals',
    category: 'Chemicals',
    builtInAustralia: 'Y',
    companies: ['C0043'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0043')!
    ],
    icon: '🧪',
    searchTerms: ['chlorine', 'caustic soda', 'coogee', 'industrial chemicals', 'sodium hydroxide']
  },
  {
    id: 'P0077',
    slug: 'basic-organic-chemicals',
    name: 'Basic Organic Chemicals',
    category: 'Chemicals',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'Qenos, the sole Australian manufacturer of polyethylene and polypropylene feedstocks, closed its Altona and Botany plants in 2024/25 due to uncompetitive energy costs.',
    lastVerified: '24/01/2026',
    manufacturers: [],
    icon: '⚗️',
    searchTerms: ['organic chemicals', 'petrochemicals', 'qenos', 'ethylene', 'propylene']
  },
  // ========== AEROSPACE & AVIATION ==========
  {
    id: 'P0066',
    slug: 'light-aircraft',
    name: 'Light Aircraft',
    category: 'Aerospace & Aviation',
    builtInAustralia: 'Y',
    companies: ['C0044'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0044')!
    ],
    icon: '🛩️',
    searchTerms: ['light aircraft', 'jabiru', 'small plane', 'general aviation', 'kit aircraft']
  },
  {
    id: 'P0067',
    slug: '787-aircraft-components',
    name: '787 Aircraft Components',
    category: 'Aerospace & Aviation',
    builtInAustralia: 'Y',
    companies: ['C0045'],
    articlesLinks: ['L0029'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0045')!
    ],
    icon: '✈️',
    searchTerms: ['boeing', 'dreamliner', 'aircraft parts', 'carbon fibre', 'trailing edge']
  },
  {
    id: 'P0078',
    slug: 'aerospace-composites',
    name: 'Aerospace Composites',
    category: 'Aerospace & Aviation',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [],
    icon: '🔩',
    searchTerms: ['composites', 'carbon fibre', 'aerospace materials', 'acs australia']
  },
  // ========== MEDICAL & BIOTECH (expanded) ==========
  {
    id: 'P0068',
    slug: 'blood-plasma-products',
    name: 'Blood Plasma Products',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0046'],
    articlesLinks: ['L0030'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0046')!
    ],
    icon: '🩸',
    searchTerms: ['plasma', 'csl behring', 'immunoglobulin', 'albumin', 'blood products']
  },
  {
    id: 'P0069',
    slug: 'antivenoms',
    name: 'Antivenoms',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0047'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0047')!
    ],
    icon: '🐍',
    searchTerms: ['antivenom', 'snake bite', 'csl seqirus', 'spider bite', 'venom']
  },
  {
    id: 'P0070',
    slug: 'hospital-sterilization-equipment',
    name: 'Hospital Sterilization Equipment',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0048'],
    articlesLinks: ['L0031'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0048')!
    ],
    icon: '🏥',
    searchTerms: ['sterilization', 'nanosonics', 'trophon', 'hospital', 'disinfection']
  },
  {
    id: 'P0073',
    slug: 'pharmaceutical-opiates',
    name: 'Pharmaceutical Opiates',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0055'],
    articlesLinks: ['L0032'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0055')!
    ],
    icon: '💊',
    searchTerms: ['codeine', 'morphine', 'tasmanian alkaloids', 'poppy', 'opiates']
  },
  {
    id: 'P0075',
    slug: 'bionic-eye',
    name: 'Bionic Eye (Retinal Implants)',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0057'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0057')!
    ],
    icon: '👁️',
    searchTerms: ['bionic eye', 'retinal implant', 'vision', 'blindness', 'bionic vision']
  },
  // ========== AGRICULTURE ==========
  {
    id: 'P0071',
    slug: 'farm-machinery',
    name: 'Farm Machinery (Tillage)',
    category: 'Agriculture',
    builtInAustralia: 'Y',
    companies: ['C0050'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0050')!
    ],
    icon: '🚜',
    searchTerms: ['farm machinery', 'ttq', 'ripper', 'mulcher', 'root cutter', 'tillage']
  },
  {
    id: 'P0072',
    slug: 'farm-implements',
    name: 'Farm Implements',
    category: 'Agriculture',
    builtInAustralia: 'Y',
    companies: ['C0051'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0051')!
    ],
    icon: '🌾',
    searchTerms: ['farm implements', 'k-line', 'speedtiller', 'cultivator', 'agriculture']
  },
  {
    id: 'P0079',
    slug: 'tractors',
    name: 'Tractors',
    category: 'Agriculture',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'No tractors are mass-manufactured in Australia. The market is dominated by John Deere, AGCO (Fendt/Massey Ferguson), CNH (Case/New Holland), and Kubota who import from overseas plants.',
    lastVerified: '24/01/2026',
    manufacturers: [],
    icon: '🚜',
    searchTerms: ['tractor', 'john deere', 'kubota', 'case', 'new holland', 'fendt']
  },
  {
    id: 'P0080',
    slug: 'harvesters',
    name: 'Harvesters',
    category: 'Agriculture',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'Large agricultural harvesters and combine headers are not manufactured in Australia. Major brands (John Deere, CLAAS, Case IH) import from USA, Germany, and Brazil.',
    lastVerified: '24/01/2026',
    manufacturers: [],
    icon: '🌾',
    searchTerms: ['harvester', 'combine', 'header', 'grain', 'claas', 'john deere']
  },
  // ========== TEXTILES & APPAREL ==========
  {
    id: 'P0074',
    slug: 'merino-wool-products',
    name: 'Merino Wool Products',
    category: 'Textiles & Apparel',
    builtInAustralia: 'Y',
    companies: ['C0056'],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0056')!
    ],
    icon: '🧶',
    searchTerms: ['merino', 'wool', 'yarn', 'textile', 'knitwear']
  },
  {
    id: 'P0081',
    slug: 'safety-workwear',
    name: 'Safety/Technical Workwear',
    category: 'Textiles & Apparel',
    builtInAustralia: 'Y',
    companies: [],
    articlesLinks: [],
    lastVerified: '24/01/2026',
    manufacturers: [],
    icon: '🦺',
    searchTerms: ['workwear', 'hi-vis', 'safety clothing', 'industrial', 'protective']
  },
  {
    id: 'P0082',
    slug: 'fast-fashion-clothing',
    name: 'Fast Fashion Clothing',
    category: 'Textiles & Apparel',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'Mass-market clothing manufacturing has almost entirely moved offshore. Imports cover 66.8% of Australian textile demand. Only niche high-value items remain locally made.',
    lastVerified: '24/01/2026',
    manufacturers: [],
    icon: '👕',
    searchTerms: ['clothing', 'fashion', 'apparel', 'garments', 't-shirts', 'jeans']
  },
  // ========== UPDATES TO EXISTING ==========
  {
    id: 'P0083',
    slug: 'q-fever-vaccine',
    name: 'Q Fever Vaccine',
    category: 'Medical & Biotech',
    builtInAustralia: 'Y',
    companies: ['C0047'],
    articlesLinks: ['L0034'],
    lastVerified: '24/01/2026',
    manufacturers: [
      MANUFACTURERS.find(m => m.id === 'C0047')!
    ],
    icon: '💉',
    searchTerms: ['vaccine', 'q fever', 'csl seqirus', 'immunization', 'livestock']
  },
  {
    id: 'P0084',
    slug: 'electric-haul-trucks',
    name: 'Electric Haul Trucks',
    category: 'Machinery & Robotics',
    builtInAustralia: 'N',
    companies: [],
    articlesLinks: [],
    whyNot: 'Electric/battery haul trucks are manufactured by Caterpillar (USA) and Komatsu (Japan). BHP and Rio Tinto are trialing these trucks in Australian mines from 2024-2026, but manufacturing occurs overseas.',
    lastVerified: '24/01/2026',
    manufacturers: [],
    icon: '🔋',
    searchTerms: ['electric truck', 'haul truck', 'mining', 'caterpillar', 'komatsu', 'battery']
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
    product.whyNot?.toLowerCase().includes(searchTerm) ||
    product.manufacturers.some(m => m.name.toLowerCase().includes(searchTerm))
  );
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug);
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
  return ['rockets', 'cars', 'solar panels', 'steel', 'batteries', 'chips'];
}

export function getLinksByProductId(productId: string): Link[] {
  return LINKS.filter(link => link.relatedProductId === productId);
}

export function getManufacturersByProductId(productId: string): Manufacturer[] {
  return MANUFACTURERS.filter(m => m.relatedProductId === productId);
}