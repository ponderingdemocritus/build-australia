export type ChartType =
  | 'line'
  | 'bar'
  | 'area'
  | 'stackedBar'
  | 'pie'
  | 'composed';

export interface ProjectConfig {
  slug: string;
  title: string;
  description: string;
  status: 'Live' | 'Example' | 'Coming Soon';
  group: string;
  path: string;
  features: string[];
  chart?: {
    type: ChartType;
    heading: string;
    subheading?: string;
    xKey?: string;
    yKey?: string;
    series?: { key: string; name: string; color?: string }[];
    data: any[];
    notes?: string[];
  };
}

export const PROJECT_GROUPS: string[] = [
  '🏛️ Government & Politics',
  '🏠 Housing & Cost of Living',
  '💡 Innovation & Industry',
  '🌏 Economy & Society',
  '👩‍👩‍👧 Society & Services',
  '🔧 Infrastructure & Platform',
];

// Helper mini-datasets (faux but plausible)
const lineSeries = (ys: number[], startYear: number) =>
  ys.map((v, i) => ({ year: startYear + i, value: v }));

const stackedSeries = (
  categories: string[],
  rows: { label: string; values: number[] }[],
) =>
  rows.map((row) => {
    const entry: Record<string, number | string> = { label: row.label };
    categories.forEach((cat, i) => (entry[cat] = row.values[i] ?? 0));
    return entry;
  });

