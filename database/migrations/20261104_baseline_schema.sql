-- TechStore baseline schema (documented snapshot aligned with current JPA entities).
-- Safe for fresh DBs: uses IF NOT EXISTS. Does not drop existing data.

CREATE TABLE IF NOT EXISTS account (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(32) NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS customer (
    id BIGSERIAL PRIMARY KEY,
    account_id BIGINT NOT NULL UNIQUE REFERENCES account (id),
    phone VARCHAR(20) UNIQUE
);

CREATE TABLE IF NOT EXISTS seller (
    id BIGSERIAL PRIMARY KEY,
    account_id BIGINT NOT NULL UNIQUE REFERENCES account (id),
    shop_name VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS seller_staff (
    id BIGSERIAL PRIMARY KEY,
    seller_id BIGINT NOT NULL REFERENCES seller (id),
    account_id BIGINT NOT NULL UNIQUE REFERENCES account (id),
    staff_role VARCHAR(16) NOT NULL,
    employee_code VARCHAR(32),
    UNIQUE (seller_id, account_id)
);

CREATE TABLE IF NOT EXISTS register_otp (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    code_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    sent_at TIMESTAMPTZ NOT NULL,
    attempt_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS category (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(32) NOT NULL UNIQUE,
    label VARCHAR(64) NOT NULL
);

CREATE TABLE IF NOT EXISTS product (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(160) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    category_id BIGINT NOT NULL REFERENCES category (id),
    seller_id BIGINT NOT NULL REFERENCES seller (id),
    price BIGINT NOT NULL,
    original_price BIGINT,
    image VARCHAR(512) NOT NULL,
    short_description VARCHAR(500) NOT NULL,
    status VARCHAR(16) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_spec (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES product (id) ON DELETE CASCADE,
    label VARCHAR(64) NOT NULL,
    value VARCHAR(255) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS product_variant (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES product (id),
    storage VARCHAR(64) NOT NULL,
    color VARCHAR(64) NOT NULL,
    color_name VARCHAR(64) NOT NULL,
    stock INTEGER NOT NULL,
    unit_price BIGINT NOT NULL,
    original_price BIGINT,
    image VARCHAR(512),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    UNIQUE (product_id, storage, color)
);

CREATE TABLE IF NOT EXISTS inventory_stock_request (
    id BIGSERIAL PRIMARY KEY,
    variant_id BIGINT NOT NULL REFERENCES product_variant (id),
    seller_id BIGINT NOT NULL REFERENCES seller (id),
    requested_by_email VARCHAR(255) NOT NULL,
    stock_before INTEGER NOT NULL,
    requested_stock INTEGER NOT NULL,
    quantity_delta INTEGER NOT NULL,
    status VARCHAR(16) NOT NULL,
    reviewed_by_email VARCHAR(255),
    reviewed_at TIMESTAMPTZ,
    review_note VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inventory_stock_request_seller_status_created
    ON inventory_stock_request (seller_id, status, created_at DESC);

CREATE UNIQUE INDEX IF NOT EXISTS uq_inventory_stock_request_pending_variant
    ON inventory_stock_request (variant_id)
    WHERE status = 'PENDING';


CREATE TABLE IF NOT EXISTS shop_order (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(32) NOT NULL UNIQUE,
    status VARCHAR(24) NOT NULL,
    delivery_type VARCHAR(16) NOT NULL,
    payment_method VARCHAR(24) NOT NULL,
    sales_channel VARCHAR(16) NOT NULL DEFAULT 'ONLINE',
    customer_title VARCHAR(8) NOT NULL,
    customer_name VARCHAR(120) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    city VARCHAR(80) NOT NULL,
    district VARCHAR(80) NOT NULL,
    address VARCHAR(255) NOT NULL,
    voucher_code VARCHAR(32),
    subtotal BIGINT NOT NULL,
    voucher_discount BIGINT NOT NULL,
    points_discount BIGINT NOT NULL,
    total BIGINT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    sold_by_email VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS shop_order_item (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES shop_order (id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL,
    product_slug VARCHAR(160) NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    product_image VARCHAR(512) NOT NULL,
    storage VARCHAR(64),
    color VARCHAR(64),
    color_name VARCHAR(64),
    quantity INTEGER NOT NULL,
    unit_price BIGINT NOT NULL,
    line_total BIGINT NOT NULL
);
