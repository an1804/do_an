-- Representative image per SKU/color. Same color across storages shares one URL.

ALTER TABLE product_variant
    ADD COLUMN IF NOT EXISTS image VARCHAR(512);
