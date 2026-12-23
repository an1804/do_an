-- Assign phone series from admin-managed spec "Series".
-- Values are series slugs. A phone may belong to more than one series.

INSERT INTO product_spec (product_id, label, value, sort_order)
SELECT p.id,
       'Series',
       v.value,
       COALESCE((SELECT MAX(s.sort_order) + 1 FROM product_spec s WHERE s.product_id = p.id), 0)
FROM product p
JOIN (
    VALUES
        ('iphone-16-pro', 'iphone-16'),
        ('iphone-16-pro-256gb', 'iphone-16'),
        ('iphone-16', 'iphone-16'),
        ('iphone-16-128gb', 'iphone-16'),
        ('iphone-18-pro-max', 'iphone-18'),
        ('iphone-duo', 'iphone-duo'),
        ('iphone-17-pro-max', 'iphone-17'),
        ('iphone-17', 'iphone-17'),
        ('iphone-15', 'iphone-15'),
        ('iphone-air', 'iphone-air'),
        ('samsung-galaxy-s25-ultra', 'galaxy-s25, galaxy-s'),
        ('samsung-galaxy-a56', 'galaxy-a'),
        ('xiaomi-15', 'xiaomi-15'),
        ('oppo-reno13-256gb', 'reno')
) AS v(slug, value) ON p.slug = v.slug
WHERE NOT EXISTS (
    SELECT 1
    FROM product_spec s
    WHERE s.product_id = p.id
      AND lower(s.label) = 'series'
);
