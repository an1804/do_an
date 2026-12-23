-- Fill missing battery capacity (mAh) for phones and tablets.
-- Existing non-empty Dung lượng pin values stay unchanged. Pin is left as-is.

INSERT INTO product_spec (product_id, label, value, sort_order)
SELECT p.id,
       'Dung lượng pin',
       v.value,
       COALESCE((SELECT MAX(s.sort_order) + 1 FROM product_spec s WHERE s.product_id = p.id), 0)
FROM product p
JOIN (
    VALUES
        ('iphone-15', '3349 mAh'),
        ('iphone-16', '3561 mAh'),
        ('iphone-16-128gb', '3561 mAh'),
        ('iphone-16-pro', '3582 mAh'),
        ('iphone-16-pro-256gb', '3582 mAh'),
        ('iphone-17-pro-max', '4823 mAh'),
        ('iphone-18-pro-max', '5400 mAh'),
        ('iphone-duo', '5200 mAh'),
        ('samsung-galaxy-s25-ultra', '5000 mAh'),
        ('samsung-galaxy-a56', '5000 mAh'),
        ('xiaomi-15', '5240 mAh'),
        ('oppo-reno13-256gb', '5600 mAh'),
        ('vivo-v40-256gb', '5500 mAh'),
        ('ipad-11-a16-128gb', '7606 mAh'),
        ('ipad-air-m2-11', '7606 mAh'),
        ('ipad-pro-m4-11', '8160 mAh'),
        ('samsung-galaxy-tab-a9-plus', '7040 mAh'),
        ('motorola-tab-g70', '7700 mAh'),
        ('samsung-galaxy-tab-s10-fe', '8000 mAh'),
        ('honor-pad-9', '8300 mAh'),
        ('xiaomi-pad-7', '8850 mAh'),
        ('oppo-pad-3', '9510 mAh'),
        ('xiaomi-redmi-pad-pro', '10000 mAh'),
        ('lenovo-tab-p12', '10200 mAh'),
        ('samsung-galaxy-tab-s10-ultra', '11200 mAh')
) AS v(slug, value) ON p.slug = v.slug
WHERE NOT EXISTS (
    SELECT 1
    FROM product_spec s
    WHERE s.product_id = p.id
      AND lower(s.label) = 'dung lượng pin'
);
