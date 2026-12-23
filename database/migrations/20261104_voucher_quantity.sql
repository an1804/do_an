ALTER TABLE voucher ADD COLUMN IF NOT EXISTS total_quantity INT NOT NULL DEFAULT 100;
ALTER TABLE voucher ADD COLUMN IF NOT EXISTS remaining_quantity INT NOT NULL DEFAULT 100;

UPDATE voucher
SET total_quantity = 100,
    remaining_quantity = 100
WHERE total_quantity IS NULL OR total_quantity = 0;
