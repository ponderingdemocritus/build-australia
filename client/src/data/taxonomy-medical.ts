import type { ProductTaxonomy } from './taxonomy-types';

// Blood Plasma Products (CSL Behring, Broadmeadows, Victoria)
export const BLOOD_PRODUCTS_TAXONOMY: ProductTaxonomy = {
  productId: 'P0068',
  productName: 'Blood Plasma Products',
  items: [
    {
      id: 'BP_PLASMA',
      name: 'Human Blood Plasma',
      level: 'raw_material',
      description: 'Plasma collected from voluntary blood donors',
      builtInAustralia: 'Y',
      australianCapacity: 'Australian Red Cross Lifeblood collects ~700,000 donations annually',
      globalContext: 'Australia has strong voluntary donor system',
      dependencies: [],
      enables: ['BP_CRYO'],
      companies: [],
      articlesLinks: [],
      icon: '🩸',
      searchTerms: ['plasma', 'blood plasma', 'donor plasma', 'source plasma'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_CHEMICALS',
      name: 'Fractionation Chemicals',
      level: 'raw_material',
      description: 'Ethanol, glycine, and other reagents for plasma separation',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some chemicals domestic, pharmaceutical-grade may be imported',
      globalContext: 'Specialized pharmaceutical reagents',
      dependencies: [],
      enables: ['BP_FRACTION'],
      companies: [],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['ethanol', 'reagent', 'fractionation chemical'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_CRYO',
      name: 'Cryoprecipitate',
      level: 'component',
      description: 'Cold-precipitated plasma proteins (clotting factors)',
      builtInAustralia: 'Y',
      australianCapacity: 'Produced at CSL Broadmeadows facility',
      globalContext: 'First step in plasma fractionation process',
      dependencies: ['BP_PLASMA'],
      enables: ['BP_FRACTION'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '❄️',
      searchTerms: ['cryoprecipitate', 'cryo', 'clotting factors'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_FRACTION',
      name: 'Plasma Fractionation',
      level: 'component',
      description: 'Cohn ethanol fractionation process to separate protein fractions',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL Broadmeadows - largest plasma fractionation facility in Southern Hemisphere',
      globalContext: 'Complex manufacturing process requiring specialized facilities',
      dependencies: ['BP_CRYO', 'BP_CHEMICALS'],
      enables: ['BP_IGG', 'BP_ALBUMIN', 'BP_FACTOR8'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '🏭',
      searchTerms: ['fractionation', 'Cohn process', 'plasma processing'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_IGG',
      name: 'Immunoglobulin (IgG)',
      level: 'component',
      description: 'Concentrated antibodies for immune deficiency treatment',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL produces Intragam, Privigen locally',
      globalContext: 'High-value product, global demand exceeds supply',
      dependencies: ['BP_FRACTION'],
      enables: ['FP_PLASMA'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['immunoglobulin', 'IgG', 'IVIG', 'antibodies'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_ALBUMIN',
      name: 'Human Albumin',
      level: 'component',
      description: 'Purified albumin for fluid resuscitation and liver disease',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL Behring produces Albumex',
      globalContext: 'Essential critical care medicine',
      dependencies: ['BP_FRACTION'],
      enables: ['FP_PLASMA'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '💧',
      searchTerms: ['albumin', 'human albumin', 'Albumex'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'BP_FACTOR8',
      name: 'Clotting Factors (Factor VIII/IX)',
      level: 'component',
      description: 'Concentrated clotting factors for haemophilia treatment',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL produces plasma-derived factors, also recombinant',
      globalContext: 'Critical for haemophilia patients',
      dependencies: ['BP_FRACTION'],
      enables: ['FP_PLASMA'],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '🩹',
      searchTerms: ['factor VIII', 'factor IX', 'clotting factor', 'haemophilia'],
      lastVerified: '24/01/2026'
    },
    {
      id: 'FP_PLASMA',
      name: 'Finished Plasma Products',
      level: 'finished_product',
      description: 'Sterile, packaged plasma-derived therapies ready for clinical use',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL Behring Broadmeadows supplies Australian healthcare and exports globally',
      globalContext: "CSL is one of world's largest plasma product manufacturers",
      dependencies: ['BP_IGG', 'BP_ALBUMIN', 'BP_FACTOR8'],
      enables: [],
      companies: ['C0046'],
      articlesLinks: [],
      icon: '💉',
      searchTerms: ['plasma products', 'blood products', 'biologics'],
      lastVerified: '24/01/2026'
    }
  ],
  supplyChains: [
    {
      id: 'BLOOD_MAIN_CHAIN',
      name: 'Plasma Fractionation Chain',
      description: 'Donor plasma to finished plasma products',
      flow: ['BP_PLASMA', 'BP_CRYO', 'BP_FRACTION', 'BP_IGG', 'FP_PLASMA']
    },
    {
      id: 'BLOOD_ALBUMIN_CHAIN',
      name: 'Albumin Production Chain',
      description: 'Plasma to albumin products',
      flow: ['BP_PLASMA', 'BP_CRYO', 'BP_FRACTION', 'BP_ALBUMIN', 'FP_PLASMA']
    },
    {
      id: 'BLOOD_FACTOR_CHAIN',
      name: 'Clotting Factor Chain',
      description: 'Plasma to clotting factors',
      flow: ['BP_PLASMA', 'BP_CRYO', 'BP_FRACTION', 'BP_FACTOR8', 'FP_PLASMA']
    }
  ]
};

// Bionic Ear Implants (Cochlear, Brisbane, Queensland)
export const COCHLEAR_TAXONOMY: ProductTaxonomy = {
  productId: 'P0008',
  productName: 'Bionic Ear Implants',
  items: [
    // Raw Materials
    {
      id: 'CI_TITANIUM',
      name: 'Medical-Grade Titanium',
      level: 'raw_material',
      description: 'Biocompatible titanium for implant housings',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Australia mines titanium minerals, medical-grade processing limited',
      globalContext: 'Critical biocompatible material for implants',
      dependencies: [],
      enables: ['CI_CASING'],
      companies: [],
      articlesLinks: [],
      icon: '🔩',
      searchTerms: ['titanium', 'medical titanium', 'biocompatible metal', 'implant material'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'CI_PLATINUM',
      name: 'Platinum Wire',
      level: 'raw_material',
      description: 'High-purity platinum wire for electrode conductivity',
      builtInAustralia: 'N',
      australianCapacity: 'No domestic platinum refining for medical wire',
      globalContext: 'Essential for electrode conductivity',
      dependencies: [],
      enables: ['CI_ELECTRODE'],
      companies: [],
      articlesLinks: [],
      icon: '⚪',
      searchTerms: ['platinum', 'platinum wire', 'electrode wire', 'precious metal'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'CI_SILICONE',
      name: 'Medical-Grade Silicone',
      level: 'raw_material',
      description: 'Biocompatible silicone for electrode encapsulation',
      builtInAustralia: 'N',
      australianCapacity: 'Imported from specialist medical polymer suppliers',
      globalContext: 'Biocompatible encapsulation material',
      dependencies: [],
      enables: ['CI_ELECTRODE'],
      companies: [],
      articlesLinks: [],
      icon: '🧴',
      searchTerms: ['silicone', 'medical silicone', 'biocompatible polymer', 'encapsulant'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'CI_ELECTRODE',
      name: 'Electrode Array',
      level: 'component',
      description: '22 platinum electrodes for cochlear stimulation',
      builtInAustralia: 'Y',
      australianCapacity: 'Precision-manufactured by Cochlear in Brisbane',
      globalContext: '22 platinum electrodes inserted into cochlea',
      dependencies: ['CI_PLATINUM', 'CI_SILICONE'],
      enables: ['CI_IMPLANT'],
      companies: ['C0012'],
      articlesLinks: [],
      icon: '⚡',
      searchTerms: ['electrode array', 'cochlear electrode', 'platinum electrode', 'neural stimulation'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'CI_CASING',
      name: 'Titanium Implant Casing',
      level: 'component',
      description: 'Hermetically sealed titanium housing for receiver-stimulator',
      builtInAustralia: 'Y',
      australianCapacity: 'Hermetically sealed titanium housing manufactured locally',
      globalContext: 'Houses receiver-stimulator electronics',
      dependencies: ['CI_TITANIUM'],
      enables: ['CI_IMPLANT'],
      companies: ['C0012'],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['titanium casing', 'implant housing', 'hermetic seal', 'receiver casing'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'CI_PROCESSOR',
      name: 'Sound Processor',
      level: 'component',
      description: 'External speech processor worn behind the ear',
      builtInAustralia: 'Y',
      australianCapacity: 'Designed and assembled by Cochlear, some semiconductor components imported',
      globalContext: 'External speech processor worn behind the ear',
      dependencies: [],
      enables: ['CI_IMPLANT'],
      companies: ['C0012'],
      articlesLinks: [],
      icon: '🎧',
      searchTerms: ['sound processor', 'speech processor', 'audio processor', 'hearing processor'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'CI_IMPLANT',
      name: 'Cochlear Implant System (Nucleus)',
      level: 'finished_product',
      description: 'Complete cochlear implant system including implant and external processor',
      builtInAustralia: 'Y',
      australianCapacity: 'Cochlear manufactures in Brisbane and Sydney, >60% global market share',
      globalContext: 'World leader in implantable hearing solutions, exported to 180+ countries',
      dependencies: ['CI_ELECTRODE', 'CI_CASING', 'CI_PROCESSOR'],
      enables: [],
      companies: ['C0012'],
      articlesLinks: ['L0013', 'L0033'],
      icon: '👂',
      searchTerms: ['cochlear implant', 'bionic ear', 'Nucleus', 'hearing implant', 'Cochlear Ltd'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'COCHLEAR_ELECTRODE',
      name: 'Electrode Array Chain',
      description: 'Platinum wire to electrode array to finished implant',
      flow: ['CI_PLATINUM', 'CI_ELECTRODE', 'CI_IMPLANT']
    },
    {
      id: 'COCHLEAR_HOUSING',
      name: 'Implant Housing Chain',
      description: 'Titanium to casing to finished implant',
      flow: ['CI_TITANIUM', 'CI_CASING', 'CI_IMPLANT']
    }
  ]
};

// Vaccine Patches (Vaxxas, Brisbane, Queensland)
export const VACCINE_PATCH_TAXONOMY: ProductTaxonomy = {
  productId: 'P0009',
  productName: 'Vaccine Patches',
  items: [
    // Raw Materials
    {
      id: 'VP_SILICON',
      name: 'Silicon Wafers',
      level: 'raw_material',
      description: 'Silicon wafers used as moulds for microprojection arrays',
      builtInAustralia: 'N',
      australianCapacity: 'No semiconductor wafer production in Australia',
      globalContext: 'Wafers used as moulds for microprojection arrays',
      dependencies: [],
      enables: ['VP_ARRAY'],
      companies: [],
      articlesLinks: [],
      icon: '💿',
      searchTerms: ['silicon wafer', 'semiconductor wafer', 'mould', 'microprojection mould'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'VP_POLYMER',
      name: 'Biocompatible Polymers',
      level: 'raw_material',
      description: 'Dissolving polymer for microprojection tips',
      builtInAustralia: 'N',
      australianCapacity: 'Medical-grade polymers imported',
      globalContext: 'Dissolving polymer for microprojection tips',
      dependencies: [],
      enables: ['VP_ARRAY'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['biocompatible polymer', 'dissolving polymer', 'medical polymer', 'microprojection material'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'VP_ARRAY',
      name: 'Microprojection Array (HD-MAP)',
      level: 'component',
      description: 'High-density microprojection array with 5,000+ projections per cm²',
      builtInAustralia: 'Y',
      australianCapacity: 'Manufactured at Vaxxas Brisbane facility using proprietary dry-coating technology',
      globalContext: '5,000+ microprojections per cm² deliver vaccine to immune cells in skin',
      dependencies: ['VP_SILICON', 'VP_POLYMER'],
      enables: ['VP_PATCH'],
      companies: ['C0013'],
      articlesLinks: [],
      icon: '🔬',
      searchTerms: ['microprojection array', 'HD-MAP', 'microneedle', 'vaccine delivery array'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'VP_COATING',
      name: 'Vaccine Dry-Coating',
      level: 'component',
      description: 'Proprietary dry-coating process eliminating cold chain requirements',
      builtInAustralia: 'Y',
      australianCapacity: 'Proprietary dry-coating process at Vaxxas commercial facility',
      globalContext: 'Eliminates cold chain requirements - vaccines stable at room temperature',
      dependencies: [],
      enables: ['VP_PATCH'],
      companies: ['C0013'],
      articlesLinks: [],
      icon: '💊',
      searchTerms: ['dry coating', 'vaccine coating', 'thermostable vaccine', 'cold chain free'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'VP_APPLICATOR',
      name: 'Applicator Device',
      level: 'component',
      description: 'Spring-loaded applicator for consistent microprojection delivery',
      builtInAustralia: 'Y',
      australianCapacity: 'Spring-loaded applicator designed and assembled in Brisbane',
      globalContext: 'Ensures consistent microprojection skin penetration',
      dependencies: [],
      enables: ['VP_PATCH'],
      companies: ['C0013'],
      articlesLinks: [],
      icon: '🔧',
      searchTerms: ['applicator', 'vaccine applicator', 'patch applicator', 'delivery device'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'VP_PATCH',
      name: 'Needle-Free Vaccine Patch',
      level: 'finished_product',
      description: 'Complete needle-free vaccination system using microprojection technology',
      builtInAustralia: 'Y',
      australianCapacity: 'Vaxxas commercial manufacturing facility in Brisbane operational 2025',
      globalContext: 'World-first needle-free vaccination technology, partnerships with WHO and Merck',
      dependencies: ['VP_ARRAY', 'VP_COATING', 'VP_APPLICATOR'],
      enables: [],
      companies: ['C0013'],
      articlesLinks: ['L0014'],
      icon: '🩹',
      searchTerms: ['vaccine patch', 'needle-free vaccine', 'Vaxxas', 'HD-MAP patch', 'microprojection vaccine'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'VP_MAIN',
      name: 'Microprojection Array Chain',
      description: 'Silicon wafers to microprojection array to finished patch',
      flow: ['VP_SILICON', 'VP_ARRAY', 'VP_PATCH']
    },
    {
      id: 'VP_COATING_CHAIN',
      name: 'Vaccine Coating Chain',
      description: 'Dry-coating to finished patch',
      flow: ['VP_COATING', 'VP_PATCH']
    }
  ]
};

// Radiopharmaceuticals (Telix Pharmaceuticals, Melbourne, Victoria)
export const RADIOPHARM_TAXONOMY: ProductTaxonomy = {
  productId: 'P0010',
  productName: 'Radiopharmaceuticals',
  items: [
    // Raw Materials
    {
      id: 'RP_ISOTOPE',
      name: 'Radioactive Isotopes',
      level: 'raw_material',
      description: 'Medical isotopes including Gallium-68, Lutetium-177, Iodine-131',
      builtInAustralia: 'Y',
      australianCapacity: 'ANSTO produces medical isotopes at Lucas Heights reactor',
      globalContext: 'Key isotopes: Gallium-68, Lutetium-177, Iodine-131',
      dependencies: [],
      enables: ['RP_COMPOUND'],
      companies: [],
      articlesLinks: [],
      icon: '☢️',
      searchTerms: ['radioactive isotope', 'medical isotope', 'Gallium-68', 'Lutetium-177', 'radioisotope'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'RP_TARGETING',
      name: 'Targeting Molecules (PSMA/peptides)',
      level: 'raw_material',
      description: 'Molecules that bind specifically to cancer cell receptors',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some peptide synthesis local, complex molecules may be imported',
      globalContext: 'Bind specifically to cancer cell receptors',
      dependencies: [],
      enables: ['RP_COMPOUND'],
      companies: [],
      articlesLinks: [],
      icon: '🧬',
      searchTerms: ['PSMA', 'targeting molecule', 'peptide', 'cancer targeting', 'radioligand'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'RP_COMPOUND',
      name: 'Radiolabeled Compound',
      level: 'component',
      description: 'Radioactive isotope combined with targeting molecule',
      builtInAustralia: 'Y',
      australianCapacity: 'Telix manufactures Illuccix (Ga-68 PSMA) in Melbourne',
      globalContext: 'Combines radioactive isotope with targeting molecule',
      dependencies: ['RP_ISOTOPE', 'RP_TARGETING'],
      enables: ['RP_PRODUCT'],
      companies: ['C0014'],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['radiolabeled compound', 'radioconjugate', 'Ga-68 PSMA', 'radiopharmaceutical compound'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'RP_QC',
      name: 'Quality Control & Sterile Fill',
      level: 'component',
      description: 'GMP-certified radiopharmaceutical quality and safety testing',
      builtInAustralia: 'Y',
      australianCapacity: 'GMP-certified testing and sterile fill at Telix Melbourne facility',
      globalContext: 'Strict radiopharmaceutical quality and safety testing',
      dependencies: ['RP_COMPOUND'],
      enables: ['RP_PRODUCT'],
      companies: ['C0014'],
      articlesLinks: [],
      icon: '🔬',
      searchTerms: ['quality control', 'sterile fill', 'GMP', 'radiopharmaceutical testing'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'RP_PRODUCT',
      name: 'Radiopharmaceutical Product (Illuccix)',
      level: 'finished_product',
      description: 'FDA-approved radiopharmaceutical for prostate cancer imaging',
      builtInAustralia: 'Y',
      australianCapacity: 'Telix manufactures Illuccix for prostate cancer imaging, FDA-approved, exported to US and globally',
      globalContext: "Telix is one of the world's largest radiopharmaceutical companies",
      dependencies: ['RP_QC'],
      enables: [],
      companies: ['C0014'],
      articlesLinks: [],
      icon: '☢️',
      searchTerms: ['Illuccix', 'radiopharmaceutical', 'Telix', 'prostate cancer imaging', 'PET imaging'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'RP_MAIN',
      name: 'Radiopharmaceutical Production Chain',
      description: 'Radioactive isotopes to finished radiopharmaceutical product',
      flow: ['RP_ISOTOPE', 'RP_COMPOUND', 'RP_QC', 'RP_PRODUCT']
    }
  ]
};

// 3D Printed Implants (Anatomics, Melbourne, Victoria)
export const IMPLANTS_3D_TAXONOMY: ProductTaxonomy = {
  productId: 'P0011',
  productName: '3D Printed Implants',
  items: [
    // Raw Materials
    {
      id: 'TI_POWDER',
      name: 'Titanium Powder (Ti-6Al-4V)',
      level: 'raw_material',
      description: 'Medical-grade titanium alloy powder for additive manufacturing',
      builtInAustralia: 'MIXED',
      australianCapacity: 'CSIRO has titanium powder production capability, some imported',
      globalContext: 'Medical-grade titanium alloy powder for 3D printing',
      dependencies: [],
      enables: ['TI_PRINT'],
      companies: [],
      articlesLinks: [],
      icon: '⚫',
      searchTerms: ['titanium powder', 'Ti-6Al-4V', 'metal powder', '3D printing powder'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'TI_PEEK',
      name: 'PEEK Polymer',
      level: 'raw_material',
      description: 'High-performance biocompatible polymer for implants',
      builtInAustralia: 'N',
      australianCapacity: 'High-performance polymer imported from specialist suppliers',
      globalContext: 'Biocompatible polymer alternative to metal implants',
      dependencies: [],
      enables: ['TI_PRINT'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['PEEK', 'polyether ether ketone', 'biocompatible polymer', 'implant polymer'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'TI_PRINT',
      name: '3D Printed Structure',
      level: 'component',
      description: 'Patient-specific implant structure designed from CT scan data',
      builtInAustralia: 'Y',
      australianCapacity: 'Anatomics uses electron beam melting (EBM) and DMLS at Melbourne facility',
      globalContext: 'Patient-specific implants designed from CT scan data',
      dependencies: ['TI_POWDER', 'TI_PEEK'],
      enables: ['TI_IMPLANT'],
      companies: ['C0015'],
      articlesLinks: [],
      icon: '🖨️',
      searchTerms: ['3D printing', 'additive manufacturing', 'EBM', 'DMLS', 'patient-specific'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'TI_SURFACE',
      name: 'Surface Treatment & Sterilization',
      level: 'component',
      description: 'Post-processing, surface finishing and gamma sterilization',
      builtInAustralia: 'Y',
      australianCapacity: 'Post-processing, surface finishing and gamma sterilization done locally',
      globalContext: 'Critical for biocompatibility and infection prevention',
      dependencies: ['TI_PRINT'],
      enables: ['TI_IMPLANT'],
      companies: ['C0015'],
      articlesLinks: [],
      icon: '✨',
      searchTerms: ['surface treatment', 'sterilization', 'gamma sterilization', 'surface finishing'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'TI_IMPLANT',
      name: 'Patient-Specific 3D Printed Implant',
      level: 'finished_product',
      description: 'Custom implants including ribs, cranial plates, and spinal cages',
      builtInAustralia: 'Y',
      australianCapacity: 'Anatomics designs and manufactures custom implants (ribs, cranial plates, spinal cages) in Melbourne',
      globalContext: 'World pioneer in patient-specific 3D printed titanium implants',
      dependencies: ['TI_SURFACE'],
      enables: [],
      companies: ['C0015'],
      articlesLinks: ['L0021'],
      icon: '🦴',
      searchTerms: ['3D printed implant', 'custom implant', 'Anatomics', 'patient-specific implant', 'titanium implant'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'TI_MAIN',
      name: '3D Printed Implant Chain',
      description: 'Titanium powder to 3D printed structure to finished implant',
      flow: ['TI_POWDER', 'TI_PRINT', 'TI_SURFACE', 'TI_IMPLANT']
    }
  ]
};

// CPAP Machines (ResMed, Sydney, NSW - designs locally, manufactures primarily in Singapore)
export const CPAP_TAXONOMY: ProductTaxonomy = {
  productId: 'P0012',
  productName: 'CPAP Machines',
  items: [
    // Raw Materials
    {
      id: 'CP_PLASTIC',
      name: 'Medical-Grade Plastics',
      level: 'raw_material',
      description: 'ABS and polycarbonate for device housings',
      builtInAustralia: 'N',
      australianCapacity: 'Medical plastics imported, no domestic production since Qenos closure',
      globalContext: 'ABS and polycarbonate for device housings',
      dependencies: [],
      enables: ['CP_HOUSING'],
      companies: [],
      articlesLinks: [],
      icon: '🧴',
      searchTerms: ['medical plastic', 'ABS', 'polycarbonate', 'device housing material'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'CP_SILICONE',
      name: 'Medical Silicone',
      level: 'raw_material',
      description: 'Soft-touch silicone for mask components and seals',
      builtInAustralia: 'N',
      australianCapacity: 'Imported from specialist medical suppliers',
      globalContext: 'Soft-touch mask components and seals',
      dependencies: [],
      enables: ['CP_MASK'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['medical silicone', 'mask silicone', 'soft-touch silicone', 'seal material'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'CP_MOTOR',
      name: 'Brushless DC Motor/Blower',
      level: 'component',
      description: 'Ultra-quiet variable-speed blower motor',
      builtInAustralia: 'N',
      australianCapacity: 'Precision motors imported from Asian suppliers',
      globalContext: 'Ultra-quiet variable-speed blower motors',
      dependencies: [],
      enables: ['CP_DEVICE'],
      companies: [],
      articlesLinks: [],
      icon: '⚙️',
      searchTerms: ['blower motor', 'BLDC motor', 'CPAP motor', 'variable speed motor'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'CP_PCB',
      name: 'Control Electronics/PCB',
      level: 'component',
      description: 'Pressure sensing and auto-titration control electronics',
      builtInAustralia: 'MIXED',
      australianCapacity: 'ResMed designs firmware and algorithms in Sydney, PCB assembly mostly offshore',
      globalContext: 'Pressure sensing, auto-titration algorithms',
      dependencies: [],
      enables: ['CP_DEVICE'],
      companies: [],
      articlesLinks: [],
      icon: '💻',
      searchTerms: ['control PCB', 'CPAP electronics', 'auto-titration', 'pressure control'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'CP_HOUSING',
      name: 'Device Housing',
      level: 'component',
      description: 'Compact, quiet injection-moulded device enclosure',
      builtInAustralia: 'N',
      australianCapacity: 'Injection moulded housings produced at Singapore facility',
      globalContext: 'Compact, quiet enclosure design',
      dependencies: ['CP_PLASTIC'],
      enables: ['CP_DEVICE'],
      companies: [],
      articlesLinks: [],
      icon: '📦',
      searchTerms: ['device housing', 'CPAP housing', 'injection moulding', 'enclosure'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'CP_MASK',
      name: 'Mask & Tubing System',
      level: 'component',
      description: 'Patient interface masks - nasal, full-face, or pillow',
      builtInAustralia: 'N',
      australianCapacity: 'ResMed masks manufactured in Singapore and USA',
      globalContext: 'Patient interface - nasal, full-face, or pillow masks',
      dependencies: ['CP_SILICONE'],
      enables: ['CP_DEVICE'],
      companies: [],
      articlesLinks: [],
      icon: '😷',
      searchTerms: ['CPAP mask', 'nasal mask', 'full-face mask', 'CPAP tubing', 'patient interface'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'CP_DEVICE',
      name: 'CPAP/BiPAP Device',
      level: 'finished_product',
      description: 'Continuous/bilevel positive airway pressure device for sleep apnea',
      builtInAustralia: 'MIXED',
      australianCapacity: 'ResMed headquartered and designs in Sydney, but primary manufacturing in Singapore. Some R&D prototyping local.',
      globalContext: "ResMed is world's second-largest sleep apnea device maker, $40B+ company",
      dependencies: ['CP_MOTOR', 'CP_PCB', 'CP_HOUSING', 'CP_MASK'],
      enables: [],
      companies: [],
      articlesLinks: [],
      icon: '💤',
      searchTerms: ['CPAP', 'BiPAP', 'ResMed', 'sleep apnea device', 'positive airway pressure'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'CP_MAIN',
      name: 'CPAP Housing Chain',
      description: 'Medical plastics to device housing to finished CPAP device',
      flow: ['CP_PLASTIC', 'CP_HOUSING', 'CP_DEVICE']
    },
    {
      id: 'CP_ELECTRONICS',
      name: 'CPAP Electronics Chain',
      description: 'Control electronics to finished CPAP device',
      flow: ['CP_PCB', 'CP_DEVICE']
    }
  ]
};

// Radioisotopes (ANSTO, Lucas Heights, NSW)
export const RADIOISOTOPE_TAXONOMY: ProductTaxonomy = {
  productId: 'P0054',
  productName: 'Radioisotopes',
  items: [
    // Raw Materials
    {
      id: 'RI_URANIUM',
      name: 'Low-Enriched Uranium Targets',
      level: 'raw_material',
      description: 'LEU irradiation targets for Mo-99 production',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Australia has uranium mining but LEU target fabrication involves international supply',
      globalContext: 'Irradiation targets for Mo-99 production',
      dependencies: [],
      enables: ['RI_IRRADIATE'],
      companies: [],
      articlesLinks: [],
      icon: '☢️',
      searchTerms: ['LEU', 'uranium target', 'low-enriched uranium', 'Mo-99 target'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'RI_REACTOR',
      name: 'OPAL Research Reactor',
      level: 'raw_material',
      description: '20MW multipurpose research reactor at Lucas Heights',
      builtInAustralia: 'Y',
      australianCapacity: '20MW OPAL reactor at Lucas Heights, one of world\'s most modern research reactors',
      globalContext: 'Only ~8 reactors globally produce medical isotopes at scale',
      dependencies: [],
      enables: ['RI_IRRADIATE'],
      companies: [],
      articlesLinks: [],
      icon: '🏭',
      searchTerms: ['OPAL reactor', 'research reactor', 'nuclear reactor', 'Lucas Heights'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'RI_IRRADIATE',
      name: 'Irradiated Targets',
      level: 'component',
      description: 'Neutron-irradiated targets containing desired isotopes',
      builtInAustralia: 'Y',
      australianCapacity: 'Targets irradiated in OPAL reactor at Lucas Heights',
      globalContext: 'Neutron irradiation creates desired isotopes',
      dependencies: ['RI_URANIUM', 'RI_REACTOR'],
      enables: ['RI_SEPARATED'],
      companies: ['C0052'],
      articlesLinks: [],
      icon: '⚛️',
      searchTerms: ['irradiated target', 'neutron irradiation', 'target irradiation', 'isotope production'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'RI_SEPARATED',
      name: 'Chemical Separation & Purification',
      level: 'component',
      description: 'Radiochemical extraction and purification in hot cell facilities',
      builtInAustralia: 'Y',
      australianCapacity: 'ANSTO operates hot cell facilities for isotope extraction and purification',
      globalContext: 'Complex radiochemistry in shielded facilities',
      dependencies: ['RI_IRRADIATE'],
      enables: ['RI_ISOTOPE'],
      companies: ['C0052'],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['chemical separation', 'isotope purification', 'hot cell', 'radiochemistry'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'RI_ISOTOPE',
      name: 'Medical & Industrial Radioisotopes',
      level: 'finished_product',
      description: 'Mo-99, Tc-99m generators, I-131, Lu-177 for medical imaging and therapy',
      builtInAustralia: 'Y',
      australianCapacity: 'ANSTO supplies ~25% of Asia-Pacific Mo-99 demand, produces Tc-99m generators, I-131, Lu-177',
      globalContext: 'Critical for 40+ million medical imaging procedures globally each year',
      dependencies: ['RI_SEPARATED'],
      enables: [],
      companies: ['C0052'],
      articlesLinks: [],
      icon: '☢️',
      searchTerms: ['medical radioisotope', 'Mo-99', 'Tc-99m', 'I-131', 'Lu-177', 'ANSTO'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'RI_MAIN',
      name: 'Radioisotope Production Chain',
      description: 'Uranium targets through reactor irradiation to finished radioisotopes',
      flow: ['RI_URANIUM', 'RI_IRRADIATE', 'RI_SEPARATED', 'RI_ISOTOPE']
    }
  ]
};

// Antivenoms (CSL Seqirus, Parkville, Victoria)
export const ANTIVENOM_TAXONOMY: ProductTaxonomy = {
  productId: 'P0069',
  productName: 'Antivenoms',
  items: [
    // Raw Materials
    {
      id: 'AV_VENOM',
      name: 'Snake/Spider Venom',
      level: 'raw_material',
      description: 'Venom milked from captive Australian venomous species',
      builtInAustralia: 'Y',
      australianCapacity: 'Venom milked from captive snakes at Australian Reptile Park and Melbourne Zoo venom program',
      globalContext: "Australia has the world's most venomous snakes - unique venom source",
      dependencies: [],
      enables: ['AV_HYPERIMMUNE'],
      companies: [],
      articlesLinks: [],
      icon: '🐍',
      searchTerms: ['snake venom', 'spider venom', 'venom milking', 'antivenom source'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'AV_HORSE',
      name: 'Horse Plasma (Hyperimmune)',
      level: 'raw_material',
      description: 'Plasma from horses immunized with specific venoms',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL maintains horses immunized with specific venoms',
      globalContext: 'Horses produce antibodies after controlled venom exposure',
      dependencies: [],
      enables: ['AV_HYPERIMMUNE'],
      companies: [],
      articlesLinks: [],
      icon: '🐴',
      searchTerms: ['horse plasma', 'hyperimmune plasma', 'equine plasma', 'immunized horse'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'AV_HYPERIMMUNE',
      name: 'Hyperimmune Plasma',
      level: 'component',
      description: 'Plasma containing high concentration of venom-specific antibodies',
      builtInAustralia: 'Y',
      australianCapacity: 'Collected from immunized horses at CSL facilities',
      globalContext: 'Contains high concentration of venom-specific antibodies',
      dependencies: ['AV_VENOM', 'AV_HORSE'],
      enables: ['AV_PURIFIED'],
      companies: ['C0047'],
      articlesLinks: [],
      icon: '🩸',
      searchTerms: ['hyperimmune plasma', 'venom antibodies', 'antivenom plasma', 'immunoglobulin'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'AV_PURIFIED',
      name: 'Purified Immunoglobulin Fragments',
      level: 'component',
      description: "F(ab')2 fragments for reduced allergic reactions",
      builtInAustralia: 'Y',
      australianCapacity: 'Fractionated and purified at CSL Parkville',
      globalContext: "F(ab')2 fragments for reduced allergic reactions",
      dependencies: ['AV_HYPERIMMUNE'],
      enables: ['AV_PRODUCT'],
      companies: ['C0047'],
      articlesLinks: [],
      icon: '🔬',
      searchTerms: ['immunoglobulin fragments', "F(ab')2", 'purified antibody', 'antivenom purification'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'AV_PRODUCT',
      name: 'Antivenom Product',
      level: 'finished_product',
      description: 'Antivenoms covering all major Australian snake, spider, and marine species',
      builtInAustralia: 'Y',
      australianCapacity: 'CSL Seqirus is the sole manufacturer of Australian antivenoms - covers all major snake, spider, marine species',
      globalContext: 'Only source of Australian-specific antivenoms globally, critical national health asset',
      dependencies: ['AV_PURIFIED'],
      enables: [],
      companies: ['C0047'],
      articlesLinks: [],
      icon: '🐍',
      searchTerms: ['antivenom', 'antivenene', 'snake antivenom', 'spider antivenom', 'CSL antivenom'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'AV_MAIN',
      name: 'Antivenom Production Chain',
      description: 'Venom collection through immunization to finished antivenom',
      flow: ['AV_VENOM', 'AV_HYPERIMMUNE', 'AV_PURIFIED', 'AV_PRODUCT']
    }
  ]
};

// Hospital Sterilization Equipment (Nanosonics, Sydney, NSW)
export const STERILIZATION_TAXONOMY: ProductTaxonomy = {
  productId: 'P0070',
  productName: 'Hospital Sterilization Equipment',
  items: [
    // Raw Materials
    {
      id: 'ST_PLASTIC_MED',
      name: 'Engineering Plastics',
      level: 'raw_material',
      description: 'High-performance medical-grade polymers for device construction',
      builtInAustralia: 'N',
      australianCapacity: 'Medical-grade plastics imported',
      globalContext: 'High-performance polymers for medical devices',
      dependencies: [],
      enables: ['ST_CHAMBER'],
      companies: [],
      articlesLinks: [],
      icon: '🧴',
      searchTerms: ['engineering plastic', 'medical plastic', 'high-performance polymer', 'device material'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'ST_H2O2',
      name: 'Hydrogen Peroxide (Sonozyme)',
      level: 'raw_material',
      description: 'Proprietary non-toxic disinfectant chemistry',
      builtInAustralia: 'Y',
      australianCapacity: 'Proprietary Sonozyme chemistry produced locally',
      globalContext: 'Non-toxic disinfectant for high-level decontamination',
      dependencies: [],
      enables: ['ST_FLUID'],
      companies: [],
      articlesLinks: [],
      icon: '💧',
      searchTerms: ['hydrogen peroxide', 'Sonozyme', 'disinfectant', 'decontamination chemical'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'ST_CHAMBER',
      name: 'Decontamination Chamber',
      level: 'component',
      description: 'Automated enclosed chamber for ultrasound probe processing',
      builtInAustralia: 'Y',
      australianCapacity: 'Designed and manufactured by Nanosonics in Sydney',
      globalContext: 'Automated enclosed chamber for ultrasound probe processing',
      dependencies: ['ST_PLASTIC_MED'],
      enables: ['ST_DEVICE'],
      companies: ['C0048'],
      articlesLinks: [],
      icon: '🛡️',
      searchTerms: ['decontamination chamber', 'processing chamber', 'disinfection chamber', 'Trophon chamber'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'ST_FLUID',
      name: 'Fluid Handling & Chemistry System',
      level: 'component',
      description: 'Controlled chemical delivery system for consistent disinfection',
      builtInAustralia: 'Y',
      australianCapacity: 'Proprietary Sonozyme delivery system designed in Sydney',
      globalContext: 'Controlled chemical delivery for consistent disinfection',
      dependencies: ['ST_H2O2'],
      enables: ['ST_DEVICE'],
      companies: ['C0048'],
      articlesLinks: [],
      icon: '💧',
      searchTerms: ['fluid handling', 'chemistry system', 'Sonozyme delivery', 'chemical delivery'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'ST_CONTROL',
      name: 'Control Electronics & Software',
      level: 'component',
      description: 'Automated cycle management firmware with audit trail',
      builtInAustralia: 'Y',
      australianCapacity: 'Firmware and monitoring systems developed in Sydney',
      globalContext: 'Automated cycle management with audit trail',
      dependencies: [],
      enables: ['ST_DEVICE'],
      companies: ['C0048'],
      articlesLinks: [],
      icon: '💻',
      searchTerms: ['control electronics', 'firmware', 'monitoring software', 'audit trail'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'ST_DEVICE',
      name: 'Trophon Disinfection Device',
      level: 'finished_product',
      description: 'Automated high-level disinfection system for ultrasound probes',
      builtInAustralia: 'Y',
      australianCapacity: 'Nanosonics designs and manufactures Trophon in Sydney, installed in 30,000+ hospitals globally',
      globalContext: "World's leading ultrasound probe high-level disinfection system",
      dependencies: ['ST_CHAMBER', 'ST_FLUID', 'ST_CONTROL'],
      enables: [],
      companies: ['C0048'],
      articlesLinks: ['L0031'],
      icon: '🏥',
      searchTerms: ['Trophon', 'Nanosonics', 'ultrasound disinfection', 'probe disinfection', 'hospital sterilization'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'ST_MAIN',
      name: 'Trophon Device Chain',
      description: 'Engineering plastics to decontamination chamber to finished device',
      flow: ['ST_PLASTIC_MED', 'ST_CHAMBER', 'ST_DEVICE']
    },
    {
      id: 'ST_CHEMISTRY',
      name: 'Trophon Chemistry Chain',
      description: 'Hydrogen peroxide chemistry to fluid system to finished device',
      flow: ['ST_H2O2', 'ST_FLUID', 'ST_DEVICE']
    }
  ]
};

// Pharmaceutical Opiates (Tasmanian Alkaloids, Latrobe, Tasmania)
export const OPIATES_TAXONOMY: ProductTaxonomy = {
  productId: 'P0073',
  productName: 'Pharmaceutical Opiates',
  items: [
    // Raw Materials
    {
      id: 'OP_POPPY',
      name: 'Opium Poppy Straw',
      level: 'raw_material',
      description: 'Dried poppy straw from Tasmanian poppy fields',
      builtInAustralia: 'Y',
      australianCapacity: "Tasmania grows ~50% of world's legal opium poppy crop, ~30,000 hectares",
      globalContext: "Australia (Tasmania) and India are world's primary legal poppy growers",
      dependencies: [],
      enables: ['OP_EXTRACT'],
      companies: [],
      articlesLinks: [],
      icon: '🌺',
      searchTerms: ['opium poppy', 'poppy straw', 'Tasmanian poppy', 'legal poppy crop'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'OP_SOLVENTS',
      name: 'Extraction Solvents',
      level: 'raw_material',
      description: 'Pharmaceutical-grade solvents for alkaloid extraction',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some industrial solvents domestic, pharmaceutical-grade may be imported',
      globalContext: 'Used in alkaloid extraction process',
      dependencies: [],
      enables: ['OP_EXTRACT'],
      companies: [],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['extraction solvent', 'pharmaceutical solvent', 'alkaloid extraction', 'chemical solvent'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'OP_EXTRACT',
      name: 'Crude Alkaloid Extract (CPS)',
      level: 'component',
      description: 'Concentrated poppy straw containing raw codeine, morphine, thebaine',
      builtInAustralia: 'Y',
      australianCapacity: 'Concentrated poppy straw (CPS) processed at Tasmanian Alkaloids Latrobe facility',
      globalContext: 'Contains raw codeine, morphine, thebaine alkaloids',
      dependencies: ['OP_POPPY', 'OP_SOLVENTS'],
      enables: ['OP_PURIFIED'],
      companies: ['C0055'],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['crude alkaloid', 'CPS', 'poppy extract', 'alkaloid extract'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'OP_PURIFIED',
      name: 'Purified Alkaloid Compounds',
      level: 'component',
      description: 'Pharmaceutical-grade codeine, morphine, thebaine, oripavine',
      builtInAustralia: 'Y',
      australianCapacity: 'Refined to pharmaceutical-grade codeine, morphine, thebaine, oripavine at Latrobe',
      globalContext: 'Active pharmaceutical ingredients (APIs) for global drug manufacturers',
      dependencies: ['OP_EXTRACT'],
      enables: ['OP_API'],
      companies: ['C0055'],
      articlesLinks: [],
      icon: '⚗️',
      searchTerms: ['purified alkaloid', 'codeine', 'morphine', 'thebaine', 'oripavine'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'OP_API',
      name: 'Pharmaceutical Opiate APIs',
      level: 'finished_product',
      description: 'Active pharmaceutical ingredients for global pain medication manufacturing',
      builtInAustralia: 'Y',
      australianCapacity: "Tasmanian Alkaloids (Johnson & Johnson subsidiary) supplies ~50% of world's legal opiate raw materials",
      globalContext: 'Critical global supply of codeine, morphine, thebaine for pain medications',
      dependencies: ['OP_PURIFIED'],
      enables: [],
      companies: ['C0055'],
      articlesLinks: ['L0032'],
      icon: '💊',
      searchTerms: ['opiate API', 'pharmaceutical opiate', 'Tasmanian Alkaloids', 'codeine API', 'morphine API'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'OP_MAIN',
      name: 'Opiate Production Chain',
      description: 'Poppy straw to crude extract to purified alkaloids to finished APIs',
      flow: ['OP_POPPY', 'OP_EXTRACT', 'OP_PURIFIED', 'OP_API']
    }
  ]
};

// Bionic Eye (Bionic Vision Technologies, Melbourne, Victoria)
export const BIONIC_EYE_TAXONOMY: ProductTaxonomy = {
  productId: 'P0075',
  productName: 'Bionic Eye',
  items: [
    // Raw Materials
    {
      id: 'BE_PLATINUM',
      name: 'Platinum Electrodes',
      level: 'raw_material',
      description: 'Biocompatible platinum electrode material for neural stimulation',
      builtInAustralia: 'N',
      australianCapacity: 'Precious metal electrodes imported',
      globalContext: 'Biocompatible electrode material for neural stimulation',
      dependencies: [],
      enables: ['BE_ARRAY'],
      companies: [],
      articlesLinks: [],
      icon: '⚪',
      searchTerms: ['platinum electrode', 'biocompatible electrode', 'neural electrode', 'precious metal'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BE_BIOCOMPAT',
      name: 'Biocompatible Encapsulants',
      level: 'raw_material',
      description: 'Hermetic sealing materials for long-term implant survival',
      builtInAustralia: 'N',
      australianCapacity: 'Hermetic sealing materials imported from specialist suppliers',
      globalContext: 'Critical for long-term implant survival',
      dependencies: [],
      enables: ['BE_STIMULATOR'],
      companies: [],
      articlesLinks: [],
      icon: '🧪',
      searchTerms: ['biocompatible encapsulant', 'hermetic seal', 'implant encapsulation', 'biocompatible material'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'BE_ARRAY',
      name: 'Retinal Electrode Array',
      level: 'component',
      description: '44-electrode suprachoroidal array for cortical stimulation',
      builtInAustralia: 'Y',
      australianCapacity: 'Developed by Bionic Vision Technologies with University of Melbourne',
      globalContext: '44-electrode suprachoroidal array for cortical stimulation',
      dependencies: ['BE_PLATINUM'],
      enables: ['BE_SYSTEM'],
      companies: ['C0057'],
      articlesLinks: [],
      icon: '⚡',
      searchTerms: ['retinal electrode', 'electrode array', 'suprachoroidal array', 'retinal prosthesis'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BE_STIMULATOR',
      name: 'Implantable Stimulator',
      level: 'component',
      description: 'Custom ASIC and miniaturized stimulator for chronic implantation',
      builtInAustralia: 'Y',
      australianCapacity: 'Custom ASIC and stimulator designed in Melbourne',
      globalContext: 'Miniaturized electronics for chronic implantation',
      dependencies: ['BE_BIOCOMPAT'],
      enables: ['BE_SYSTEM'],
      companies: ['C0057'],
      articlesLinks: [],
      icon: '💻',
      searchTerms: ['implantable stimulator', 'neural stimulator', 'custom ASIC', 'retinal stimulator'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'BE_CAMERA',
      name: 'External Camera & Processor',
      level: 'component',
      description: 'Vision processing system that captures and converts visual scenes',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Vision processing software developed locally, camera hardware imported',
      globalContext: 'Captures visual scene and converts to electrical stimulation patterns',
      dependencies: [],
      enables: ['BE_SYSTEM'],
      companies: ['C0057'],
      articlesLinks: [],
      icon: '📷',
      searchTerms: ['external camera', 'vision processor', 'image processing', 'visual capture'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'BE_SYSTEM',
      name: 'Bionic Eye System',
      level: 'finished_product',
      description: 'Complete bionic vision system with implant, stimulator, and external processor',
      builtInAustralia: 'Y',
      australianCapacity: 'Bionic Vision Technologies developing in Melbourne, clinical trials underway',
      globalContext: 'One of few bionic eye programs globally, UNSW and University of Melbourne collaboration',
      dependencies: ['BE_ARRAY', 'BE_STIMULATOR', 'BE_CAMERA'],
      enables: [],
      companies: ['C0057'],
      articlesLinks: [],
      icon: '👁️',
      searchTerms: ['bionic eye', 'retinal prosthesis', 'bionic vision', 'artificial vision', 'Bionic Vision Technologies'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'BE_ELECTRODE',
      name: 'Electrode Array Chain',
      description: 'Platinum electrodes to retinal array to finished bionic eye system',
      flow: ['BE_PLATINUM', 'BE_ARRAY', 'BE_SYSTEM']
    },
    {
      id: 'BE_IMPLANT',
      name: 'Implant Stimulator Chain',
      description: 'Biocompatible encapsulants to stimulator to finished bionic eye system',
      flow: ['BE_BIOCOMPAT', 'BE_STIMULATOR', 'BE_SYSTEM']
    }
  ]
};

// Q Fever Vaccine (CSL Seqirus, Parkville, Victoria)
export const Q_FEVER_TAXONOMY: ProductTaxonomy = {
  productId: 'P0083',
  productName: 'Q Fever Vaccine',
  items: [
    // Raw Materials
    {
      id: 'QF_PATHOGEN',
      name: 'Coxiella burnetii (Inactivated)',
      level: 'raw_material',
      description: 'Q fever pathogen cultured and inactivated under biosecurity protocols',
      builtInAustralia: 'Y',
      australianCapacity: 'Q fever pathogen cultured and inactivated at CSL biosecurity facilities',
      globalContext: 'Causative agent of Q fever, primarily an Australian occupational disease',
      dependencies: [],
      enables: ['QF_ANTIGEN'],
      companies: [],
      articlesLinks: [],
      icon: '🦠',
      searchTerms: ['Coxiella burnetii', 'Q fever pathogen', 'inactivated pathogen', 'Q fever organism'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'QF_MEDIA',
      name: 'Cell Culture Growth Media',
      level: 'raw_material',
      description: 'Standard bioprocessing growth media and reagents',
      builtInAustralia: 'MIXED',
      australianCapacity: 'Some media components domestic, specialist reagents imported',
      globalContext: 'Standard bioprocessing inputs',
      dependencies: [],
      enables: ['QF_ANTIGEN'],
      companies: [],
      articlesLinks: [],
      icon: '🧫',
      searchTerms: ['cell culture media', 'growth media', 'bioprocessing media', 'culture reagent'],
      lastVerified: '25/11/2025'
    },
    // Components
    {
      id: 'QF_ANTIGEN',
      name: 'Inactivated Whole-Cell Antigen',
      level: 'component',
      description: 'Formalin-inactivated Coxiella burnetii Phase I organisms',
      builtInAustralia: 'Y',
      australianCapacity: 'Produced at CSL Seqirus Parkville under strict biosafety protocols',
      globalContext: 'Formalin-inactivated Coxiella burnetii Phase I organisms',
      dependencies: ['QF_PATHOGEN', 'QF_MEDIA'],
      enables: ['QF_VACCINE'],
      companies: ['C0047'],
      articlesLinks: [],
      icon: '🔬',
      searchTerms: ['whole-cell antigen', 'inactivated antigen', 'Q fever antigen', 'Phase I antigen'],
      lastVerified: '25/11/2025'
    },
    {
      id: 'QF_FILL',
      name: 'Sterile Formulation & Fill',
      level: 'component',
      description: 'GMP sterile formulation and fill requiring pre-vaccination skin test',
      builtInAustralia: 'Y',
      australianCapacity: 'GMP sterile fill at CSL Seqirus Parkville facility',
      globalContext: 'Requires pre-vaccination skin test (Q-VAX Skin Test)',
      dependencies: ['QF_ANTIGEN'],
      enables: ['QF_VACCINE'],
      companies: ['C0047'],
      articlesLinks: [],
      icon: '💉',
      searchTerms: ['sterile fill', 'GMP formulation', 'vaccine fill', 'aseptic fill'],
      lastVerified: '25/11/2025'
    },
    // Finished Product
    {
      id: 'QF_VACCINE',
      name: 'Q-VAX Vaccine',
      level: 'finished_product',
      description: "World's only commercially available Q fever vaccine",
      builtInAustralia: 'Y',
      australianCapacity: 'CSL Seqirus Parkville is the only manufacturer of a licensed Q fever vaccine in the world',
      globalContext: 'World\'s only commercially available Q fever vaccine - critical for Australian farmers, abattoir workers, veterinarians',
      dependencies: ['QF_FILL'],
      enables: [],
      companies: ['C0047'],
      articlesLinks: ['L0034'],
      icon: '💉',
      searchTerms: ['Q-VAX', 'Q fever vaccine', 'Coxiella vaccine', 'occupational vaccine', 'CSL Seqirus'],
      lastVerified: '25/11/2025'
    }
  ],
  supplyChains: [
    {
      id: 'QF_MAIN',
      name: 'Q Fever Vaccine Production Chain',
      description: 'Pathogen culture to antigen preparation to finished vaccine',
      flow: ['QF_PATHOGEN', 'QF_ANTIGEN', 'QF_FILL', 'QF_VACCINE']
    }
  ]
};
