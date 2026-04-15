// Build Australia Stock Tracker — Company data & sector metadata

export interface TrackerCompany {
  ticker: string;
  name: string;
  sector: SectorKey;
  desc: string;
  delisted?: boolean;
}

export type SectorKey = 'defence' | 'hitech' | 'energy' | 'agtech' | 'infra';

export interface SectorMeta {
  label: string;
  shortLabel: string;
  color: string;       // Tailwind-friendly color token
  bgClass: string;     // Badge background class
  textClass: string;   // Badge text class
  sparkColor: string;  // Hex for SVG sparkline stroke
}

export const SECTOR_META: Record<SectorKey, SectorMeta> = {
  defence: {
    label: 'Defence, Aerospace & Sovereign Security',
    shortLabel: 'Defence',
    color: 'coast',
    bgClass: 'bg-coast/10',
    textClass: 'text-coast',
    sparkColor: '#417CE5',
  },
  hitech: {
    label: 'High-Tech Manufacturing & Advanced Materials',
    shortLabel: 'Hi-Tech Mfg',
    color: 'clay',
    bgClass: 'bg-clay/10',
    textClass: 'text-clay',
    sparkColor: '#F45141',
  },
  energy: {
    label: 'New Energy Tech & Cleantech',
    shortLabel: 'Clean Energy',
    color: 'gumleaf',
    bgClass: 'bg-gumleaf/10',
    textClass: 'text-[#45a832]',
    sparkColor: '#68D34D',
  },
  agtech: {
    label: 'AgTech, Food Security & Biologicals',
    shortLabel: 'AgTech',
    color: 'bush',
    bgClass: 'bg-bush/10',
    textClass: 'text-[#8a8438]',
    sparkColor: '#ADA446',
  },
  infra: {
    label: 'Infrastructure, Resource Tech & Sovereign Capability',
    shortLabel: 'Infrastructure',
    color: 'wattle',
    bgClass: 'bg-wattle/10',
    textClass: 'text-[#b5a230]',
    sparkColor: '#DFCB5A',
  },
};

export const SECTOR_ORDER: SectorKey[] = ['defence', 'hitech', 'energy', 'agtech', 'infra'];

