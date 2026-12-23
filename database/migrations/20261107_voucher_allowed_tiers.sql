ALTER TABLE voucher
    ADD COLUMN IF NOT EXISTS allowed_tier_codes VARCHAR(128);

COMMENT ON COLUMN voucher.allowed_tier_codes IS
    'Comma-separated membership tier codes (e.g. GOLD,DIAMOND). NULL/empty = all tiers.';
