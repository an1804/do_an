-- Catalog SKUs can be turned off without deleting order/stock history.

ALTER TABLE product_variant
    ADD COLUMN IF NOT EXISTS active BOOLEAN NOT NULL DEFAULT TRUE;
