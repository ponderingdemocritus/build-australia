import { getCollection, type CollectionEntry } from 'astro:content';
import {
  getLinksByProductId,
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type Link,
  type Product,
} from '../../data/australia-build-database';
import {
  ALL_TAXONOMIES,
  DATABASE_STATS,
  getTaxonomyItemsByLevel,
} from '../../data/taxonomy-structure';
import {
  CROSS_PRODUCT_DEPENDENCIES,
  PRODUCT_INDEPENDENCE_SCORES,
  SUPPLY_CHAIN_STATISTICS,
} from '../../data/cross-product-relationships';
import { PROJECTS } from '../../data/projects-registry';
import {
  CONTACT_EMAIL,
  STATIC_LLM_PAGES,
  STORE_COPY,
} from '../../data/site-copy';
import { PRODUCTS_QUERY, normalizeProducts, shopifyFetch } from '../shopify';
import type { ShopifyConnection, ShopifyProduct } from '../shopify/types';
import { siteUrl } from '../site';
import {
  bullet,
  bullets,
  formatDate,
  h,
  joinDocument,
  markdownLink,
  paragraphs,
  section,
  statusLabel,
  stripUnsafeHtml,
} from './markdown';

type EssayEntry = CollectionEntry<'essays'>;

type ProductsResponse = {
  products: ShopifyConnection<any>;
};

const cleanTitle = (title: string) => title.replace(/^\[PLACEHOLDER\]\s*/, '');

const sortEssays = (essays: EssayEntry[]) =>
  [...essays].sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
  );

const renderPage = (page: (typeof STATIC_LLM_PAGES)[number]) => {
  const body = page.sections.map((entry) => {
    const parts = [
      h(3, entry.heading),
      entry.body ? paragraphs(entry.body) : '',
      entry.bullets ? bullets(entry.bullets) : '',
    ];
    return parts.filter(Boolean).join('\n\n');
  });

  return section(2, page.title, [
    markdownLink('Canonical URL', page.url),
    page.description,
    ...body,
  ]);
};

export const buildEssayMarkdown = (essay: EssayEntry) =>
  section(2, `Essay: ${cleanTitle(essay.data.title)}`, [
    markdownLink('Canonical URL', siteUrl(`/essays/${essay.id}`)),
    `Author: ${essay.data.author}`,
    `Published: ${formatDate(essay.data.date)}`,
    `Tag: ${essay.data.tag}`,
    essay.data.description,
    stripUnsafeHtml(essay.body),
  ]);

const productStatusSummary = (product: Product) => `Status: ${statusLabel(product.builtInAustralia)}`;

const sourceSummary = (link: Link) =>
  `${link.type}: ${markdownLink(link.title, link.url, link.note)}`;

export const buildProductMarkdown = (product: Product) => {
  const links = getLinksByProductId(product.id);
  const taxonomy = ALL_TAXONOMIES.find((entry) => entry.productId === product.id);

  const manufacturers = product.manufacturers.map((manufacturer) => {
    const location = manufacturer.location ? ` (${manufacturer.location})` : '';
    return `${markdownLink(manufacturer.name, manufacturer.website)}${location}`;
  });

  const body = [
    markdownLink(
      'Canonical URL',
      siteUrl(`/projects/what-can-australia-build/product/${product.slug}`),
    ),
    productStatusSummary(product),
    `Category: ${product.category}`,
    `Last verified: ${formatDate(product.lastVerified)}`,
    product.whyNot ? `Context: ${product.whyNot}` : '',
    manufacturers.length > 0 ? ['Manufacturers:', bullets(manufacturers)].join('\n\n') : '',
    links.length > 0 ? ['Source links:', bullets(links.map(sourceSummary))].join('\n\n') : '',
    taxonomy ? buildTaxonomyMarkdown(taxonomy, 3) : '',
  ];

  return section(2, `Product: ${product.name}`, body);
};

