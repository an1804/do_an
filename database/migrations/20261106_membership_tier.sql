CREATE TABLE IF NOT EXISTS membership_tier (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(32) NOT NULL UNIQUE,
    label VARCHAR(64) NOT NULL,
    min_lifetime_spent BIGINT NOT NULL DEFAULT 0,
    earn_multiplier NUMERIC(6, 2) NOT NULL DEFAULT 1.00,
    sort_order INTEGER NOT NULL DEFAULT 0,
    badge VARCHAR(32) NOT NULL DEFAULT 'STANDARD',
    active BOOLEAN NOT NULL DEFAULT TRUE
);

ALTER TABLE customer ADD COLUMN IF NOT EXISTS membership_tier_code VARCHAR(32);
ALTER TABLE customer ADD COLUMN IF NOT EXISTS lifetime_spent BIGINT;
ALTER TABLE customer ADD COLUMN IF NOT EXISTS tier_manual_locked BOOLEAN;

UPDATE customer SET membership_tier_code = 'STANDARD' WHERE membership_tier_code IS NULL;
UPDATE customer SET lifetime_spent = 0 WHERE lifetime_spent IS NULL;
UPDATE customer SET tier_manual_locked = FALSE WHERE tier_manual_locked IS NULL;

ALTER TABLE customer ALTER COLUMN membership_tier_code SET DEFAULT 'STANDARD';
ALTER TABLE customer ALTER COLUMN lifetime_spent SET DEFAULT 0;
ALTER TABLE customer ALTER COLUMN tier_manual_locked SET DEFAULT FALSE;

ALTER TABLE customer ALTER COLUMN membership_tier_code SET NOT NULL;
ALTER TABLE customer ALTER COLUMN lifetime_spent SET NOT NULL;
ALTER TABLE customer ALTER COLUMN tier_manual_locked SET NOT NULL;

INSERT INTO membership_tier (code, label, min_lifetime_spent, earn_multiplier, sort_order, badge, active)
VALUES
    ('STANDARD', 'Đồng', 0, 1.00, 0, 'STANDARD', TRUE),
    ('SILVER', 'Bạc', 20000000, 1.50, 1, 'SILVER', TRUE),
    ('GOLD', 'Vàng (VIP)', 50000000, 2.00, 2, 'VIP', TRUE),
    ('DIAMOND', 'Kim Cương (VIP)', 100000000, 3.00, 3, 'VIP', TRUE)
ON CONFLICT (code) DO NOTHING;
