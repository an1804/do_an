-- Backfill "Thương hiệu" for existing accessories when brand is clear from the product name.
-- Skip generic no-brand items (củ sạc / sạc dự phòng / dây sạc / túi đựng) — set manually in admin.

INSERT INTO product_spec (product_id, label, value, sort_order)
SELECT p.id, 'Thương hiệu', v.brand_label, -1
FROM product p
JOIN category c ON c.id = p.category_id
JOIN (
    VALUES
        ('airpods-pro-2', 'Apple'),
        ('sony-wh-1000xm5', 'Sony'),
        ('galaxy-buds3-pro', 'Samsung'),
        ('op-lung-iphone-16-pro', 'Apple'),
        ('logitech-mx-master-3s', 'Logitech'),
        ('ban-phim-logitech-k380', 'Logitech'),
        ('usb-sandisk-64gb', 'SanDisk')
) AS v(slug, brand_label) ON v.slug = p.slug
WHERE c.slug = 'accessory'
  AND NOT EXISTS (
      SELECT 1
      FROM product_spec ps
      WHERE ps.product_id = p.id
        AND lower(trim(ps.label)) = lower('Thương hiệu')
  );
