CREATE TABLE races (
  code TEXT PRIMARY KEY NOT NULL,
  expires INTEGER NOT NULL,
  revision INTEGER NOT NULL DEFAULT 0,
  body TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX races_expire ON races(expires);
