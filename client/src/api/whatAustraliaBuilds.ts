import './client';
import {
  createManufacturerSubmission,
  getProductBySlug,
  listProducts,
  searchProducts,
} from './generated/sdk.gen';
import type {
  CreateManufacturerSubmissionResponse,
  GetProductBySlugResponse,
  ListProductsData,
  ListProductsResponse,
  SearchProductsResponse,
} from './generated/types.gen';

export type ProductSummary = ListProductsResponse['items'][number];
export type ProductDetailResponse = GetProductBySlugResponse;
export type ProductDetail = ProductDetailResponse['product'];
export type Manufacturer = ProductDetailResponse['manufacturers'][number];
export type SourceLink = ProductDetailResponse['links'][number];
export type ProductTaxonomy = NonNullable<ProductDetailResponse['taxonomy']>;
export type TaxonomyItem = ProductTaxonomy['items'][number];
export type SharedMaterial = ProductDetailResponse['crossProductMaterials'][number];
export type ProductListResponse = ListProductsResponse;
export type ProductSearchResponse = SearchProductsResponse;
export type ManufacturerSubmissionCreated = CreateManufacturerSubmissionResponse;
export type ManufacturerSubmissionInput = {
  productName: string;
  manufacturerName: string;
  website?: string;
  location?: string;
  notes?: string;
  contact?: string;
};

const messageFromError = (error: unknown) => {
  if (error && typeof error === 'object' && 'error' in error) {
    const nested = (error as { error?: { message?: unknown } }).error;
    if (typeof nested?.message === 'string') return nested.message;
  }

  if (error && typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string') return message;
  }

  return 'API request failed';
};

const cleanSubmissionInput = (input: ManufacturerSubmissionInput) => {
  const cleaned: ManufacturerSubmissionInput = {
    productName: input.productName,
    manufacturerName: input.manufacturerName,
  };

  for (const key of ['website', 'location', 'notes', 'contact'] as const) {
    const value = input[key]?.trim();
    if (value) cleaned[key] = value;
  }

  return cleaned;
};

export async function fetchProducts(
  filters: NonNullable<ListProductsData['query']> = {},
): Promise<ProductListResponse> {
  try {
    const response = await listProducts({
      query: filters,
      throwOnError: true,
    });
    return response.data;
  } catch (error) {
    throw new Error(messageFromError(error));
  }
}

export async function fetchProductBySlug(slug: string): Promise<ProductDetailResponse> {
  try {
    const response = await getProductBySlug({
      path: { slug },
      throwOnError: true,
    });
    return response.data;
  } catch (error) {
    throw new Error(messageFromError(error));
  }
}

export async function searchManufacturingProducts(
  query: string,
  limit = 25,
): Promise<ProductSearchResponse> {
  try {
    const response = await searchProducts({
      query: { q: query, limit },
      throwOnError: true,
    });
    return response.data;
  } catch (error) {
    throw new Error(messageFromError(error));
  }
}

export async function submitManufacturer(
  input: ManufacturerSubmissionInput,
): Promise<ManufacturerSubmissionCreated> {
  try {
    const response = await createManufacturerSubmission({
      body: cleanSubmissionInput(input),
      throwOnError: true,
    });
    return response.data;
  } catch (error) {
    throw new Error(messageFromError(error));
  }
}
