-- Personal POS attribution only. Online orders are shop-level KPI (no handled_by).
ALTER TABLE shop_order
    ADD COLUMN IF NOT EXISTS sold_by_email VARCHAR(255);

CREATE INDEX IF NOT EXISTS idx_shop_order_sold_by_email
    ON shop_order (sold_by_email);
