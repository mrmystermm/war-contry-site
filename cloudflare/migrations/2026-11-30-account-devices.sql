-- War Contry: appareils reconnus par compte
-- Un appareil est identifié par un UUID aléatoire créé localement dans le navigateur.
-- Plusieurs comptes peuvent être associés au même appareil.

CREATE TABLE IF NOT EXISTS account_devices (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  device_id_hash TEXT NOT NULL,
  device_name TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  last_seen_at INTEGER NOT NULL,
  revoked_at INTEGER,
  UNIQUE (account_id, device_id_hash),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_account_devices_account
  ON account_devices(account_id, revoked_at, last_seen_at);
