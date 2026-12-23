-- Restore phone screen size on "Màn hình" after admin saves dropped the inch value.
-- Sources: catalog seed, product descriptions already stored on the shop,
-- and the published size of the named model when the shop copy omitted inch.
-- Fold phones use the inner screen size.

UPDATE product_spec s
SET value = v.size || ' inch ' || s.value
FROM product p
JOIN (
    VALUES
        ('iphone-15', '6.1'),
        ('iphone-16', '6.1'),
        ('iphone-16-pro', '6.3'),
        ('iphone-17', '6.3'),
        ('iphone-air', '6.5'),
        ('iphone-17-pro-max', '6.9'),
        ('iphone-18-pro-max', '6.9'),
        ('iphone-duo', '7.6'),
        ('samsung-galaxy-s25-ultra', '6.9'),
        ('samsung-galaxy-s26-5g', '6.3'),
        ('samsung-galaxy-s26-ultra-5g', '6.9'),
        ('samsung-galaxy-a57-5g', '6.7'),
        ('xiaomi-15', '6.36')
) AS v(slug, size) ON p.slug = v.slug
WHERE s.product_id = p.id
  AND lower(s.label) = 'màn hình'
  AND s.value !~* '[0-9]+([.,][0-9]+)?\s*inch';
