-- Clerk owns credentials now: users created through Clerk have no local password.
ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS clerk_id VARCHAR(64);
CREATE UNIQUE INDEX IF NOT EXISTS users_clerk_id_unique ON users(clerk_id);
