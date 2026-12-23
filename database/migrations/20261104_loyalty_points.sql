ALTER TABLE customer
    ADD COLUMN IF NOT EXISTS loyalty_points BIGINT NOT NULL DEFAULT 0;

ALTER TABLE shop_order
    ADD COLUMN IF NOT EXISTS loyalty_awarded BOOLEAN NOT NULL DEFAULT FALSE;

CREATE TABLE IF NOT EXISTS loyalty_settings (
    id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    earn_spend_vnd BIGINT NOT NULL DEFAULT 100000,
    earn_points INT NOT NULL DEFAULT 1,
    redeem_vnd_per_point BIGINT NOT NULL DEFAULT 1000,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO loyalty_settings (id, earn_spend_vnd, earn_points, redeem_vnd_per_point)
VALUES (1, 100000, 1, 1000)
ON CONFLICT (id) DO NOTHING;
