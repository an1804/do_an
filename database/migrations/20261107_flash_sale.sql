CREATE TABLE IF NOT EXISTS flash_sale_slot (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_flash_sale_slot_window
    ON flash_sale_slot (active, starts_at, ends_at);

CREATE TABLE IF NOT EXISTS flash_sale_item (
    id BIGSERIAL PRIMARY KEY,
    slot_id BIGINT NOT NULL REFERENCES flash_sale_slot (id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL,
    flash_price BIGINT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT uq_flash_sale_item_slot_product UNIQUE (slot_id, product_id)
);

CREATE INDEX IF NOT EXISTS idx_flash_sale_item_slot
    ON flash_sale_item (slot_id, sort_order);
