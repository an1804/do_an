-- Seller stock changes wait for admin approval before inventory is updated.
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
