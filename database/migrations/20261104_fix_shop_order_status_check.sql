-- Allow READY_FOR_PICKUP (store pickup flow). Old check constraint omitted this status.
ALTER TABLE shop_order DROP CONSTRAINT IF EXISTS shop_order_status_check;

ALTER TABLE shop_order
    ADD CONSTRAINT shop_order_status_check
    CHECK (status IN (
        'PENDING',
        'PROCESSING',
        'SHIPPING',
        'READY_FOR_PICKUP',
        'COMPLETED',
        'CANCELLED'
    ));
