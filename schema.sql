CREATE TABLE IF NOT EXISTS urls (
  short_code TEXT PRIMARY KEY,
  original_url TEXT NOT NULL,
  created_at INTEGER DEFAULT (unixepoch())
);