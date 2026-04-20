CREATE TABLE IF NOT EXISTS manufacturer_submissions (
  id TEXT PRIMARY KEY,
  product_name TEXT NOT NULL,
  manufacturer_name TEXT NOT NULL,
  website TEXT,
  location TEXT,
  notes TEXT,
  contact_email TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'reviewed', 'accepted', 'rejected')),
  user_agent TEXT,
  ip_hash TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_manufacturer_submissions_status_created
  ON manufacturer_submissions(status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_manufacturer_submissions_product_name
  ON manufacturer_submissions(product_name);

CREATE TABLE IF NOT EXISTS search_logs (
  id TEXT PRIMARY KEY,
  query TEXT NOT NULL,
  found INTEGER NOT NULL CHECK (found IN (0, 1)),
  result_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  user_agent TEXT,
  ip_hash TEXT
);

CREATE INDEX IF NOT EXISTS idx_search_logs_created
  ON search_logs(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_search_logs_query
  ON search_logs(query);