export const PROJECTS: ProjectConfig[] = [
  // Existing live project
  {
    slug: 'australian-inventions',
    title: 'Australian Inventions Timeline',
    description:
      "Interactive timeline exploring Australia's greatest innovations from 1843 to present day",
    status: 'Live',
    group: '💡 Innovation & Industry',
    path: '/projects/australian-inventions',
    features: [
      'Innovation density tracking',
      'Interactive hover effects',
      'Category filtering',
      'Historical analysis',
    ],
  },

  // 🏛️ Government & Politics
  {
    slug: 'party-commitment-tracker',
    title: 'Party Commitment Tracker',
    description:
      'Track whether parties/government deliver on public promises across portfolios.',
    status: 'Example',
    group: '🏛️ Government & Politics',
    path: '/projects/party-commitment-tracker',
    features: ['Promise registry', 'Delivery rate over time', 'Portfolio breakdown'],
    chart: {
      type: 'stackedBar',
      heading: 'Promise Delivery by Year',
      subheading: 'Share of promises in each status (faux data)',
      series: [
        { key: 'Delivered', name: 'Delivered', color: '#16a34a' },
        { key: 'InProgress', name: 'In Progress', color: '#60a5fa' },
        { key: 'Broken', name: 'Broken', color: '#ef4444' },
      ],
      data: stackedSeries(
        ['Delivered', 'InProgress', 'Broken'],
        [
          { label: '2021', values: [25, 40, 10] },
          { label: '2022', values: [30, 35, 12] },
          { label: '2023', values: [34, 28, 15] },
          { label: '2024', values: [38, 24, 14] },
        ],
      ),
      notes: ['Definitions: Delivered, In progress, Broken.'],
    },
  },
  {
    slug: 'politician-tracker',
    title: 'Politician Tracker',
    description:
      'Visualise parliamentary votes and alignment with key policy promises.',
    status: 'Example',
    group: '🏛️ Government & Politics',
    path: '/projects/politician-tracker',
    features: ['Vote alignment score', 'Policy clusters', 'Attendance metrics'],
    chart: {
      type: 'bar',
      heading: 'Vote Alignment Score by Month',
      subheading: 'Aggregated alignment vs party platform (faux data)',
      xKey: 'month',
      yKey: 'alignment',
      data: [
        { month: 'Jan', alignment: 82 },
        { month: 'Feb', alignment: 79 },
        { month: 'Mar', alignment: 85 },
        { month: 'Apr', alignment: 81 },
        { month: 'May', alignment: 88 },
        { month: 'Jun', alignment: 90 },
      ],
    },
  },
  {
    slug: 'government-spending-tracker',
    title: 'Government Spending Tracker',
    description:
      'Track major program spend (e.g. HAFF, CEFC) and sector allocations over time.',
    status: 'Example',
    group: '🏛️ Government & Politics',
    path: '/projects/government-spending-tracker',
    features: ['Program time-series', 'Sector shares', 'Budget variance'],
    chart: {
      type: 'area',
      heading: 'Program Spend Over Time',
      xKey: 'year',
      series: [
        { key: 'HAFF', name: 'HAFF', color: '#f59e0b' },
        { key: 'CEFC', name: 'CEFC', color: '#22c55e' },
        { key: 'HealthEdu', name: 'Health & Edu', color: '#3b82f6' },
      ],
      data: [
        { year: 2020, HAFF: 1.2, CEFC: 1.5, HealthEdu: 6.1 },
        { year: 2021, HAFF: 1.5, CEFC: 1.6, HealthEdu: 6.3 },
        { year: 2022, HAFF: 1.7, CEFC: 1.9, HealthEdu: 6.5 },
        { year: 2023, HAFF: 2.0, CEFC: 2.1, HealthEdu: 6.7 },
        { year: 2024, HAFF: 2.2, CEFC: 2.4, HealthEdu: 7.0 },
      ],
    },
  },
  {
    slug: 'corruption-waste-dashboard',
    title: 'Corruption/Waste Dashboard',
    description:
      'Track questionable tenders, procurement risk flags, and pork-barrelling hotspots.',
    status: 'Example',
    group: '🏛️ Government & Politics',
    path: '/projects/corruption-waste-dashboard',
    features: ['Risk heatmap', 'Tender anomalies', 'Region drilldown'],
    chart: {
      type: 'pie',
      heading: 'Tender Risk Categories',
      data: [
        { name: 'Low', value: 58 },
        { name: 'Medium', value: 28 },
        { name: 'High', value: 10 },
        { name: 'Critical', value: 4 },
      ],
      notes: ['Risk scoring is illustrative only.'],
    },
  },
  {
    slug: 'regulation-red-tape-index',
    title: 'Regulation / Red Tape Index',
    description:
      'Measure regulatory complexity and time to compliance, by state and over time.',
    status: 'Example',
    group: '🏛️ Government & Politics',
    path: '/projects/regulation-red-tape-index',
    features: ['Complexity score', 'Compliance time', 'State comparison'],
    chart: {
      type: 'bar',
      heading: 'Average Days to Compliance by State',
      xKey: 'state',
      yKey: 'days',
      data: [
        { state: 'NSW', days: 45 },
        { state: 'VIC', days: 42 },
        { state: 'QLD', days: 39 },
        { state: 'WA', days: 41 },
        { state: 'SA', days: 38 },
        { state: 'TAS', days: 37 },
        { state: 'ACT', days: 36 },
        { state: 'NT', days: 40 },
      ],
    },
  },
  {
    slug: 'government-automation-map',
    title: 'Government Automation Map',
    description:
      'Visualise administrative roles with automation potential and impact.',
    status: 'Example',
    group: '🏛️ Government & Politics',
    path: '/projects/government-automation-map',
    features: ['Role automation score', 'Impact index', 'Function grouping'],
    chart: {
      type: 'bar',
      heading: 'Roles with High Automation Potential',
      xKey: 'role',
      yKey: 'score',
      data: [
        { role: 'Data Entry', score: 86 },
        { role: 'Scheduling', score: 72 },
        { role: 'Claims Processing', score: 68 },
        { role: 'Procurement Ops', score: 61 },
      ],
    },
  },
  {
    slug: 'public-vs-private-jobs-tracker',
    title: 'Public Service vs Private Jobs Tracker',
    description:
      'Track net job creation outside government and public service headcount.',
    status: 'Example',
    group: '🏛️ Government & Politics',
    path: '/projects/public-vs-private-jobs-tracker',
    features: ['Headcount trend', 'Net job creation', 'Sector split'],
    chart: {
      type: 'composed',
      heading: 'Jobs Index (2019=100)',
      data: [
        { year: 2019, Public: 100, Private: 100 },
        { year: 2020, Public: 104, Private: 95 },
        { year: 2021, Public: 107, Private: 101 },
        { year: 2022, Public: 109, Private: 106 },
        { year: 2023, Public: 112, Private: 111 },
        { year: 2024, Public: 115, Private: 116 },
      ],
      series: [
        { key: 'Public', name: 'Public' },
        { key: 'Private', name: 'Private' },
      ],
    },
  },
  {
    slug: 'accountability-index',
    title: 'Accountability Index',
    description:
      'Transparency and accountability scores for state/local/federal governments.',
    status: 'Example',
    group: '🏛️ Government & Politics',
    path: '/projects/accountability-index',
    features: ['Transparency score', 'FOI response time', 'Audit coverage'],
    chart: {
      type: 'bar',
      heading: 'Transparency Score by Level of Government',
      xKey: 'level',
      yKey: 'score',
      data: [
        { level: 'Federal', score: 68 },
        { level: 'State', score: 62 },
        { level: 'Local', score: 55 },
      ],
    },
  },

  // 🏠 Housing & Cost of Living
  {
    slug: 'house-prices-tracker',
    title: 'House Prices Tracker',
    description: 'Local & national price trends with affordability indicators.',
    status: 'Example',
    group: '🏠 Housing & Cost of Living',
    path: '/projects/house-prices-tracker',
    features: ['Median price', 'Price-to-income', 'Regional breakdown'],
    chart: {
      type: 'line',
      heading: 'Median House Price (A$k)',
      xKey: 'year',
      yKey: 'value',
      data: lineSeries([650, 690, 730, 760, 800, 835], 2019),
    },
  },
  {
    slug: 'housing-supply-tracker',
    title: 'Housing Supply Tracker',
    description: 'Approvals, completions, and land availability indicators.',
    status: 'Example',
    group: '🏠 Housing & Cost of Living',
    path: '/projects/housing-supply-tracker',
    features: ['Approvals vs completions', 'Pipeline', 'Land availability'],
    chart: {
      type: 'composed',
      heading: 'Approvals vs Completions (k units)',
      data: [
        { year: 2019, Approvals: 170, Completions: 160 },
        { year: 2020, Approvals: 155, Completions: 150 },
        { year: 2021, Approvals: 165, Completions: 158 },
        { year: 2022, Approvals: 180, Completions: 165 },
        { year: 2023, Approvals: 175, Completions: 168 },
        { year: 2024, Approvals: 185, Completions: 172 },
      ],
      series: [
        { key: 'Approvals', name: 'Approvals' },
        { key: 'Completions', name: 'Completions' },
      ],
    },
  },
  {
    slug: 'how-fast-to-build',
    title: 'How Fast to Build?',
    description: 'Approval time and construction pipeline metrics.',
    status: 'Example',
    group: '🏠 Housing & Cost of Living',
    path: '/projects/how-fast-to-build',
    features: ['Median approval time', 'Build time', 'Backlog index'],
    chart: {
      type: 'bar',
      heading: 'Median Approval Time (days) by State',
      xKey: 'state',
      yKey: 'days',
      data: [
        { state: 'NSW', days: 110 },
        { state: 'VIC', days: 98 },
        { state: 'QLD', days: 92 },
        { state: 'WA', days: 95 },
        { state: 'SA', days: 90 },
        { state: 'TAS', days: 88 },
      ],
    },
  },
  {
    slug: 'cost-comparison-tool',
    title: 'Cost Comparison Tool',
    description:
      'Big Mac-style index for 100m² housing, GP visits, fuel, food, childcare, energy.',
    status: 'Example',
    group: '🏠 Housing & Cost of Living',
    path: '/projects/cost-comparison-tool',
    features: ['Basket index', 'City comparison', 'Category drilldown'],
    chart: {
      type: 'stackedBar',
      heading: 'Basket Cost by City (Index=100)',
      series: [
        { key: 'Housing', name: 'Housing' },
        { key: 'Health', name: 'Health' },
        { key: 'Energy', name: 'Energy' },
        { key: 'Food', name: 'Food' },
        { key: 'Childcare', name: 'Childcare' },
      ],
      data: stackedSeries(
        ['Housing', 'Health', 'Energy', 'Food', 'Childcare'],
        [
          { label: 'Sydney', values: [110, 105, 115, 108, 112] },
          { label: 'Melbourne', values: [102, 103, 107, 101, 104] },
          { label: 'Brisbane', values: [98, 100, 103, 99, 101] },
          { label: 'Perth', values: [96, 98, 101, 97, 99] },
        ],
      ),
    },
  },
  {
    slug: 'cost-of-business-index',
    title: 'Cost of Business Index',
    description: 'Track cost of land, labour, energy, and capital.',
    status: 'Example',
    group: '🏠 Housing & Cost of Living',
    path: '/projects/cost-of-business-index',
    features: ['Input cost index', 'Sector view', 'International compare'],
    chart: {
      type: 'composed',
      heading: 'Input Cost Index (2019=100)',
      data: [
        { year: 2019, Land: 100, Labour: 100, Energy: 100, Capital: 100 },
        { year: 2020, Land: 104, Labour: 102, Energy: 96, Capital: 101 },
        { year: 2021, Land: 108, Labour: 104, Energy: 105, Capital: 103 },
        { year: 2022, Land: 113, Labour: 107, Energy: 116, Capital: 106 },
        { year: 2023, Land: 118, Labour: 110, Energy: 121, Capital: 109 },
        { year: 2024, Land: 122, Labour: 113, Energy: 118, Capital: 111 },
      ],
      series: [
        { key: 'Land', name: 'Land' },
        { key: 'Labour', name: 'Labour' },
        { key: 'Energy', name: 'Energy' },
        { key: 'Capital', name: 'Capital' },
      ],
    },
  },
  {
    slug: 'red-tape-in-construction',
    title: 'Red Tape in Construction',
    description: 'State-by-state housing regulation comparison.',
    status: 'Example',
    group: '🏠 Housing & Cost of Living',
    path: '/projects/red-tape-in-construction',
    features: ['Permit burden index', 'Time to approval', 'Fees & levies'],
    chart: {
      type: 'bar',
      heading: 'Permit Burden Index by State (0-100)',
      xKey: 'state',
      yKey: 'index',
      data: [
        { state: 'NSW', index: 68 },
        { state: 'VIC', index: 62 },
        { state: 'QLD', index: 58 },
        { state: 'WA', index: 60 },
        { state: 'SA', index: 57 },
        { state: 'TAS', index: 55 },
      ],
    },
  },
  

  // 💡 Innovation & Industry (besides inventions)
  {
    slug: 'commercialisation-tracker',
    title: 'Commercialisation Tracker',
    description: "Case studies of 'why didn’t we build this here?' and success rates.",
    status: 'Example',
    group: '💡 Innovation & Industry',
    path: '/projects/commercialisation-tracker',
    features: ['TRL to market', 'Spin-out rate', 'Funding stages'],
    chart: {
      type: 'bar',
      heading: 'University Spin-out Success Rate by Year (%)',
      xKey: 'year',
      yKey: 'rate',
      data: [
        { year: 2020, rate: 12 },
        { year: 2021, rate: 14 },
        { year: 2022, rate: 16 },
        { year: 2023, rate: 15 },
        { year: 2024, rate: 18 },
      ],
    },
  },
  {
    slug: 'sez-simulator',
    title: 'Special Economic Zone (SEZ) Simulator',
    description: 'Model benefits of new industrial zones under different policy settings.',
    status: 'Example',
    group: '💡 Innovation & Industry',
    path: '/projects/sez-simulator',
    features: ['Scenario runs', 'Jobs & GDP impact', 'Policy levers'],
    chart: {
      type: 'composed',
      heading: 'Projected Output Gain by Policy Mix (Index)',
      data: [
        { year: 1, Tax: 100, Infra: 100, Skills: 100 },
        { year: 2, Tax: 104, Infra: 103, Skills: 102 },
        { year: 3, Tax: 108, Infra: 106, Skills: 105 },
        { year: 4, Tax: 112, Infra: 110, Skills: 108 },
        { year: 5, Tax: 115, Infra: 113, Skills: 111 },
      ],
      series: [
        { key: 'Tax', name: 'Tax Incentives' },
        { key: 'Infra', name: 'Infrastructure' },
        { key: 'Skills', name: 'Skills' },
      ],
    },
  },
  {
    slug: 'productivity-dashboard',
    title: 'Productivity Dashboard',
    description: 'Productivity per sector, compared globally.',
    status: 'Example',
    group: '💡 Innovation & Industry',
    path: '/projects/productivity-dashboard',
    features: ['Sector productivity', 'International ranking', 'Trend lines'],
    chart: {
      type: 'line',
      heading: 'Labour Productivity Index by Sector (2019=100)',
      data: [
        { year: 2019, Manufacturing: 100, Services: 100, Mining: 100 },
        { year: 2020, Manufacturing: 98, Services: 102, Mining: 103 },
        { year: 2021, Manufacturing: 101, Services: 104, Mining: 105 },
        { year: 2022, Manufacturing: 103, Services: 106, Mining: 107 },
        { year: 2023, Manufacturing: 104, Services: 108, Mining: 109 },
        { year: 2024, Manufacturing: 106, Services: 110, Mining: 111 },
      ],
      series: [
        { key: 'Manufacturing', name: 'Manufacturing' },
        { key: 'Services', name: 'Services' },
        { key: 'Mining', name: 'Mining' },
      ],
    },
  },
  {
    slug: 'scenario-modelling-tool',
    title: 'Scenario Modelling Tool',
    description: '“What if” simulator for policy/industry changes.',
    status: 'Example',
    group: '💡 Innovation & Industry',
    path: '/projects/scenario-modelling-tool',
    features: ['Policy toggles', 'Outcome ranges', 'Sensitivity analysis'],
    chart: {
      type: 'area',
      heading: 'GDP Delta Under Policy Scenarios (Index)',
      data: [
        { year: 0, Base: 100, Reform: 100 },
        { year: 1, Base: 101, Reform: 102 },
        { year: 2, Base: 102, Reform: 104 },
        { year: 3, Base: 103, Reform: 107 },
        { year: 4, Base: 104, Reform: 110 },
      ],
      series: [
        { key: 'Base', name: 'Base Case' },
        { key: 'Reform', name: 'Reform' },
      ],
    },
  },

  // 🌏 Economy & Society
  {
    slug: 'economic-indicator-dashboard',
    title: 'Economic Indicator Dashboard',
    description: 'Debt, GDP per capita, wages, and inequality indicators.',
    status: 'Example',
    group: '🌏 Economy & Society',
    path: '/projects/economic-indicator-dashboard',
    features: ['Macro trends', 'Cross-metric view', 'Long-run series'],
    chart: {
      type: 'composed',
      heading: 'Key Macro Indicators (Index 2019=100)',
      data: [
        { year: 2019, GDPpc: 100, Wages: 100, Debt: 100 },
        { year: 2020, GDPpc: 97, Wages: 101, Debt: 108 },
        { year: 2021, GDPpc: 101, Wages: 103, Debt: 112 },
        { year: 2022, GDPpc: 103, Wages: 105, Debt: 117 },
        { year: 2023, GDPpc: 104, Wages: 107, Debt: 121 },
        { year: 2024, GDPpc: 106, Wages: 110, Debt: 125 },
      ],
      series: [
        { key: 'GDPpc', name: 'GDP per Capita' },
        { key: 'Wages', name: 'Wages' },
        { key: 'Debt', name: 'Public Debt' },
      ],
    },
  },
  {
    slug: 'life-milestone-tracker',
    title: 'Life Milestone Tracker',
    description: 'Median age for marriage, first home, first child (M/F) over time.',
    status: 'Example',
    group: '🌏 Economy & Society',
    path: '/projects/life-milestone-tracker',
    features: ['Median ages', 'Gender split', 'Trend lines'],
    chart: {
      type: 'line',
      heading: 'Median Age at First Home Purchase',
      data: [
        { year: 2000, Male: 29, Female: 28 },
        { year: 2005, Male: 30, Female: 29 },
        { year: 2010, Male: 31, Female: 30 },
        { year: 2015, Male: 32, Female: 31 },
        { year: 2020, Male: 33, Female: 32 },
        { year: 2024, Male: 34, Female: 33 },
      ],
      series: [
        { key: 'Male', name: 'Male' },
        { key: 'Female', name: 'Female' },
      ],
    },
  },
  {
    slug: 'migration-demographics-tracker',
    title: 'Migration & Demographics Tracker',
    description: 'Skilled vs student vs humanitarian flows.',
    status: 'Example',
    group: '🌏 Economy & Society',
    path: '/projects/migration-demographics-tracker',
    features: ['Visa class mix', 'Totals over time', 'Net migration'],
    chart: {
      type: 'stackedBar',
      heading: 'Visa Arrivals by Category',
      series: [
        { key: 'Skilled', name: 'Skilled' },
        { key: 'Student', name: 'Student' },
        { key: 'Humanitarian', name: 'Humanitarian' },
      ],
      data: stackedSeries(
        ['Skilled', 'Student', 'Humanitarian'],
        [
          { label: '2020', values: [45, 20, 6] },
          { label: '2021', values: [52, 26, 7] },
          { label: '2022', values: [60, 35, 8] },
          { label: '2023', values: [64, 42, 9] },
        ],
      ),
    },
  },
  {
    slug: 'poverty-inequality-tracker',
    title: 'Poverty & Inequality Tracker',
    description: 'Income inequality and poverty rates over time (ACOSS, ABS).',
    status: 'Example',
    group: '🌏 Economy & Society',
    path: '/projects/poverty-inequality-tracker',
    features: ['Gini index', 'Poverty rate', 'Decile trends'],
    chart: {
      type: 'line',
      heading: 'Gini Coefficient (scaled x100)',
      data: [
        { year: 2000, Gini: 31 },
        { year: 2005, Gini: 32 },
        { year: 2010, Gini: 33 },
        { year: 2015, Gini: 33 },
        { year: 2020, Gini: 34 },
        { year: 2024, Gini: 35 },
      ],
      series: [{ key: 'Gini', name: 'Gini' }],
    },
  },
  {
    slug: 'energy-mix-dashboard',
    title: 'Energy Mix Dashboard',
    description: 'Renewables share, prices, stability, and emissions targets.',
    status: 'Example',
    group: '🌏 Economy & Society',
    path: '/projects/energy-mix-dashboard',
    features: ['Generation mix', 'Price index', 'Emissions intensity'],
    chart: {
      type: 'area',
      heading: 'Generation Mix (%)',
      data: [
        { year: 2019, Coal: 60, Gas: 20, Renewables: 20 },
        { year: 2020, Coal: 56, Gas: 21, Renewables: 23 },
        { year: 2021, Coal: 52, Gas: 21, Renewables: 27 },
        { year: 2022, Coal: 47, Gas: 20, Renewables: 33 },
        { year: 2023, Coal: 43, Gas: 19, Renewables: 38 },
        { year: 2024, Coal: 39, Gas: 18, Renewables: 43 },
      ],
      series: [
        { key: 'Coal', name: 'Coal' },
        { key: 'Gas', name: 'Gas' },
        { key: 'Renewables', name: 'Renewables' },
      ],
    },
  },
  {
    slug: 'climate-commitments-tracker',
    title: 'Climate Commitments Tracker',
    description: 'Progress toward RET & net zero targets.',
    status: 'Example',
    group: '🌏 Economy & Society',
    path: '/projects/climate-commitments-tracker',
    features: ['Target vs actual', 'Emissions gap', 'Renewables build'],
    chart: {
      type: 'line',
      heading: 'Emissions Reduction vs Target (Index 2005=100)',
      data: [
        { year: 2005, Actual: 100, Target: 100 },
        { year: 2010, Actual: 96, Target: 95 },
        { year: 2015, Actual: 92, Target: 88 },
        { year: 2020, Actual: 86, Target: 80 },
        { year: 2024, Actual: 81, Target: 74 },
      ],
      series: [
        { key: 'Actual', name: 'Actual' },
        { key: 'Target', name: 'Target' },
      ],
    },
  },

  // 👩‍👩‍👧 Society & Services
  {
    slug: 'health-tracker',
    title: 'Health Tracker',
    description: 'GPs & nurses per capita, hospital beds, wait times.',
    status: 'Example',
    group: '👩‍👩‍👧 Society & Services',
    path: '/projects/health-tracker',
    features: ['Per capita metrics', 'Wait times', 'Capacity'],
    chart: {
      type: 'composed',
      heading: 'GPs and Nurses per 1,000 People',
      data: [
        { year: 2019, GPs: 1.2, Nurses: 12.5 },
        { year: 2020, GPs: 1.25, Nurses: 12.7 },
        { year: 2021, GPs: 1.28, Nurses: 12.9 },
        { year: 2022, GPs: 1.3, Nurses: 13.0 },
        { year: 2023, GPs: 1.32, Nurses: 13.1 },
        { year: 2024, GPs: 1.35, Nurses: 13.3 },
      ],
      series: [
        { key: 'GPs', name: 'GPs' },
        { key: 'Nurses', name: 'Nurses' },
      ],
    },
  },
  {
    slug: 'education-tracker',
    title: 'Education Tracker',
    description: 'Teachers per capita, student outcomes, dropout rates.',
    status: 'Example',
    group: '👩‍👩‍👧 Society & Services',
    path: '/projects/education-tracker',
    features: ['Teacher density', 'Outcomes', 'Retention'],
    chart: {
      type: 'line',
      heading: 'Year 12 Completion Rate (%)',
      data: [
        { year: 2015, Rate: 78 },
        { year: 2017, Rate: 80 },
        { year: 2019, Rate: 82 },
        { year: 2021, Rate: 83 },
        { year: 2023, Rate: 85 },
      ],
      series: [{ key: 'Rate', name: 'Completion Rate' }],
    },
  },
  {
    slug: 'childcare-tracker',
    title: 'Childcare Tracker',
    description: 'Availability, affordability, and access indicators.',
    status: 'Example',
    group: '👩‍👩‍👧 Society & Services',
    path: '/projects/childcare-tracker',
    features: ['Places per child', 'Cost per day', 'Access index'],
    chart: {
      type: 'bar',
      heading: 'Average Daily Childcare Cost (A$)',
      xKey: 'state',
      yKey: 'cost',
      data: [
        { state: 'NSW', cost: 130 },
        { state: 'VIC', cost: 125 },
        { state: 'QLD', cost: 118 },
        { state: 'WA', cost: 115 },
        { state: 'SA', cost: 112 },
        { state: 'TAS', cost: 110 },
      ],
    },
  },
  {
    slug: 'youth-preparation-index',
    title: 'Youth Preparation Index',
    description: 'Skills readiness of youth for future jobs.',
    status: 'Example',
    group: '👩‍👩‍👧 Society & Services',
    path: '/projects/youth-preparation-index',
    features: ['Skills index', 'Digital literacy', 'Pathways'],
    chart: {
      type: 'stackedBar',
      heading: 'Youth Skills Readiness by Domain',
      series: [
        { key: 'Digital', name: 'Digital' },
        { key: 'Numeracy', name: 'Numeracy' },
        { key: 'Literacy', name: 'Literacy' },
      ],
      data: stackedSeries(
        ['Digital', 'Numeracy', 'Literacy'],
        [
          { label: 'Yr9', values: [65, 70, 72] },
          { label: 'Yr10', values: [68, 72, 74] },
          { label: 'Yr11', values: [71, 74, 76] },
          { label: 'Yr12', values: [74, 76, 78] },
        ],
      ),
    },
  },

  // 🔧 Infrastructure & Platform
  {
    slug: 'data-warehouse-api',
    title: 'Data Warehouse/API',
    description:
      'Open data infrastructure for researchers, startups, and journalists.',
    status: 'Example',
    group: '🔧 Infrastructure & Platform',
    path: '/projects/data-warehouse-api',
    features: ['Dataset catalog', 'API uptime', 'Access tokens'],
    chart: {
      type: 'line',
      heading: 'Datasets Published Over Time',
      data: [
        { year: 2020, Datasets: 20 },
        { year: 2021, Datasets: 35 },
        { year: 2022, Datasets: 55 },
        { year: 2023, Datasets: 80 },
        { year: 2024, Datasets: 120 },
      ],
      series: [{ key: 'Datasets', name: 'Datasets' }],
    },
  },
  {
    slug: 'open-government-tools',
    title: 'Open Government Tools',
    description:
      'Integrations with RightToKnow, tender data, ABS, ACOSS, and more.',
    status: 'Example',
    group: '🔧 Infrastructure & Platform',
    path: '/projects/open-government-tools',
    features: ['Integrations coverage', 'Sync status', 'Usage metrics'],
    chart: {
      type: 'bar',
      heading: 'Integration Coverage (%)',
      xKey: 'system',
      yKey: 'coverage',
      data: [
        { system: 'RightToKnow', coverage: 85 },
        { system: 'Tenders', coverage: 72 },
        { system: 'ABS', coverage: 90 },
        { system: 'ACOSS', coverage: 66 },
      ],
    },
  },
  {
    slug: 'public-visualisation-hub',
    title: 'Public Visualisation Hub',
    description: 'One-stop portal for Build Australia dashboards and charts.',
    status: 'Example',
    group: '🔧 Infrastructure & Platform',
    path: '/projects/public-visualisation-hub',
    features: ['Gallery', 'Embeds', 'Shareable links'],
    chart: {
      type: 'pie',
      heading: 'Chart Types in Gallery',
      data: [
        { name: 'Line', value: 34 },
        { name: 'Bar', value: 28 },
        { name: 'Area', value: 16 },
        { name: 'Pie', value: 12 },
        { name: 'Maps', value: 10 },
      ],
    },
  },
];

export const PROJECTS_BY_GROUP: Record<string, ProjectConfig[]> = PROJECT_GROUPS.reduce(
  (acc, group) => ({
    ...acc,
    [group]: PROJECTS.filter((p) => p.group === group),
  }),
  {} as Record<string, ProjectConfig[]>,
);

export const PROJECTS_BY_SLUG: Record<string, ProjectConfig> = PROJECTS.reduce(
  (acc, p) => ({ ...acc, [p.slug]: p }),
  {} as Record<string, ProjectConfig>,
);


