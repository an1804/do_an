-- Canonical customer-facing spec labels. Safe to re-run.
-- Missing template values are filled by SpecTemplateNormalizeRunner on backend start.

UPDATE product_spec ps
SET label = 'Camera sau'
FROM product p
JOIN category c ON c.id = p.category_id
WHERE ps.product_id = p.id
  AND c.slug IN ('phone', 'tablet')
  AND lower(ps.label) = 'camera';

UPDATE product_spec ps
SET label = 'Cổng kết nối'
FROM product p
JOIN category c ON c.id = p.category_id
WHERE ps.product_id = p.id
  AND c.slug <> 'accessory'
  AND lower(ps.label) = 'cổng';

UPDATE product_spec ps
SET label = 'Chip'
FROM product p
JOIN category c ON c.id = p.category_id
WHERE ps.product_id = p.id
  AND c.slug IN ('phone', 'tablet')
  AND lower(ps.label) = 'cpu';