export const COMPANIES: TrackerCompany[] = [
  // Defence, Aerospace & Sovereign Security
  { ticker: 'DRO', name: 'DroneShield', sector: 'defence', desc: 'AI-driven counter-drone hardware and electronic warfare systems. Global leader in drone detection and defeat.' },
  { ticker: 'EOS', name: 'Electro Optic Systems', sector: 'defence', desc: 'Advanced laser technology, remote weapon systems, and space domain awareness for defence and space.' },
  { ticker: 'BIS', name: 'Bisalloy Steel Group', sector: 'defence', desc: "Australia's only manufacturer of high-tensile, armour-grade performance steel for naval and defence." },
  { ticker: 'QHL', name: 'Quickstep Holdings', sector: 'defence', desc: "Australia's largest independent aerospace composites manufacturer — producing advanced carbon fibre structural components for the F-35 Joint Strike Fighter program." },
  { ticker: 'OEC', name: 'Orbital Corporation', sector: 'defence', desc: 'Heavy-fuel propulsion systems for tactical unmanned aerial vehicles (UAVs).' },
  { ticker: 'AR9', name: 'archTIS', sector: 'defence', desc: 'Zero-trust data-centric security SaaS for defence and intelligence agencies.' },
  { ticker: 'AVA', name: 'AVA Risk Group', sector: 'defence', desc: 'Fibre-optic perimeter intrusion detection and advanced security hardware.' },
  { ticker: 'SEN', name: 'Senetas', sector: 'defence', desc: 'High-assurance, quantum-resistant encryption hardware for governments and militaries.' },
  { ticker: 'DUR', name: 'Duratec', sector: 'defence', desc: 'Specialized engineering, construction, and remediation for critical defence and maritime infrastructure.' },
  { ticker: 'ASB', name: 'Austal', sector: 'defence', desc: 'Sovereign shipbuilder constructing vessels for the Royal Australian Navy and US Navy.' },

  // High-Tech Manufacturing & Advanced Materials
  { ticker: 'FBR', name: 'FBR Ltd', sector: 'hitech', desc: 'Creators of "Hadrian X", an autonomous robotic bricklaying machine disrupting global construction.' },
  { ticker: 'TTT', name: 'Titomic', sector: 'hitech', desc: 'Kinetic fusion cold-spray 3D printing of titanium and specialty metals for aerospace and defence.' },
  { ticker: '3DA', name: 'Amaero International', sector: 'hitech', desc: 'Titanium, copper, and specialty alloy powder manufacturing for 3D printing and advanced manufacturing.' },
  { ticker: 'NVX', name: 'Novonix', sector: 'hitech', desc: 'Advanced battery testing hardware and onshore manufacturing of high-performance synthetic graphite.' },
  { ticker: 'SLX', name: 'Silex Systems', sector: 'hitech', desc: 'Laser isotope separation for uranium enrichment and silicon for nuclear and quantum computing.' },
  { ticker: 'LIT', name: 'Lithium Australia', sector: 'hitech', desc: 'Battery metal recovery from waste and onshore lithium ferro phosphate cathode manufacturing.' },
  { ticker: 'RNU', name: 'Renascor Resources', sector: 'hitech', desc: 'Vertically integrated mine-to-manufacture purified spherical graphite for EV batteries in SA.' },
  { ticker: 'EGR', name: 'EcoGraf', sector: 'hitech', desc: 'Proprietary eco-friendly graphite purification for lithium-ion batteries without hydrofluoric acid.' },
  { ticker: 'PWH', name: 'PWR Holdings', sector: 'hitech', desc: 'Global leader in advanced cooling technology for aerospace, defence, and motorsports.' },
  { ticker: 'SMN', name: 'Structural Monitoring Systems', sector: 'hitech', desc: 'Comparative Vacuum Monitoring sensors detecting structural fatigue in aircraft.' },

  // New Energy Tech & Cleantech
  { ticker: 'HZR', name: 'Hazer Group', sector: 'energy', desc: 'Novel process converting natural gas into low-emission hydrogen and synthetic graphite.' },
  { ticker: '14D', name: '1414 Degrees', sector: 'energy', desc: 'High-temperature thermal energy storage using molten silicon for grid stabilization.' },
  { ticker: 'BOE', name: 'Boss Energy', sector: 'energy', desc: 'Sovereign uranium production using advanced in-situ recovery technology at the Honeymoon mine in South Australia — critical fuel for nuclear energy transition.' },
  { ticker: 'DEL', name: 'Delorean Corporation', sector: 'energy', desc: 'Bioenergy infrastructure turning organic waste into renewable gas and electricity.' },
  { ticker: 'LGI', name: 'LGI Limited', sector: 'energy', desc: 'Landfill biogas recovery converted into dispatchable, renewable electricity.' },
  { ticker: 'KPO', name: 'Kalina Power', sector: 'energy', desc: 'Proprietary thermodynamics technology converting industrial waste heat into zero-emission power.' },
  { ticker: 'PHO', name: 'Phoslock Environmental Technologies', sector: 'energy', desc: 'Patented water treatment products stripping phosphorus from water to prevent toxic algae blooms.' },
  { ticker: 'ECT', name: 'Environmental Clean Technologies', sector: 'energy', desc: 'Technologies to upgrade low-rank coals and produce low-emission hydrogen and agricultural chars.' },
  { ticker: 'PRL', name: 'Province Resources', sector: 'energy', desc: 'Large-scale green hydrogen projects utilizing wind and solar in regional Australia.' },
  { ticker: 'IPG', name: 'IPD Group', sector: 'energy', desc: 'Electrical infrastructure, power distribution technology, and EV charging hardware.' },

  // AgTech, Food Security & Biologicals
  { ticker: 'WOA', name: 'Wide Open Agriculture', sector: 'agtech', desc: "Australia's leading regenerative food and farming company — soil health and plant-based protein." },
  { ticker: 'RIC', name: 'Ridley Corporation', sector: 'agtech', desc: "Australia's largest commercial provider of high-tech animal nutrition and feed solutions." },
  { ticker: 'CLV', name: 'Clover Corporation', sector: 'agtech', desc: 'Advanced microencapsulation technology refining omega-3 oils for global food and infant formula.' },
  { ticker: 'CBO', name: 'Cobram Estate Olives', sector: 'agtech', desc: 'Highly mechanized, vertically integrated olive farming and milling — precision agriculture pioneer.' },
  { ticker: 'AMN', name: 'Agrimin', sector: 'agtech', desc: 'Massive onshore Sulphate of Potash fertilizer project securing domestic agricultural inputs.' },
  { ticker: 'BCI', name: 'BCI Minerals', sector: 'agtech', desc: 'World-class solar salt and potash project for agriculture and chemical manufacturing inputs.' },
  { ticker: 'SHV', name: 'Select Harvests', sector: 'agtech', desc: "One of the world's largest vertically integrated almond producers with water-efficiency tech." },
  { ticker: 'NUF', name: 'Nufarm', sector: 'agtech', desc: 'Global crop protection and seed technology company — developing novel herbicides, biological crop solutions, and genetically engineered omega-3 canola from Melbourne.' },
  { ticker: 'PFT', name: 'Pure Foods Tasmania', sector: 'agtech', desc: 'Value-add food manufacturing driving premium Tasmanian agricultural products to global markets.' },
  { ticker: 'BUB', name: 'Bubs Australia', sector: 'agtech', desc: 'Sovereign infant nutrition through a vertically integrated goat dairy supply chain.' },

  // Infrastructure, Resource Tech & Sovereign Capability
  { ticker: 'IMD', name: 'Imdex', sector: 'infra', desc: 'Advanced IoT mining sensors, drilling optimization fluids, and real-time data software.' },
  { ticker: 'DUG', name: 'DUG Technology', sector: 'infra', desc: 'High-performance computing and supercomputing infrastructure for seismic imaging, reservoir modelling, and resource exploration — built and operated from Perth.' },
  { ticker: '3DP', name: 'Pointerra', sector: 'infra', desc: 'Cloud-based 3D point-cloud processing to map utility networks and physical infrastructure.' },
  { ticker: 'SPZ', name: 'Smart Parking', sector: 'infra', desc: 'Smart city IoT parking bay sensors and management software.' },
  { ticker: 'SRG', name: 'SRG Global', sector: 'infra', desc: 'Engineering-led construction and maintenance for dams, bridges, and mine sites.' },
  { ticker: 'PRN', name: 'Perenti', sector: 'infra', desc: 'Global mining services investing heavily in automation and data-driven fleet optimization.' },
  { ticker: 'SSM', name: 'Service Stream', sector: 'infra', desc: 'Designs, constructs, and maintains telecoms, water, and power infrastructure networks.' },
  { ticker: 'MAQ', name: 'Macquarie Technology Group', sector: 'infra', desc: 'Sovereign cyber-secured data centres and sovereign cloud for government and enterprise.' },
  { ticker: 'NXT', name: 'NextDC', sector: 'infra', desc: "Foundational Tier IV data centre infrastructure powering Australia's AI and cloud transition." },
  { ticker: 'PNV', name: 'PolyNovo', sector: 'infra', desc: 'Patented biodegradable polymer for major tissue repair and burn reconstruction — global med-tech.' },
];
