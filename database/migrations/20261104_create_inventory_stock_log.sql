-- Audit trail for seller inventory adjustments and sales stock outs.
CREATE TABLE IF NOT EXISTS inventory_stock_log (
    id BIGSERIAL PRIMARY KEY,
    variant_id BIGINT NOT NULL REFERENCES product_variant (id),
    seller_id BIGINT NOT NULL REFERENCES seller (id),
    actor_email VARCHAR(255) NOT NULL,
    change_type VARCHAR(32) NOT NULL,
    quantity_delta INTEGER NOT NULL,
    stock_before INTEGER NOT NULL,
    stock_after INTEGER NOT NULL,
    reference_code VARCHAR(64),
    note VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inventory_stock_log_variant_created
    ON inventory_stock_log (variant_id, created_at DESC);
