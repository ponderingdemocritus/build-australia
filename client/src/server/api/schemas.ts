import { z } from 'zod';

export const BuildStatusSchema = z.enum(['Y', 'N', 'MIXED']);

export const ManufacturerSchema = z.object({
  id: z.string(),
  name: z.string(),
  website: z.string(),
  location: z.string().optional(),
  relatedProductId: z.string(),
  domesticVsExport: z.string().optional(),
  dateOfAccess: z.string(),
});

export const SourceLinkSchema = z.object({
  id: z.string(),
  type: z.string(),
  title: z.string(),
  url: z.string(),
  relatedProductId: z.string(),
  note: z.string().optional(),
});

export const TaxonomyItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  level: z.enum(['raw_material', 'component', 'finished_product']),
  description: z.string().optional(),
  builtInAustralia: BuildStatusSchema,
  australianCapacity: z.string().optional(),
  globalContext: z.string().optional(),
  dependencies: z.array(z.string()),
  enables: z.array(z.string()),
  companies: z.array(z.string()),
  articlesLinks: z.array(z.string()),
  icon: z.string().optional(),
  image: z.string().optional(),
  searchTerms: z.array(z.string()),
  lastVerified: z.string(),
});

export const SupplyChainSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  flow: z.array(z.string()),
});

export const ProductTaxonomySchema = z.object({
  productId: z.string(),
  productName: z.string(),
  items: z.array(TaxonomyItemSchema),
  supplyChains: z.array(SupplyChainSchema),
});

export const SharedMaterialSchema = z.object({
  itemId: z.string(),
  itemName: z.string(),
  usedIn: z.array(
    z.object({
      productId: z.string(),
      productName: z.string(),
      level: z.enum(['raw_material', 'component', 'finished_product']),
    }),
  ),
});

export const ProductSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  category: z.string(),
  builtInAustralia: BuildStatusSchema,
  whyNot: z.string().optional(),
  lastVerified: z.string(),
  icon: z.string().optional(),
  image: z.string().optional(),
  searchTerms: z.array(z.string()),
  manufacturerCount: z.number(),
});

export const ProductDetailSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  category: z.string(),
  builtInAustralia: BuildStatusSchema,
  companies: z.array(z.string()),
  articlesLinks: z.array(z.string()),
  whyNot: z.string().optional(),
  lastVerified: z.string(),
  icon: z.string().optional(),
  image: z.string().optional(),
  searchTerms: z.array(z.string()),
  manufacturerCount: z.number(),
});

export const ProductListResponseSchema = z.object({
  items: z.array(ProductSummarySchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
  categories: z.array(z.string()),
});

export const ProductDetailResponseSchema = z.object({
  product: ProductDetailSchema,
  links: z.array(SourceLinkSchema),
  manufacturers: z.array(ManufacturerSchema),
  taxonomy: ProductTaxonomySchema.nullable(),
  crossProductMaterials: z.array(SharedMaterialSchema),
});

export const ProductSearchResponseSchema = z.object({
  query: z.string(),
  items: z.array(ProductSummarySchema),
  total: z.number(),
});

export const CategoriesResponseSchema = z.object({
  items: z.array(z.string()),
});

export const ProductTaxonomyResponseSchema = z.object({
  productId: z.string(),
  productSlug: z.string(),
  taxonomy: ProductTaxonomySchema.nullable(),
});

export const ManufacturerSubmissionCreateSchema = z.object({
  productName: z.string().trim().min(2).max(160),
  manufacturerName: z.string().trim().min(2).max(200),
  website: z.string().trim().url().max(500).optional(),
  location: z.string().trim().max(200).optional(),
  notes: z.string().trim().max(3000).optional(),
  contact: z.string().trim().email().max(320).optional(),
  /** Honeypot — must be empty. Hidden from real users, filled by bots. */
  company: z.string().max(0, 'This field must be empty').optional(),
});

export const ManufacturerSubmissionCreatedSchema = z.object({
  id: z.string(),
  status: z.literal('pending'),
  message: z.literal('Submission received'),
});

export const ApiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
  }),
});

export const ValidationErrorSchema = z.object({
  error: z.object({
    code: z.literal('validation_error'),
    message: z.string(),
    issues: z.array(
      z.object({
        path: z.string(),
        message: z.string(),
      }),
    ),
  }),
});

export type BuildStatus = z.infer<typeof BuildStatusSchema>;
export type ProductSummary = z.infer<typeof ProductSummarySchema>;
export type ProductDetail = z.infer<typeof ProductDetailSchema>;
export type ProductListResponse = z.infer<typeof ProductListResponseSchema>;
export type ProductDetailResponse = z.infer<typeof ProductDetailResponseSchema>;
export type ProductSearchResponse = z.infer<typeof ProductSearchResponseSchema>;
export type ManufacturerSubmissionCreate = z.infer<typeof ManufacturerSubmissionCreateSchema>;
export type ManufacturerSubmissionCreated = z.infer<typeof ManufacturerSubmissionCreatedSchema>;
