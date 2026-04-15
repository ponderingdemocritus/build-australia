import type { ApiBindings } from '../env';
import type { ManufacturerSubmissionCreate } from '../schemas';

export interface SubmissionMetadata {
  userAgent?: string | null;
  ipHash?: string | null;
}

export async function createManufacturerSubmission(
  bindings: ApiBindings,
  input: ManufacturerSubmissionCreate,
  metadata: SubmissionMetadata = {},
) {
  if (!bindings.DB) {
    throw new Error('D1 binding DB is not configured');
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  await bindings.DB.prepare(
    `INSERT INTO manufacturer_submissions (
      id,
      product_name,
      manufacturer_name,
      website,
      location,
      notes,
      contact_email,
      status,
      user_agent,
      ip_hash,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?)`,
  )
    .bind(
      id,
      input.productName,
      input.manufacturerName,
      input.website ?? null,
      input.location ?? null,
      input.notes ?? null,
      input.contact ?? null,
      metadata.userAgent ?? null,
      metadata.ipHash ?? null,
      now,
      now,
    )
    .run();

  return {
    id,
    status: 'pending' as const,
    message: 'Submission received' as const,
  };
}
