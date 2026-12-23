-- Track whether loyalty points for points_discount were actually debited.
-- QR checkout quotes discount at create; debit happens only after payment success.

ALTER TABLE shop_order
    ADD COLUMN IF NOT EXISTS points_redeemed BOOLEAN NOT NULL DEFAULT FALSE;

-- Legacy unpaid QR orders that already debited at create: mark redeemed so cancel can refund.
UPDATE shop_order
SET points_redeemed = TRUE
WHERE points_discount > 0
  AND paid_at IS NULL
  AND status = 'PENDING'
  AND points_redeemed = FALSE;
