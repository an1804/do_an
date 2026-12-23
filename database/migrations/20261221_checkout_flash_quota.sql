-- Flash sale quota, order-line flash reservation, and documented defaults.

ALTER TABLE flash_sale_item
    ADD COLUMN IF NOT EXISTS quantity INTEGER NOT NULL DEFAULT 10;

ALTER TABLE flash_sale_item
    ADD COLUMN IF NOT EXISTS sold_quantity INTEGER NOT NULL DEFAULT 0;

ALTER TABLE shop_order_item
    ADD COLUMN IF NOT EXISTS flash_sale_item_id BIGINT;

UPDATE flash_sale_item
SET quantity = 10
WHERE quantity IS NULL OR quantity < 1;
