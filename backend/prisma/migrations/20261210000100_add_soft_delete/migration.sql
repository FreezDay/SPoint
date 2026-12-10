-- Add soft-delete metadata only. Existing data and tables are preserved.
ALTER TABLE "ServiceRecord"
  ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP(3);

ALTER TABLE "ServiceRecord"
  ADD COLUMN IF NOT EXISTS "deletedById" TEXT;
