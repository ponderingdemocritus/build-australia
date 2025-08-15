export interface Invention {
  id: string;
  year: number;
  title: string;
  inventor: string;
  description: string;
  impact: string;
  category: string;
  imageUrl?: string;
}

export const australianInventions: Invention[] = [
  // Aboriginal Technology (Pre-1788)
  {
    id: "didgeridoo",
    year: 1000, // Estimated ancient date
    title: "Didgeridoo",
    inventor: "Aboriginal Australians",
    description: "Wind instrument made by hollowing out eucalyptus branches using termites",
    impact: "World's oldest wind instrument, influencing global music and cultural practices",
    category: "Culture"
  },
  {
    id: "woomera",
    year: 1000, // Estimated ancient date
    title: "Woomera",
    inventor: "Aboriginal Australians",
    description: "Spear-throwing device that adds thrust and accuracy to spear throwing",
    impact: "Increased hunting efficiency and influenced weapon design principles",
    category: "Technology"
  },

  // 19th Century Inventions
  {
    id: "grain-stripper",
    year: 1843,
    title: "Grain Stripper",
    inventor: "John Wrathall Bull",
    description: "First mechanized grain harvesting device that revolutionized agriculture",
    impact: "Dramatically reduced manual labor in grain harvesting and increased efficiency",
    category: "Agriculture"
  },
  {
    id: "refrigerator",
    year: 1856,
    title: "Refrigerator",
    inventor: "James Harrison",
    description: "First practical ice making machine using vapor compression refrigeration",
    impact: "Transformed food storage and distribution globally, enabling modern food industry",
    category: "Technology"
  },
  {
    id: "secret-ballot",
    year: 1856,
    title: "Secret Ballot Voting",
    inventor: "Henry Chapman",
    description: "Voting method with privacy and electoral roll tracking",
    impact: "Ensured democratic integrity and voter privacy, adopted globally as the 'Australian Ballot'",
    category: "Politics"
  },
  {
    id: "australian-rules-football",
    year: 1858,
    title: "Australian Rules Football",
    inventor: "Tom Wills",
    description: "New sport developed to keep cricketers fit during winter",
    impact: "Created unique sport now played professionally with millions of fans",
    category: "Sports"
  },
  {
    id: "underwater-torpedo",
    year: 1874,
    title: "Underwater Torpedo",
    inventor: "Louis Brennan",
    description: "Steerable torpedo controlled by shore-based winding engines",
    impact: "Revolutionary naval warfare technology that influenced military strategy",
    category: "Military"
  },
  {
    id: "stump-jump-plough",
    year: 1876,
    title: "Stump Jump Plough",
    inventor: "Richard & Clarence Bowyer Smith",
    description: "Plough that could jump over stumps and stones",
    impact: "Enabled farming on previously unusable land with obstacles",
    category: "Agriculture"
  },
  {
    id: "mechanical-sheep-shears",
    year: 1877,
    title: "Mechanical Sheep Shearing Clippers",
    inventor: "Frederick York Wolseley",
    description: "First powered shearing device for wool industry",
    impact: "Revolutionized wool production, making Australia a major wool exporter",
    category: "Agriculture"
  },
  {
    id: "electric-drill",
    year: 1889,
    title: "Electric Drill",
    inventor: "Arthur James Arnot",
    description: "First electric drill designed for rock and coal drilling",
    impact: "Transformed mining and construction industries worldwide",
    category: "Technology"
  },
  {
    id: "coolgardie-safe",
    year: 1892,
    title: "Coolgardie Safe",
    inventor: "Arthur Patrick McCormick",
    description: "Evaporative cooling food preservation device",
    impact: "Enabled food preservation in hot climates before electric refrigeration",
    category: "Technology"
  },

  // Early 20th Century (1900-1945)
  {
    id: "notepad",
    year: 1902,
    title: "Notepad",
    inventor: "J.A. Birchall",
    description: "Cut paper sheets in half and glued them to cardboard backing",
    impact: "Became standard office and school supply worldwide",
    category: "Office"
  },
  {
    id: "froth-flotation",
    year: 1903,
    title: "Froth Flotation",
    inventor: "Charles Potter & Guillaume Delprat",
    description: "Mineral separation process using bubbles and chemicals",
    impact: "Revolutionized mining industry and mineral processing globally",
    category: "Mining"
  },
  {
    id: "feature-film",
    year: 1906,
    title: "World's First Feature Film",
    inventor: "Australian filmmakers",
    description: "The Story of the Kelly Gang - first narrative feature-length film",
    impact: "Pioneered cinema as entertainment medium, influencing global film industry",
    category: "Entertainment"
  },
  {
    id: "humespun-pipe",
    year: 1910,
    title: "Humespun Pipe-Making Process",
    inventor: "Walter Hume",
    description: "Method for making strong concrete pipes using spinning technique",
    impact: "Improved water and sewage infrastructure construction worldwide",
    category: "Construction"
  },
  {
    id: "surf-ski",
    year: 1912,
    title: "Surf Ski",
    inventor: "Harry & Jack McLaren",
    description: "Narrow watercraft designed for paddling in surf conditions",
    impact: "Created new water sport and influenced kayak design",
    category: "Sports"
  },
  {
    id: "tank",
    year: 1912,
    title: "Tank (Military Vehicle)",
    inventor: "Lance de Mole",
    description: "Armored fighting vehicle with continuous tracks",
    impact: "Proposed design influenced WWI tank development and modern armored warfare",
    category: "Military"
  },
  {
    id: "automatic-totalisator",
    year: 1913,
    title: "Automatic Totalisator",
    inventor: "Sir George Julius",
    description: "Mechanical calculating machine for horse racing betting",
    impact: "Automated betting systems and influenced early computing development",
    category: "Technology"
  },
  {
    id: "periscope-rifle",
    year: 1915,
    title: "Periscope Rifle",
    inventor: "Lance-Corporal W.C. Beech",
    description: "Rifle with periscope sight for firing from trenches at Gallipoli",
    impact: "Improved soldier safety in trench warfare during WWI",
    category: "Military"
  },
  {
    id: "car-radio",
    year: 1924,
    title: "Car Radio",
    inventor: "Kellys Motors",
    description: "First radio fitted in an Australian automobile",
    impact: "Made car travel more entertaining and informed driving",
    category: "Transportation"
  },
  {
    id: "electronic-pacemaker",
    year: 1928,
    title: "Electronic Pacemaker",
    inventor: "Edgar H. Booth & Mark C. Liddell",
    description: "Electronic device to regulate heartbeat",
    impact: "Saved millions of lives with heart rhythm disorders",
    category: "Medical"
  },
  {
    id: "aerial-ambulance",
    year: 1928,
    title: "Aerial Ambulance (Flying Doctor Service)",
    inventor: "Reverend John Flynn",
    description: "Aircraft-based medical emergency service for remote areas",
    impact: "Model for emergency medical services worldwide, especially in remote regions",
    category: "Medical"
  },
  {
    id: "utility-vehicle",
    year: 1934,
    title: "Coupé Utility (Ute)",
    inventor: "Lewis Bandt",
    description: "Combination passenger and cargo vehicle design",
    impact: "Created entirely new vehicle category now popular worldwide",
    category: "Transportation"
  },
  {
    id: "both-respirator",
    year: 1937,
    title: "Both Respirator",
    inventor: "Edward Both",
    description: "Iron lung device for patients with breathing difficulties",
    impact: "Saved lives during polio epidemics and advanced respiratory medicine",
    category: "Medical"
  },

  // Post-WWII 20th Century (1945-2000)
  {
    id: "computer-music",
    year: 1951,
    title: "Computer Music",
    inventor: "CSIRAC Computer Team",
    description: "First computer-generated music played by CSIRAC computer",
    impact: "Pioneered electronic music and computer-generated sound",
    category: "Technology"
  },
  {
    id: "atomic-absorption-spectrophotometer",
    year: 1952,
    title: "Atomic Absorption Spectrophotometer",
    inventor: "Sir Alan Walsh",
    description: "Instrument for chemical analysis using light absorption",
    impact: "Revolutionized analytical chemistry and quality control in industry",
    category: "Science"
  },
  {
    id: "black-box",
    year: 1958,
    title: "Black Box Flight Recorder",
    inventor: "Dr. David Warren",
    description: "Voice and instrument data recorder for aircraft safety investigation",
    impact: "Makes commercial air travel safer - now mandatory on every commercial aircraft",
    category: "Transportation"
  },
  {
    id: "plastic-spectacle-lenses",
    year: 1960,
    title: "Plastic Spectacle Lenses",
    inventor: "Scientific Optical Laboratories",
    description: "Lightweight plastic lenses replacing heavy glass in eyeglasses",
    impact: "Made eyewear more comfortable and accessible worldwide",
    category: "Medical"
  },
  {
    id: "inflatable-escape-slide",
    year: 1965,
    title: "Inflatable Escape Slide",
    inventor: "Jack Grant (Qantas)",
    description: "Emergency evacuation slide for aircraft",
    impact: "Standard safety equipment on commercial aircraft worldwide",
    category: "Transportation"
  },
  {
    id: "wine-cask",
    year: 1965,
    title: "Wine Cask (Boxed Wine)",
    inventor: "Thomas Angove",
    description: "Innovative wine packaging system with bag-in-box design",
    impact: "Revolutionized wine distribution and made wine more accessible globally",
    category: "Food & Beverage"
  },
  {
    id: "orbital-engine",
    year: 1972,
    title: "Orbital Engine",
    inventor: "Ralph Sarich",
    description: "Highly efficient internal combustion engine design",
    impact: "Influenced modern engine technology and fuel efficiency standards",
    category: "Technology"
  },
  {
    id: "cochlear-implant",
    year: 1979,
    title: "Bionic Ear (Cochlear Implant)",
    inventor: "Professor Graeme Clark",
    description: "Electronic hearing device that stimulates the auditory nerve",
    impact: "Restored hearing to hundreds of thousands of deaf people worldwide",
    category: "Medical"
  },
  {
    id: "dual-flush-toilet",
    year: 1980,
    title: "Dual Flush Toilet",
    inventor: "Bruce Thompson",
    description: "Water-saving toilet design with two flush options",
    impact: "Significantly reduces water consumption in millions of homes globally",
    category: "Environmental"
  },
  {
    id: "polymer-banknotes",
    year: 1988,
    title: "Polymer Bank Notes",
    inventor: "Reserve Bank of Australia & CSIRO",
    description: "First plastic currency notes that are nearly impossible to counterfeit",
    impact: "Adopted by over 30 countries, lasting 10 times longer than paper money",
    category: "Technology"
  },
  {
    id: "wi-fi",
    year: 1992,
    title: "Wi-Fi Technology",
    inventor: "John O'Sullivan & CSIRO Team",
    description: "Wireless internet technology originally developed for radio astronomy",
    impact: "Used by billions of people worldwide, enabling the wireless internet age",
    category: "Technology"
  },
  {
    id: "spray-on-skin",
    year: 1999,
    title: "Spray-on Skin",
    inventor: "Professor Fiona Wood",
    description: "Revolutionary medical treatment that grows new skin cells from small patches",
    impact: "Saves lives of severe burn victims, used in hospitals worldwide",
    category: "Medical"
  },

  // 21st Century Inventions (2000-present)
  {
    id: "blast-glass",
    year: 2003,
    title: "Blast Glass",
    inventor: "Peter Stephinson",
    description: "Explosion-resistant glass for security applications",
    impact: "Enhanced building security and protection against terrorist attacks",
    category: "Security"
  },
  {
    id: "ultrabattery",
    year: 2003,
    title: "UltraBattery",
    inventor: "CSIRO",
    description: "Hybrid energy storage device combining battery and ultracapacitor",
    impact: "Enables more efficient renewable energy storage systems",
    category: "Technology"
  },
  {
    id: "cervical-cancer-vaccine",
    year: 2006,
    title: "Cervical Cancer Vaccine (Gardasil)",
    inventor: "Professor Ian Frazer",
    description: "Vaccine that prevents cervical cancer by protecting against HPV",
    impact: "Approved in over 120 countries, preventing thousands of cancer cases annually",
    category: "Medical"
  },
  {
    id: "robotic-visual-horizon",
    year: 2010,
    title: "Robotic Visual Horizon",
    inventor: "Australian researchers",
    description: "Navigation system inspired by bee brain processing",
    impact: "Advanced autonomous vehicle and drone navigation technology",
    category: "Technology"
  },
  {
    id: "scrubba-wash-bag",
    year: 2010,
    title: "Scrubba Wash Bag",
    inventor: "Australian inventors",
    description: "Portable washing device for travelers and outdoor enthusiasts",
    impact: "Enabled convenient laundry solution for remote travel and camping",
    category: "Consumer"
  },
  {
    id: "anti-hacking-software",
    year: 2011,
    title: "Anti-Hacking Software Kernel (seL4)",
    inventor: "Australian researchers",
    description: "Mathematically proven secure operating system kernel",
    impact: "Enhanced cybersecurity for critical systems worldwide",
    category: "Technology"
  },
  {
    id: "quantum-bit",
    year: 2012,
    title: "Silicon Quantum Bit",
    inventor: "University of New South Wales",
    description: "Quantum bit using a single phosphorus atom in silicon",
    impact: "Advancing quantum computing technology for future breakthroughs",
    category: "Technology"
  },
  {
    id: "hendra-virus-vaccine",
    year: 2012,
    title: "Hendra Virus Vaccine",
    inventor: "CSIRO",
    description: "Vaccine protecting horses and humans from deadly Hendra virus",
    impact: "Prevents zoonotic disease transmission and protects public health",
    category: "Medical"
  },
  {
    id: "stillbirth-blood-test",
    year: 2013,
    title: "Blood Test to Prevent Stillbirth",
    inventor: "Mercy Health",
    description: "Test to predict and prevent stillbirths during pregnancy",
    impact: "Saves babies' lives and reduces maternal trauma worldwide",
    category: "Medical"
  },
  {
    id: "quantum-logic-gate",
    year: 2015,
    title: "Quantum Logic Gate",
    inventor: "Australian quantum researchers",
    description: "Fundamental building block for quantum computers",
    impact: "Advanced quantum computing capabilities and research",
    category: "Technology"
  },
  {
    id: "artificial-surf-pool",
    year: 2016,
    title: "Concentric Artificial Surf Generator Pool",
    inventor: "Australian engineers",
    description: "Technology to create perfect surfing waves in pools",
    impact: "Revolutionized surfing training and brought surfing to inland areas",
    category: "Sports"
  },
  {
    id: "modular-hearing-aid",
    year: 2018,
    title: "Modular Self-Fit Hearing Aid",
    inventor: "Australian inventors",
    description: "User-customizable hearing aid system",
    impact: "Made hearing aids more accessible and affordable globally",
    category: "Medical"
  }
];

export const categories = [
  "All",
  "Agriculture", 
  "Technology", 
  "Medical", 
  "Transportation", 
  "Military", 
  "Politics", 
  "Food & Beverage", 
  "Environmental",
  "Culture",
  "Sports",
  "Office",
  "Mining",
  "Entertainment",
  "Construction",
  "Science",
  "Security",
  "Consumer"
];