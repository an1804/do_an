-- Distinguish POS checkout from online orders (incl. receive-at-store O2O).
-- sold_by_email is for staff KPI only and must NOT define POS vs online revenue.

ALTER TABLE shop_order
    ADD COLUMN IF NOT EXISTS sales_channel VARCHAR(16) NOT NULL DEFAULT 'ONLINE';

COMMENT ON COLUMN shop_order.sales_channel IS
    'ONLINE = web checkout (SHIP or STORE pickup); POS = seller counter sale';

-- Backfill true POS sales from inventory stock logs
UPDATE shop_order o
SET sales_channel = 'POS'
WHERE EXISTS (
    SELECT 1
    FROM inventory_stock_log l
    WHERE l.reference_code = o.code
      AND upper(trim(l.change_type)) = 'POS_SALE'
);

-- Fallback: completed immediately at create with sold_by set and STORE delivery
-- (legacy POS rows without matching stock log)
UPDATE shop_order o
SET sales_channel = 'POS'
WHERE o.sales_channel = 'ONLINE'
  AND o.delivery_type = 'STORE'
  AND o.sold_by_email IS NOT NULL
  AND trim(o.sold_by_email) <> ''
  AND o.completed_at IS NOT NULL
  AND o.created_at IS NOT NULL
  AND abs(extract(epoch FROM (o.completed_at - o.created_at))) < 5
  AND NOT EXISTS (
      SELECT 1
      FROM inventory_stock_log l
      WHERE l.reference_code = o.code
        AND upper(trim(l.change_type)) = 'ONLINE_SALE'
  );
