ALTER TABLE shop_order
    ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;

UPDATE shop_order
SET completed_at = created_at
WHERE status = 'COMPLETED'
  AND completed_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_shop_order_phone_completed
    ON shop_order (customer_phone, status, completed_at DESC);
