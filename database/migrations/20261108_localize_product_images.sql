-- Point catalog product images at local files under frontend/public/products/{slug}.jpg
-- (generated from seed; run after downloading assets via scripts/localize-product-images.py)

UPDATE product
SET image = '/products/' || slug || '.jpg'
WHERE image LIKE 'https://images.unsplash.com/%'
   OR image LIKE 'https://res.cloudinary.com/%';
