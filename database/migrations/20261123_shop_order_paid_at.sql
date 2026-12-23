-- QR / SePay payment confirmation timestamp on shop orders.
ALTER TABLE shop_order
    ADD COLUMN IF NOT EXISTS paid_at TIMESTAMPTZ;

COMMENT ON COLUMN shop_order.paid_at IS
    'Set when QR_TRANSFER payment is confirmed (SePay IPN); null means unpaid for QR online orders';

-- POS and cash-at-store historical rows: treat as already paid.
UPDATE shop_order
SET paid_at = COALESCE(completed_at, created_at)
WHERE paid_at IS NULL
  AND (
      payment_method = 'STORE_CASH'
      OR sales_channel = 'POS'
      OR status IN ('COMPLETED', 'SHIPPING', 'READY_FOR_PICKUP')
  );
