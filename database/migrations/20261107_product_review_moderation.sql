ALTER TABLE product_review
    ADD COLUMN IF NOT EXISTS hidden BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE product_review
    ADD COLUMN IF NOT EXISTS reply VARCHAR(2000);

ALTER TABLE product_review
    ADD COLUMN IF NOT EXISTS reply_author_name VARCHAR(120);

ALTER TABLE product_review
    ADD COLUMN IF NOT EXISTS replied_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_product_review_hidden_created
    ON product_review (hidden, created_at DESC);
