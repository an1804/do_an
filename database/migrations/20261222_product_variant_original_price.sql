-- List/compare-at price per SKU so each storage model can have its own discount.

ALTER TABLE product_variant
    ADD COLUMN IF NOT EXISTS original_price BIGINT;

UPDATE product_variant pv
SET original_price = p.original_price
FROM product p
WHERE pv.product_id = p.id
  AND pv.original_price IS NULL
  AND p.original_price IS NOT NULL
  AND p.original_price > pv.unit_price;