export const buildTaxonomyMarkdown = (
  taxonomy: (typeof ALL_TAXONOMIES)[number],
  headingLevel = 2,
) => {
  const rawMaterials = getTaxonomyItemsByLevel(taxonomy, 'raw_material');
  const components = getTaxonomyItemsByLevel(taxonomy, 'component');
  const finishedProducts = getTaxonomyItemsByLevel(taxonomy, 'finished_product');

  const itemLine = (item: (typeof taxonomy.items)[number]) =>
    `${item.name} (${item.level}; ${statusLabel(item.builtInAustralia)})${
      item.description ? `: ${item.description}` : ''
    }`;

  return section(headingLevel, `${taxonomy.productName} supply chain`, [
    rawMaterials.length > 0 ? ['Raw materials:', bullets(rawMaterials.map(itemLine))].join('\n\n') : '',
    components.length > 0 ? ['Components:', bullets(components.map(itemLine))].join('\n\n') : '',
    finishedProducts.length > 0 ? ['Finished products:', bullets(finishedProducts.map(itemLine))].join('\n\n') : '',
    taxonomy.supplyChains.length > 0
      ? [
          'Supply chains:',
          bullets(
            taxonomy.supplyChains.map(
              (chain) => `${chain.name}: ${chain.description}. Flow: ${chain.flow.join(' -> ')}`,
            ),
          ),
        ].join('\n\n')
      : '',
  ]);
};

const buildManufacturingDatabaseMarkdown = () => {
  const productsByCategory = PRODUCT_CATEGORIES.map((category) => {
    const products = PRODUCTS.filter((product) => product.category === category);
    return `${category}: ${products.map((product) => product.name).join(', ')}`;
  });

  const independence = Object.entries(PRODUCT_INDEPENDENCE_SCORES).map(([productId, score]) => {
    const product = PRODUCTS.find((entry) => entry.id === productId);
    return `${product?.name ?? productId}: ${score.independencePercentage}% material independence (${score.domesticMaterials}/${score.totalMaterials} materials domestic or mixed)`;
  });

  return section(2, 'Manufacturing Database Summary', [
    markdownLink('Database browser', siteUrl('/projects/what-can-australia-build/database')),
    `Active product categories: ${PRODUCT_CATEGORIES.join(', ')}`,
    bullets([
      `Total products: ${PRODUCTS.length}`,
      `Total manufacturers: ${PRODUCTS.flatMap((product) => product.manufacturers).length}`,
      `Total source links: ${PRODUCTS.flatMap((product) => getLinksByProductId(product.id)).length}`,
      `Total taxonomies: ${DATABASE_STATS.totalTaxonomies}`,
      `Total raw materials: ${SUPPLY_CHAIN_STATISTICS.totalRawMaterials}`,
      `Total components: ${SUPPLY_CHAIN_STATISTICS.totalComponents}`,
      `Total supply chains: ${SUPPLY_CHAIN_STATISTICS.totalSupplyChains}`,
    ]),
    section(3, 'Products by Category', [bullets(productsByCategory)]),
    section(3, 'Material Independence Scores', [bullets(independence)]),
    section(3, 'Cross-Product Dependencies', [
      bullets(
        CROSS_PRODUCT_DEPENDENCIES.map(
          (dependency) =>
            `${dependency.relationship}: ${dependency.materialFlow} (${dependency.from} -> ${dependency.to})`,
        ),
      ),
    ]),
  ]);
};

export const buildStoreMarkdown = async () => {
  const base = [
    markdownLink('Store', siteUrl('/store')),
    STORE_COPY.description,
  ];

  try {
    const data = await shopifyFetch<ProductsResponse>(PRODUCTS_QUERY);
    const products = normalizeProducts(data.products) as ShopifyProduct[];

    if (products.length === 0) {
      return section(2, 'Store', [...base, 'No Shopify products were available at build time.']);
    }

    return section(2, 'Store', [
      ...base,
      bullets(
        products.map((product) =>
          `${markdownLink(product.title, siteUrl(`/store/product/${product.handle}`))}: ${
            product.description || 'Build Australia merchandise.'
          }`,
        ),
      ),
    ]);
  } catch (error) {
    return section(2, 'Store', [
      ...base,
      `Live Shopify catalogue data was unavailable at build time: ${
        error instanceof Error ? error.message : 'unknown error'
      }`,
    ]);
  }
};

