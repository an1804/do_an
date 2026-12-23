CREATE TABLE IF NOT EXISTS gift_voucher_campaign (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description VARCHAR(500) NOT NULL DEFAULT '',
    trigger_category_slug VARCHAR(64) NOT NULL,
    redeem_category_slug VARCHAR(64) NOT NULL,
    reward_amount_vnd BIGINT NOT NULL,
    valid_days INT NOT NULL DEFAULT 30,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS customer_gift_voucher (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(40) NOT NULL UNIQUE,
    campaign_id BIGINT NOT NULL REFERENCES gift_voucher_campaign (id),
    customer_phone VARCHAR(20) NOT NULL,
    reward_amount_vnd BIGINT NOT NULL,
    redeem_category_slug VARCHAR(64) NOT NULL,
    source_order_code VARCHAR(32) NOT NULL,
    issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    used BOOLEAN NOT NULL DEFAULT FALSE,
    used_order_code VARCHAR(32),
    UNIQUE (campaign_id, source_order_code)
);

CREATE INDEX IF NOT EXISTS idx_customer_gift_voucher_phone
    ON customer_gift_voucher (customer_phone);

INSERT INTO gift_voucher_campaign (name, description, trigger_category_slug, redeem_category_slug, reward_amount_vnd, valid_days, active)
SELECT
    'Mua điện thoại tặng phiếu phụ kiện 300K',
    'Hoàn tất đơn có điện thoại → nhận phiếu 300.000đ mua phụ kiện, hiệu lực 30 ngày',
    'phone',
    'accessory',
    300000,
    30,
    TRUE
WHERE NOT EXISTS (
    SELECT 1 FROM gift_voucher_campaign WHERE name = 'Mua điện thoại tặng phiếu phụ kiện 300K'
);
