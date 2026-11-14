CREATE TABLE skills (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL,          -- "Language", "Engine", "Tool"
  level       INT CHECK (level BETWEEN 0 AND 100),
  icon        TEXT,                   -- e.g. "godotengine.png"
  sort_order  INT NOT NULL DEFAULT 0  -- controls display order
);

CREATE TABLE messages (
    id           SERIAL PRIMARY KEY,
    message      TEXT NOT NULL,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
