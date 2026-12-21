-- Bookmarks table for /bookmarks and /admin views
CREATE TABLE IF NOT EXISTS bookmarks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  url TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'LK',
  category TEXT NOT NULL DEFAULT '其他',
  color TEXT NOT NULL DEFAULT '#f2a0b5',
  created_at TEXT NOT NULL,
  updated_at TEXT
);
