CREATE TABLE IF NOT EXISTS voucher (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(32) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(500) NOT NULL DEFAULT '',
    discount_type VARCHAR(16) NOT NULL,
    discount_value BIGINT NOT NULL,
    max_discount BIGINT,
    min_order_amount BIGINT NOT NULL DEFAULT 0,
    total_quantity INT NOT NULL DEFAULT 0,
    remaining_quantity INT NOT NULL DEFAULT 0,
    starts_at TIMESTAMPTZ,
    ends_at TIMESTAMPTZ,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE voucher ADD COLUMN IF NOT EXISTS total_quantity INT NOT NULL DEFAULT 100;
ALTER TABLE voucher ADD COLUMN IF NOT EXISTS remaining_quantity INT NOT NULL DEFAULT 100;

INSERT INTO voucher (code, title, description, discount_type, discount_value, max_discount, min_order_amount, total_quantity, remaining_quantity, ends_at, active)
VALUES
    ('TECH100K', 'Giảm 100.000đ', 'Đơn từ 5 triệu', 'FIXED', 100000, NULL, 5000000, 100, 100, TIMESTAMPTZ '2026-12-31 23:59:59+07', TRUE),
    ('TECH50K', 'Giảm 50.000đ', 'Đơn từ 2 triệu', 'FIXED', 50000, NULL, 2000000, 200, 200, TIMESTAMPTZ '2026-12-31 23:59:59+07', TRUE),
    ('TECH10', 'Giảm 10%', 'Tối đa 300.000đ · đơn từ 1 triệu', 'PERCENT', 10, 300000, 1000000, 150, 150, TIMESTAMPTZ '2026-12-31 23:59:59+07', TRUE)
ON CONFLICT (code) DO NOTHING;
