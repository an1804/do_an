-- Fold phones are their own product type, so Android / iPhone filters
-- and similar-product suggestions no longer mix them with slab phones.

UPDATE product_spec s
SET value = 'Điện thoại gập'
FROM product p
WHERE s.product_id = p.id
  AND p.slug = 'iphone-duo'
  AND lower(s.label) = lower('Loại sản phẩm');

INSERT INTO product_spec (product_id, label, value, sort_order)
SELECT p.id,
       'Loại sản phẩm',
       'Điện thoại gập',
       COALESCE((SELECT MAX(s.sort_order) + 1 FROM product_spec s WHERE s.product_id = p.id), 0)
FROM product p
WHERE p.slug = 'iphone-duo'
  AND NOT EXISTS (
      SELECT 1
      FROM product_spec s
      WHERE s.product_id = p.id
        AND lower(s.label) = lower('Loại sản phẩm')
  );
