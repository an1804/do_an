# Database Documentation

TechStore schema docs and SQL history for `techstoredb`.

## Source of truth

1. SQL under `database/migrations/`
2. this document
3. JPA entities under `backend/.../adapter/out/persistence/entity/`
4. current code behavior

Local/dev currently uses Hibernate `spring.jpa.hibernate.ddl-auto=update`.  
Migrations here are the **documented schema contract** (and for fresh/manual setups), not a Flyway runner yet.

## Tables

| Table | Purpose |
|---|---|
| `account` | Login accounts (`ADMIN` / `SELLER` / `CUSTOMER`) |
| `customer` | Customer profile linked 1-1 to account |
| `seller` | Shop profile linked 1-1 to owner account |
| `seller_staff` | Extra SELLER accounts under one shop |
| `register_otp` | Pending registration OTP challenges |
| `password_reset_otp` | Pending forgot-password OTP challenges |
| `category` | Product categories |
| `product` | Catalog products owned by a seller/shop |
| `product_spec` | Spec rows for a product |
| `product_variant` | Sellable stock variants (storage/color) |
| `inventory_stock_request` | Lệnh chỉnh tồn của Seller, chờ Admin duyệt |
| `shop_order` | Online + POS (`sold_by_email` = người bán POS; online = KPI shop; `paid_at` = xác nhận QR/SePay) |
| `shop_order_item` | Order line items (nguồn gợi ý “thường mua cùng”; `flash_sale_item_id` giữ quota flash đã giữ) |
| `flash_sale_item` | Sản phẩm trong khung flash (`quantity` hạn mức, `sold_quantity` đã bán) |

## Important rules

- Product CRUD is Admin-owned; sellers manage orders/POS and gửi lệnh chỉnh tồn.
- Seller chỉnh tồn thủ công tạo `inventory_stock_request` trạng thái `PENDING`; tồn `product_variant.stock` chỉ đổi khi Admin duyệt.
- Mỗi biến thể chỉ có một lệnh `PENDING`. Khi duyệt, tồn mới = tồn hiện tại + độ lệch lúc gửi, để không hoàn hàng đã bán POS/online trong lúc chờ.
- Admin vẫn được sửa tồn trực tiếp; lệnh `PENDING` của biến thể đó bị hủy.
- `product.status`: `ACTIVE` | `HIDDEN`
- Order status lifecycle:
  - `SHIP`: `PROCESSING` → `SHIPPING` → `COMPLETED`
  - `STORE`: `PROCESSING` → `READY_FOR_PICKUP` → `COMPLETED`
  - `CANCELLED` only from `PENDING` / `PROCESSING`
  - Paid `QR_TRANSFER` orders cannot be cancelled until a refund flow exists
- Payment:
  - `SHIP` → `QR_TRANSFER` only
  - `STORE` / POS → `QR_TRANSFER` or `STORE_CASH`
- Low-stock threshold for UI/API flags: stock `< 5`
- `sales_channel`: `ONLINE` | `POS` — kênh tạo đơn (báo cáo Online vs POS). Online nhận tại CH vẫn là `ONLINE`.
- `sold_by_email`: KPI cá nhân (POS lúc bán; O2O khi NV hoàn tất nhận tại CH) — **không** dùng để phân kênh doanh thu
  - Online orders: không gắn seller lúc tạo; O2O gán khi COMPLETED
- Seller progress: `GET /api/seller/orders?mine=sold`

## Migrations

- `20261028_create_account.sql` — early auth tables
- `20261031_create_register_otp.sql` — OTP table
- `20261104_baseline_schema.sql` — full current schema snapshot (`CREATE IF NOT EXISTS`)
- `20261104_add_order_sold_by_email.sql` — POS `sold_by_email`
- `20261104_fix_shop_order_status_check.sql` — allow status `READY_FOR_PICKUP`
- `20261124_create_password_reset_otp.sql` — forgot-password OTP table
- `20261221_checkout_flash_quota.sql` — flash sale quantity/sold + order item flash reservation
- `20261222_product_variant_active.sql` — SKU `active` để admin tắt dung lượng/màu không xóa lịch sử
- `20261222_normalize_product_specs.sql` — chuẩn hóa nhãn thông số (`Camera` → `Camera sau`, `Cổng` → `Cổng kết nối`)
- `20261222_fill_category_filter_specs.sql` — điền `Thương hiệu`, `Loại sản phẩm` và thuộc tính lọc còn thiếu theo từng ngành hàng
- `20261222_product_variant_original_price.sql` — giá gốc theo từng SKU/dung lượng
- `20261222_product_variant_image.sql` — ảnh đại diện theo SKU/màu
- `20261223_inventory_stock_request.sql` — lệnh chỉnh tồn Seller chờ Admin duyệt
- `20261223_fill_phone_series_specs.sql` — gán series điện thoại cho bộ lọc
- `20261223_fill_battery_capacity_specs.sql` — điền dung lượng pin
- `20261224_fill_phone_screen_size.sql` — khôi phục kích thước inch trên thông số màn hình điện thoại
- `20261224_phone_fold_type_and_price_band.sql` — gán loại Điện thoại gập cho máy gập

Apply manually when needed:

```powershell
psql -h localhost -p 5433 -U postgres -d techstoredb -f database/migrations/20261104_baseline_schema.sql
```
