-- Badges War Contry : badges attribués, badge sélectionné et sessions admin.
CREATE TABLE IF NOT EXISTS account_badges (
  account_id TEXT NOT NULL,
  badge_id TEXT NOT NULL,
  granted_at INTEGER NOT NULL,
  PRIMARY KEY (account_id, badge_id),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_account_badges_account
ON account_badges(account_id);

CREATE TABLE IF NOT EXISTS account_badge_selection (
  account_id TEXT PRIMARY KEY,
  badge_id TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS badge_admin_sessions (
  token_hash TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  revoked_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_badge_admin_sessions_expiry
ON badge_admin_sessions(expires_at);
