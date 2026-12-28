-- RootsON Games — database schema (Cloudflare D1 / SQLite)
CREATE TABLE IF NOT EXISTS reviews (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  game_slug   TEXT    NOT NULL,
  author_name TEXT,
  rating      INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  category    TEXT    NOT NULL CHECK (category IN ('bug','like','suggestion')),
  message     TEXT    NOT NULL,
  hidden      INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT    NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_reviews_game ON reviews(game_slug, hidden, created_at DESC);

CREATE TABLE IF NOT EXISTS rate_limits (
  key      TEXT PRIMARY KEY,
  count    INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);
