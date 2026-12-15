-- Genova D1 initial schema (Milestone 3 Phase 2)
-- Privacy: users = private identity; user_profiles = public/pseudonymous face.
-- Token columns store hashes only. Roles are assigned server-side.
-- Authors are profiles with role 'author' (no separate authors table).

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------------
-- Identity
-- ---------------------------------------------------------------------------

CREATE TABLE users (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE,
  email_normalized TEXT NOT NULL COLLATE NOCASE,
  password_hash TEXT,
  password_algo TEXT,
  status TEXT NOT NULL DEFAULT 'pending_verification'
    CHECK (status IN ('pending_verification', 'active', 'suspended', 'deleted')),
  email_verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  deleted_at TEXT
);

CREATE UNIQUE INDEX users_email_normalized_uq ON users (email_normalized)
  WHERE deleted_at IS NULL;

CREATE TABLE user_profiles (
  user_id TEXT PRIMARY KEY NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  handle TEXT NOT NULL COLLATE NOCASE,
  display_name TEXT NOT NULL,
  bio TEXT NOT NULL DEFAULT '',
  avatar_media_id TEXT,
  visibility TEXT NOT NULL DEFAULT 'public'
    CHECK (visibility IN ('public', 'private', 'followers')),
  show_reading_activity INTEGER NOT NULL DEFAULT 0 CHECK (show_reading_activity IN (0, 1)),
  allow_message_requests INTEGER NOT NULL DEFAULT 1 CHECK (allow_message_requests IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE UNIQUE INDEX user_profiles_handle_uq ON user_profiles (handle);

CREATE TABLE user_roles (
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  role TEXT NOT NULL
    CHECK (role IN ('member', 'author', 'moderator', 'administrator')),
  granted_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  granted_by_user_id TEXT REFERENCES users (id) ON DELETE SET NULL,
  PRIMARY KEY (user_id, role)
);

CREATE INDEX user_roles_role_idx ON user_roles (role);

-- ---------------------------------------------------------------------------
-- Sessions & tokens (hashed at rest)
-- ---------------------------------------------------------------------------

CREATE TABLE sessions (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  expires_at TEXT NOT NULL,
  revoked_at TEXT,
  last_seen_at TEXT,
  user_agent TEXT,
  ip_hash TEXT
);

CREATE UNIQUE INDEX sessions_token_hash_uq ON sessions (token_hash);
CREATE INDEX sessions_user_id_idx ON sessions (user_id);
CREATE INDEX sessions_expires_at_idx ON sessions (expires_at);

CREATE TABLE email_verification_tokens (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  expires_at TEXT NOT NULL,
  used_at TEXT
);

CREATE UNIQUE INDEX email_verification_tokens_hash_uq ON email_verification_tokens (token_hash);
CREATE INDEX email_verification_tokens_user_idx ON email_verification_tokens (user_id);

CREATE TABLE password_reset_tokens (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  expires_at TEXT NOT NULL,
  used_at TEXT
);

CREATE UNIQUE INDEX password_reset_tokens_hash_uq ON password_reset_tokens (token_hash);
CREATE INDEX password_reset_tokens_user_idx ON password_reset_tokens (user_id);

-- ---------------------------------------------------------------------------
-- Media metadata (R2 keys; bucket activation is Phase 5)
-- ---------------------------------------------------------------------------

CREATE TABLE media_objects (
  id TEXT PRIMARY KEY NOT NULL,
  owner_user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  r2_key TEXT NOT NULL,
  kind TEXT NOT NULL
    CHECK (kind IN ('cover', 'avatar', 'author_image', 'community', 'chapter_asset')),
  content_type TEXT NOT NULL,
  byte_size INTEGER NOT NULL CHECK (byte_size >= 0),
  visibility TEXT NOT NULL DEFAULT 'private'
    CHECK (visibility IN ('private', 'public', 'authenticated')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE UNIQUE INDEX media_objects_r2_key_uq ON media_objects (r2_key);
CREATE INDEX media_objects_owner_idx ON media_objects (owner_user_id);

-- ---------------------------------------------------------------------------
-- Catalogue
-- ---------------------------------------------------------------------------

CREATE TABLE books (
  id TEXT PRIMARY KEY NOT NULL,
  creator_profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT NOT NULL DEFAULT '',
  genre TEXT,
  cover_media_id TEXT REFERENCES media_objects (id) ON DELETE SET NULL,
  visibility TEXT NOT NULL DEFAULT 'draft'
    CHECK (visibility IN ('draft', 'private', 'unlisted', 'public')),
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX books_creator_idx ON books (creator_profile_id);
CREATE INDEX books_status_visibility_idx ON books (status, visibility);
CREATE INDEX books_genre_idx ON books (genre);

CREATE TABLE book_chapters (
  id TEXT PRIMARY KEY NOT NULL,
  book_id TEXT NOT NULL REFERENCES books (id) ON DELETE CASCADE,
  position INTEGER NOT NULL CHECK (position >= 1),
  title TEXT NOT NULL,
  body_text TEXT,
  access_tier TEXT NOT NULL DEFAULT 'free'
    CHECK (access_tier IN ('free', 'paid', 'subscribers')),
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (book_id, position)
);

CREATE INDEX book_chapters_book_idx ON book_chapters (book_id);

-- ---------------------------------------------------------------------------
-- Social graph & community
-- ---------------------------------------------------------------------------

CREATE TABLE follows (
  follower_profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  followed_profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (follower_profile_id, followed_profile_id),
  CHECK (follower_profile_id <> followed_profile_id)
);

CREATE INDEX follows_followed_idx ON follows (followed_profile_id);

CREATE TABLE community_posts (
  id TEXT PRIMARY KEY NOT NULL,
  author_profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  book_id TEXT REFERENCES books (id) ON DELETE SET NULL,
  media_id TEXT REFERENCES media_objects (id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  deleted_at TEXT
);

CREATE INDEX community_posts_author_idx ON community_posts (author_profile_id, created_at DESC);
CREATE INDEX community_posts_book_idx ON community_posts (book_id);

CREATE TABLE comments (
  id TEXT PRIMARY KEY NOT NULL,
  post_id TEXT NOT NULL REFERENCES community_posts (id) ON DELETE CASCADE,
  author_profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  parent_comment_id TEXT REFERENCES comments (id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  deleted_at TEXT
);

CREATE INDEX comments_post_idx ON comments (post_id, created_at);
CREATE INDEX comments_author_idx ON comments (author_profile_id);

CREATE TABLE likes (
  profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('post', 'comment', 'chapter')),
  target_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (profile_id, target_type, target_id)
);

CREATE INDEX likes_target_idx ON likes (target_type, target_id);

CREATE TABLE bookmarks (
  profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('book', 'chapter', 'post')),
  target_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (profile_id, target_type, target_id)
);

CREATE INDEX bookmarks_target_idx ON bookmarks (target_type, target_id);

-- ---------------------------------------------------------------------------
-- Library / reading
-- ---------------------------------------------------------------------------

CREATE TABLE bookshelf_items (
  profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES books (id) ON DELETE CASCADE,
  shelf TEXT NOT NULL
    CHECK (shelf IN ('currently_reading', 'want_to_read', 'completed', 'saved')),
  progress_percent REAL NOT NULL DEFAULT 0 CHECK (progress_percent >= 0 AND progress_percent <= 100),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (profile_id, book_id, shelf)
);

CREATE INDEX bookshelf_items_book_idx ON bookshelf_items (book_id);

CREATE TABLE reading_progress (
  profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  book_id TEXT NOT NULL REFERENCES books (id) ON DELETE CASCADE,
  chapter_id TEXT REFERENCES book_chapters (id) ON DELETE SET NULL,
  position_percent REAL NOT NULL DEFAULT 0 CHECK (position_percent >= 0 AND position_percent <= 100),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (profile_id, book_id)
);

CREATE INDEX reading_progress_chapter_idx ON reading_progress (chapter_id);

-- ---------------------------------------------------------------------------
-- Messaging (request before inbox — SECURITY_POLICY)
-- ---------------------------------------------------------------------------

CREATE TABLE message_requests (
  id TEXT PRIMARY KEY NOT NULL,
  from_profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  to_profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'accepted', 'declined', 'blocked')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  responded_at TEXT,
  CHECK (from_profile_id <> to_profile_id)
);

CREATE UNIQUE INDEX message_requests_pair_uq ON message_requests (from_profile_id, to_profile_id);
CREATE INDEX message_requests_to_status_idx ON message_requests (to_profile_id, status);

CREATE TABLE conversations (
  id TEXT PRIMARY KEY NOT NULL,
  message_request_id TEXT REFERENCES message_requests (id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE conversation_participants (
  conversation_id TEXT NOT NULL REFERENCES conversations (id) ON DELETE CASCADE,
  profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  joined_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (conversation_id, profile_id)
);

CREATE INDEX conversation_participants_profile_idx ON conversation_participants (profile_id);

CREATE TABLE messages (
  id TEXT PRIMARY KEY NOT NULL,
  conversation_id TEXT NOT NULL REFERENCES conversations (id) ON DELETE CASCADE,
  sender_profile_id TEXT NOT NULL REFERENCES user_profiles (user_id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  edited_at TEXT,
  deleted_at TEXT
);

CREATE INDEX messages_conversation_idx ON messages (conversation_id, created_at);

-- ---------------------------------------------------------------------------
-- Notifications & safety
-- ---------------------------------------------------------------------------

CREATE TABLE notifications (
  id TEXT PRIMARY KEY NOT NULL,
  recipient_user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  payload_json TEXT NOT NULL DEFAULT '{}',
  read_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX notifications_recipient_idx ON notifications (recipient_user_id, created_at DESC);

CREATE TABLE reports (
  id TEXT PRIMARY KEY NOT NULL,
  reporter_user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  target_type TEXT NOT NULL
    CHECK (target_type IN ('user', 'profile', 'post', 'comment', 'message', 'book', 'chapter')),
  target_id TEXT NOT NULL,
  reason TEXT NOT NULL,
  details TEXT,
  status TEXT NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  resolved_at TEXT,
  resolver_user_id TEXT REFERENCES users (id) ON DELETE SET NULL
);

CREATE INDEX reports_status_idx ON reports (status, created_at);
CREATE INDEX reports_target_idx ON reports (target_type, target_id);
-- Reporter identity must never appear on public APIs (SECURITY_POLICY).
