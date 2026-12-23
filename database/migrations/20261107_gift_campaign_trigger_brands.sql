ALTER TABLE gift_voucher_campaign
    ADD COLUMN IF NOT EXISTS trigger_brand_slugs VARCHAR(255) NOT NULL DEFAULT '';

COMMENT ON COLUMN gift_voucher_campaign.trigger_brand_slugs IS
    'Comma-separated brand slugs; empty = all brands in trigger category';
