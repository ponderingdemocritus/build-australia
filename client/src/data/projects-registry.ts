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
  image?: string;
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
  // Existing live project - hidden for now
  // {
  //   slug: 'australian-inventions',
  //   title: 'Australian Inventions Timeline',
  //   description:
  //     "Interactive timeline exploring Australia's greatest innovations from 1843 to present day",
  //   status: 'Live',
  //   group: '💡 Innovation & Industry',
  //   path: '/projects/australian-inventions',
  //   features: [
  //     'Innovation density tracking',
  //     'Interactive hover effects',
  //     'Category filtering',
  //     'Historical analysis',
  //   ],
  // },
  {
    slug: 'what-can-australia-build',
    title: 'What Can Australia Build?',
    description: 'A searchable database tool that lets people discover what goods are manufactured in Australia, with manufacturer links and context.',
    status: 'Live',
    group: '💡 Innovation & Industry',
    path: '/projects/what-can-australia-build',
    image: '/what-can-australia-build-cover.jpg',
    features: [
      'Product search functionality',
      'Australian manufacturer database',
      'Built-in-Australia status tracking',
      'Search logging for unlisted products',
      'Browsable database with filters',
    ],
  },
  {
    slug: 'stock-tracker',
    title: 'ASX Stock Tracker',
    description: 'Live tracker for 50 ASX-listed small-cap companies building sovereign capability across defence, manufacturing, energy, agtech, and infrastructure.',
    status: 'Live',
    group: '💡 Innovation & Industry',
    path: '/projects/stock-tracker',
    image: '/asx-share-tracker-cover.jpg',
    features: [
      'Live ASX price data via Markit API',
      '1-month sparkline charts via Yahoo Finance',
      'Filter by sector and search by ticker/name',
      'Grid and table view modes',
      'Market summary statistics',
    ],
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


