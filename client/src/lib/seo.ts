import type { Link, Product } from '../data/australia-build-database';
import type { ShopifyProduct } from './shopify/types';
import { toIsoDate } from './date';
import { SITE_URL } from './site';

export { SITE_URL } from './site';

export const DEFAULT_OG_IMAGE_PATH = '/api/images/og-image-ba.jpeg';
export const DEFAULT_OG_IMAGE_URL = `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`;
export const DEFAULT_DESCRIPTION =
  'Build Australia is a movement to shake us out of stagnation and reignite Australian industry, excellence, and ambition.';

export type JsonLdNode = Record<string, unknown>;

export const toAbsoluteUrl = (urlOrPath?: string) => {
  if (!urlOrPath) {
    return SITE_URL;
  }

  try {
    return new URL(urlOrPath).toString();
  } catch {
    return new URL(urlOrPath, SITE_URL).toString();
  }
};

export const createOrganizationSchema = (): JsonLdNode => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Build Australia',
  url: SITE_URL,
  logo: `${SITE_URL}/Logo-with-bg.svg`,
  sameAs: ['https://store.buildaustralia.com/'],
});

export const createWebsiteSchema = (): JsonLdNode => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Build Australia',
  url: SITE_URL,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/projects/what-can-australia-build/search?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
});

export const createWebPageSchema = (
  title: string,
  description: string,
  canonicalUrl: string,
): JsonLdNode => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: title,
  description,
  url: canonicalUrl,
});

export const buildProductDescription = (product: Product, links: Link[]) => {
  const buildStatus =
    product.builtInAustralia === 'Y'
      ? 'is built'
      : product.builtInAustralia === 'MIXED'
        ? 'is partially built'
        : 'is not currently built';
  const manufacturerList = product.manufacturers.map((manufacturer) => manufacturer.name).slice(0, 3);
  const manufacturerText =
    manufacturerList.length > 0
      ? ` Known Australian manufacturers include ${manufacturerList.join(', ')}.`
      : ' No local manufacturers are currently listed.';
  const whyNotText = product.whyNot ? ` Context: ${product.whyNot}` : '';
  const sourceText = links.length > 0 ? ` Sources: ${links.length} references.` : ' Sources pending.';

  return `${product.name} ${buildStatus} in Australia.${manufacturerText}${whyNotText}${sourceText}`;
};

export const createProductSchema = (
  product: Product,
  links: Link[],
  canonicalUrl: string,
  description: string,
): JsonLdNode => {
  const isoDate = toIsoDate(product.lastVerified);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description,
    category: product.category,
    url: canonicalUrl,
    sku: product.id,
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Built in Australia',
        value:
          product.builtInAustralia === 'Y'
            ? 'Yes'
            : product.builtInAustralia === 'MIXED'
              ? 'Partially'
              : 'No',
      },
      {
        '@type': 'PropertyValue',
        name: 'Last Verified',
        value: isoDate ?? product.lastVerified,
      },
    ],
    manufacturer:
      product.manufacturers.length > 0
        ? product.manufacturers.map((manufacturer) => ({
            '@type': 'Organization',
            name: manufacturer.name,
            url: manufacturer.website,
            location: manufacturer.location,
          }))
        : undefined,
    isRelatedTo: links.map((link) => ({
      '@type': 'CreativeWork',
      name: link.title,
      url: link.url,
    })),
    dateModified: isoDate ?? undefined,
  };
};

const shopifyNumericId = (gid: string) => gid.split('/').pop() || gid;

export const createShopifyProductSchema = (
  product: ShopifyProduct,
  canonicalUrl: string,
): JsonLdNode => {
  const firstVariant = product.variants[0];
  const offerPrice = firstVariant?.price ?? product.priceRange.minVariantPrice;
  const images = product.images.length > 0 ? product.images : product.featuredImage ? [product.featuredImage] : [];

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: images.map((image) => image.url),
    sku: firstVariant ? shopifyNumericId(firstVariant.id) : shopifyNumericId(product.id),
    brand: {
      '@type': 'Brand',
      name: 'Build Australia',
    },
    category: product.productType || product.tags[0] || undefined,
    url: canonicalUrl,
    offers: {
      '@type': 'Offer',
      price: offerPrice.amount,
      priceCurrency: offerPrice.currencyCode,
      availability: product.availableForSale
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: canonicalUrl,
    },
  };
};

export const createArticleSchema = (
  title: string,
  description: string,
  canonicalUrl: string,
  publishedDate: string,
): JsonLdNode => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description,
  datePublished: publishedDate,
  dateModified: publishedDate,
  author: {
    '@type': 'Organization',
    name: 'Build Australia',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Build Australia',
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/Logo-with-bg.svg`,
    },
  },
  mainEntityOfPage: canonicalUrl,
});

export const createDatasetSchema = (
  name: string,
  description: string,
  canonicalUrl: string,
): JsonLdNode => ({
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name,
  description,
  url: canonicalUrl,
  creator: {
    '@type': 'Organization',
    name: 'Build Australia',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Build Australia',
  },
});
