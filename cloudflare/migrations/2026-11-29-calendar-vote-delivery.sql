CREATE TABLE IF NOT EXISTS calendar_claims (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  calendar_year INTEGER NOT NULL,
  day INTEGER NOT NULL CHECK (day BETWEEN 1 AND 24),
  claimed_at INTEGER NOT NULL,
  delivered_at INTEGER,
  delivery_reference TEXT,
  UNIQUE (account_id, calendar_year, day),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_calendar_claims_pending
  ON calendar_claims(account_id, calendar_year, delivered_at);
