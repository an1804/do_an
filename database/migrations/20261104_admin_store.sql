CREATE TABLE IF NOT EXISTS store (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL DEFAULT '',
    address VARCHAR(255) NOT NULL,
    city VARCHAR(80) NOT NULL,
    district VARCHAR(80) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE seller_staff
    ADD COLUMN IF NOT EXISTS store_id BIGINT REFERENCES store (id);

INSERT INTO store (name, phone, address, city, district, active)
SELECT
    'TechStore Cầu Giấy',
    '02473001866',
    'TechStore Cầu Giấy',
    'Hà Nội',
    'Cầu Giấy',
    TRUE
WHERE NOT EXISTS (
    SELECT 1 FROM store WHERE name = 'TechStore Cầu Giấy'
);
