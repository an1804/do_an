ALTER TABLE seller_staff
    ADD COLUMN IF NOT EXISTS employee_code VARCHAR(32);

CREATE UNIQUE INDEX IF NOT EXISTS ux_seller_staff_employee_code
    ON seller_staff (employee_code)
    WHERE employee_code IS NOT NULL;
