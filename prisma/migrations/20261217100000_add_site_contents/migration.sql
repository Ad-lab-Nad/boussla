-- Editable texts of a public page (nadaabidi.com, see lib/nadaabidi).
-- Additive only; "previous" holds the version before the last save.
CREATE TABLE "site_contents" (
    "key" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "previous" JSONB,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "site_contents_pkey" PRIMARY KEY ("key")
);

-- Same as every other table: no direct access through Supabase's public API.
ALTER TABLE "site_contents" ENABLE ROW LEVEL SECURITY;
