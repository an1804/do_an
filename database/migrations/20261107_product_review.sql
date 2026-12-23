CREATE TABLE IF NOT EXISTS product_review (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL,
    account_id BIGINT NOT NULL,
    author_name VARCHAR(120) NOT NULL,
    rating SMALLINT NOT NULL,
    comment VARCHAR(2000) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT ck_product_review_rating CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT uq_product_review_product_account UNIQUE (product_id, account_id)
);

CREATE INDEX IF NOT EXISTS idx_product_review_product_created
    ON product_review (product_id, created_at DESC);
