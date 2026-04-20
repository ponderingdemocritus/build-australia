import {
  LINKS,
  MANUFACTURERS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type Link,
  type Manufacturer,
  type Product,
} from '../../../data/australia-build-database';
import {
  ALL_TAXONOMIES,
  getTaxonomyByProductId,
  type ProductTaxonomy,
} from '../../../data/taxonomy-structure';
import { getSharedMaterialsForProduct } from '../../../data/cross-product-relationships';
import type {
  BuildStatus,
  ProductDetail,
  ProductDetailResponse,
  ProductListResponse,
  ProductSummary,
} from '../schemas';

export interface ProductListFilters {
  q?: string;
  category?: string;
  builtInAustralia?: BuildStatus;
  limit?: number;
  offset?: number;
}

const VALID_STATUSES = new Set(['Y', 'N', 'MIXED']);

let validated = false;

const assertUnique = (values: string[], label: string) => {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) throw new Error(`Duplicate ${label}: ${value}`);
    seen.add(value);
  }
};

const assertStatus = (status: string, label: string) => {
  if (!VALID_STATUSES.has(status)) throw new Error(`Invalid build status for ${label}: ${status}`);
};

export function validateManufacturingData() {
  assertUnique(PRODUCTS.map((product) => product.id), 'product id');
  assertUnique(PRODUCTS.map((product) => product.slug), 'product slug');

  const productIds = new Set(PRODUCTS.map((product) => product.id));
  const manufacturerIds = new Set(MANUFACTURERS.map((manufacturer) => manufacturer.id));
  const linkIds = new Set(LINKS.map((link) => link.id));

  for (const product of PRODUCTS) {
    assertStatus(product.builtInAustralia, `product ${product.id}`);

    for (const manufacturerId of product.companies) {
      if (!manufacturerIds.has(manufacturerId)) {
        throw new Error(`Product ${product.id} references missing manufacturer ${manufacturerId}`);
      }
    }

    for (const linkId of product.articlesLinks) {
      if (!linkIds.has(linkId)) {
        throw new Error(`Product ${product.id} references missing link ${linkId}`);
      }
    }
  }

  for (const taxonomy of ALL_TAXONOMIES) {
    if (!productIds.has(taxonomy.productId)) {
      throw new Error(`Taxonomy references missing product ${taxonomy.productId}`);
    }

    const itemIds = new Set(taxonomy.items.map((item) => item.id));
    for (const item of taxonomy.items) {
      assertStatus(item.builtInAustralia, `taxonomy item ${item.id}`);
      for (const dependencyId of item.dependencies) {
        if (!itemIds.has(dependencyId)) {
          throw new Error(`Taxonomy item ${item.id} references missing dependency ${dependencyId}`);
        }
      }
    }
  }

  validated = true;
}

const ensureValidated = () => {
  if (!validated) validateManufacturingData();
};

const manufacturersForProduct = (product: Product): Manufacturer[] =>
  product.companies
    .map((manufacturerId) => MANUFACTURERS.find((manufacturer) => manufacturer.id === manufacturerId))
    .filter((manufacturer): manufacturer is Manufacturer => Boolean(manufacturer));

const linksForProduct = (product: Product): Link[] =>
  product.articlesLinks
    .map((linkId) => LINKS.find((link) => link.id === linkId))
    .filter((link): link is Link => Boolean(link));

const toSummary = (product: Product): ProductSummary => ({
  id: product.id,
  slug: product.slug,
  name: product.name,
  category: product.category,
  builtInAustralia: product.builtInAustralia,
  whyNot: product.whyNot,
  lastVerified: product.lastVerified,
  icon: product.icon,
  image: product.image,
  searchTerms: product.searchTerms,
  manufacturerCount: product.companies.length,
});

const toDetailProduct = (product: Product): ProductDetail => ({
  ...toSummary(product),
  companies: product.companies,
  articlesLinks: product.articlesLinks,
});

const matchesSearch = (product: Product, query: string) => {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return true;

  return (
    product.name.toLowerCase().includes(lowerQuery) ||
    product.category.toLowerCase().includes(lowerQuery) ||
    product.whyNot?.toLowerCase().includes(lowerQuery) ||
    product.searchTerms.some((term) => term.toLowerCase().includes(lowerQuery)) ||
    manufacturersForProduct(product).some((manufacturer) =>
      manufacturer.name.toLowerCase().includes(lowerQuery),
    )
  );
};

const clampPagination = (limit?: number, offset?: number) => ({
  limit: Math.min(Math.max(Number.isFinite(limit) ? Number(limit) : 100, 1), 500),
  offset: Math.max(Number.isFinite(offset) ? Number(offset) : 0, 0),
});

export function listProducts(filters: ProductListFilters = {}): ProductListResponse {
  ensureValidated();

  const { limit, offset } = clampPagination(filters.limit, filters.offset);
  const filtered = PRODUCTS.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.builtInAustralia && product.builtInAustralia !== filters.builtInAustralia) return false;
    if (filters.q && !matchesSearch(product, filters.q)) return false;
    return true;
  });

  return {
    items: filtered.slice(offset, offset + limit).map(toSummary),
    total: filtered.length,
    limit,
    offset,
    categories: [...PRODUCT_CATEGORIES],
  };
}

export function searchProducts(query: string, limit = 25) {
  const result = listProducts({ q: query, limit: Math.min(Math.max(limit, 1), 100), offset: 0 });
  return {
    query,
    items: result.items,
    total: result.total,
  };
}

export function getProductDetailBySlug(slug: string): ProductDetailResponse | undefined {
  ensureValidated();

  const product = PRODUCTS.find((candidate) => candidate.slug === slug);
  if (!product) return undefined;

  return {
    product: toDetailProduct(product),
    links: linksForProduct(product),
    manufacturers: manufacturersForProduct(product),
    taxonomy: getTaxonomyByProductId(product.id) ?? null,
    crossProductMaterials: getSharedMaterialsForProduct(product.id),
  };
}

export function getProductTaxonomyBySlug(slug: string):
  | { productId: string; productSlug: string; taxonomy: ProductTaxonomy | null }
  | undefined {
  ensureValidated();

  const product = PRODUCTS.find((candidate) => candidate.slug === slug);
  if (!product) return undefined;

  return {
    productId: product.id,
    productSlug: product.slug,
    taxonomy: getTaxonomyByProductId(product.id) ?? null,
  };
}

export function listCategories() {
  ensureValidated();
  return { items: [...PRODUCT_CATEGORIES] };
}
