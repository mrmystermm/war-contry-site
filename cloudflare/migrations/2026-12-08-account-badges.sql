CREATE TABLE IF NOT EXISTS account_badges (
  account_id TEXT NOT NULL,
  badge_id TEXT NOT NULL,
  granted_at INTEGER NOT NULL,
  granted_by TEXT,
  PRIMARY KEY (account_id, badge_id),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_account_badges_account
  ON account_badges(account_id);

CREATE TABLE IF NOT EXISTS account_badge_preferences (
  account_id TEXT PRIMARY KEY,
  selected_badge_id TEXT,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);