const buildCorePageLinks = () =>
  STATIC_LLM_PAGES.filter((page) => page.includeInIndex).map((page) =>
    markdownLink(page.title, page.url, page.description),
  );

export const buildLlmsIndex = async () => {
  const essays = sortEssays(await getCollection('essays'));
  const requiredLinks = [
    markdownLink('Full site Markdown', siteUrl('/llms-full.txt'), 'Expanded Markdown context for the entire public site.'),
  ];

  const projectLinks = [
    ...PROJECTS.map((project) => markdownLink(project.title, siteUrl(project.path), project.description)),
    markdownLink(
      'What Can Australia Build? database',
      siteUrl('/projects/what-can-australia-build/database'),
      'Browse product records by category and Australian manufacturing status.',
    ),
  ];

  const essayLinks = essays.map((essay) =>
    markdownLink(cleanTitle(essay.data.title), siteUrl(`/essays/${essay.id}`), essay.data.description),
  );

  const dataLinks = [
    markdownLink(
      'Manufacturing product pages',
      siteUrl('/projects/what-can-australia-build'),
      'Australian-made product records, manufacturers, sources, and supply-chain context.',
    ),
    ...PRODUCTS.map((product) =>
      markdownLink(
        product.name,
        siteUrl(`/projects/what-can-australia-build/product/${product.slug}`),
        `${productStatusSummary(product)}. Category: ${product.category}.`,
      ),
    ),
  ];

  return joinDocument([
    '# Build Australia',
    '> Build Australia is a non-partisan movement to reignite Australian industry, excellence, and ambition. It advocates for a nation that makes things, exports ideas, and builds companies the world admires.',
    paragraphs([
      'This file is a concise index for language models. Use the full-site Markdown file when a complete single-document context is useful.',
      `Contact: ${CONTACT_EMAIL}`,
    ]),
    section(2, 'Required', [bullets(requiredLinks)]),
    section(2, 'Core Pages', [bullets(buildCorePageLinks())]),
    section(2, 'Projects', [bullets(projectLinks)]),
    section(2, 'Essays', [bullets(essayLinks)]),
    section(2, 'Data', [bullets(dataLinks)]),
    section(2, 'Optional', [
      bullets([
        markdownLink('X / Twitter', 'https://x.com/build_aus', '@build_aus'),
        markdownLink('Instagram', 'https://www.instagram.com/build_aus', '@build_aus'),
        markdownLink('LinkedIn', 'https://www.linkedin.com/company/buildaustralia/', 'Build Australia company page'),
        markdownLink('TikTok', 'https://www.tiktok.com/@buildaustralia', '@buildaustralia'),
      ]),
    ]),
  ]);
};

export const buildLlmsFull = async () => {
  const essays = sortEssays(await getCollection('essays'));
  const pages = await getCollection('pages');
  const privacy = pages.find((page) => page.id === 'privacy');

  return joinDocument([
    '# Build Australia Full Site Markdown',
    '> Full generated Markdown context for Build Australia.',
    section(2, 'Site Overview', [
      'Build Australia is a non-partisan movement focused on Australian industry, excellence, ambition, manufacturing capability, entrepreneurship, and cultural renewal.',
      `Canonical site URL: ${siteUrl('/')}`,
      `Contact: ${CONTACT_EMAIL}`,
    ]),
    ...STATIC_LLM_PAGES.filter((page) => page.includeInFull).map(renderPage),
    buildManufacturingDatabaseMarkdown(),
    ...PRODUCTS.map(buildProductMarkdown),
    section(2, 'Essays', [
      essays.map(buildEssayMarkdown).join('\n\n'),
    ]),
    privacy
      ? section(2, 'Privacy Policy', [
          markdownLink('Canonical URL', siteUrl('/privacy')),
          `Last updated: ${formatDate(privacy.data.date)}`,
          stripUnsafeHtml(privacy.body),
        ])
      : '',
    await buildStoreMarkdown(),
  ]);
};
