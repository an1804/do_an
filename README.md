# TechStore

Website thương mại điện tử đồ công nghệ, tích hợp **hai kiểu gợi ý sản phẩm** và thanh toán QR qua **SePay** (VietQR + webhook).

## Stack

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Axios
- Backend: Spring Boot 3.5, Java 21, Spring Security, JPA (hexagonal / ports & adapters — see `AGENTS.md`)
- Database: PostgreSQL (schema docs + SQL history in `database/migrations/`; local/dev dùng `ddl-auto=update`)

## Chạy frontend

```powershell
cd E:\do_an\frontend
npm install
npm run dev
```

http://localhost:3000

## Chạy backend

TechStore dùng Postgres riêng: container `techstoredb`, máy host port **5433**.

Tạo database Docker (một lần):

```powershell
docker run --name techstoredb -e POSTGRES_DB=techstoredb -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=TechStoreDb@2026 -e TZ=UTC -p 5433:5432 -d postgres
```

Nếu container đã có:

```powershell
docker start techstoredb
```

```powershell
cd E:\do_an\backend
copy src\main\resources\application.properties.example src\main\resources\application.properties
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.jvmArguments=-Duser.timezone=UTC"
```

http://localhost:8081/api/health

Catalog (public, không cần đăng nhập):

- `GET /api/categories`
- `GET /api/products?category=phone&q=`
- `GET /api/products/{slug}`
- `GET /api/products/{slug}/frequently-bought-together?limit=8` — gợi ý kiểu 2 (thường mua cùng, từ đơn `COMPLETED`)
- `GET /api/products/{slug}/compatible-accessories?limit=8` — phụ kiện khớp `Tương thích` / `Mã model`

Auth (public):

- `POST /api/auth/register` → OTP email → `POST /api/auth/register/verify`
- `POST /api/auth/forgot-password` → OTP → `POST /api/auth/forgot-password/reset` (UI `/forgot-password`)
- `POST /api/auth/login` / `refresh` / `logout` ; `GET /api/auth/session`

Gợi ý sản phẩm:

- **Kiểu 1 – Đã xem gần đây:** frontend `localStorage` (`RecentlyViewedBar` trên trang chủ)
- **Kiểu 2 – Thường mua cùng:** backend thống kê đồng xuất hiện trong `shop_order_item`
- **PDP 3 lớp:** (1) Thường mua cùng → (2) Phụ kiện tương thích (spec `Tương thích` trên phụ kiện, `Mã model` hoặc slug máy) → (3) Sản phẩm cùng danh mục

Đơn hàng (public guest checkout):

- `POST /api/orders` — tạo đơn từ giỏ hàng
- `GET /api/orders/{code}` — xem đơn theo mã
- `GET /api/orders/{code}/payment` — thông tin QR SePay / VietQR + trạng thái đã thanh toán

Thanh toán theo hình thức giao:

- `SHIP` (giao tận nơi): chỉ `QR_TRANSFER` (SePay)
- `STORE` (nhận siêu thị): `STORE_CASH` hoặc `QR_TRANSFER`
- Đơn QR online tạo ở `PENDING` (chưa `paid_at`) đến khi xác nhận thanh toán → `PROCESSING` + `paid_at`
- **Xác nhận chính (kiểu band-room):** `GET /api/orders/{code}/payment` poll SePay Transactions API nếu có `app.sepay.api-access-token` (local không cần tunnel)
- Nội dung CK / VietQR = **mã đơn** (`TSxxxx`); khớp **đúng số tiền**; hết hạn `app.sepay.payment-expiration-seconds` (mặc định 300s / 5 phút) → `CANCELLED` + hoàn tồn
- **Dự phòng:** `POST /api/payments/sepay/webhook` (header `X-Secret-Key`); cần URL public
- Cấu hình `app.sepay.*` trong `application.properties` (xem `.example`)

Admin (cookie JWT, role ADMIN) — catalog + tạo tài khoản seller:

- `GET /api/admin/products`
- `POST /api/admin/products`
- `PUT /api/admin/products/{id}`
- `DELETE /api/admin/products/{id}` (ẩn SP)
- `GET /api/admin/seller-accounts`
- `POST /api/admin/seller-accounts`

Seller (cookie JWT, role SELLER) — bán hàng, không sửa catalog / không tạo seller:

- `GET /api/seller/products` (chỉ xem)
- `GET /api/seller/staff` (chỉ xem)
- `GET /api/seller/inventory?q=&lowStockOnly=` — kho biến thể (ảnh, SKU, stockStatus)
- `PUT /api/seller/inventory/{variantId}/stock` — cập nhật tồn (+ audit log)
- `GET /api/seller/inventory/{variantId}/movements` — nhật ký kiểm kho
- `GET /api/seller/orders?status=&deliveryType=&mine=` (`mine=sold` = KPI POS cá nhân; đơn online là KPI shop)
- `PUT /api/seller/orders/{code}/status`
- `POST /api/seller/pos/sales` — bán tại quầy (POS)
- `GET /api/seller/reports/sales?period=day|month&date=yyyy-MM-dd&branch=` — doanh số shop theo ngày/tháng theo chi nhánh

Luồng đơn seller:

- Đơn mới QR online: `PENDING` (đã trừ tồn; chờ SePay) → sau thanh toán `PROCESSING`
- Đơn `STORE_CASH` online: `PROCESSING` ngay (`paid_at` ghi nhận)
- Giao tận nơi (`SHIP`): `PENDING`/`PROCESSING` → `SHIPPING` → `COMPLETED`
- Nhận siêu thị (`STORE`): `PENDING`/`PROCESSING` → `READY_FOR_PICKUP` → `COMPLETED`
- POS tại quầy: tạo đơn `STORE` + `COMPLETED` ngay, trừ tồn, thanh toán `STORE_CASH` hoặc `QR_TRANSFER` (đã `paid_at`)
- Có thể `CANCELLED` khi còn `PENDING` / `PROCESSING`

UI admin: `/admin/dashboard`, `/admin/products`, `/admin/products/new`, `/admin/products/{id}/edit`, `/admin/sellers`  
UI seller: `/seller/dashboard`, `/seller/products` (xem), `/seller/inventory`, `/seller/orders`, `/seller/pos`, `/seller/reports`, `/seller/staff` (xem)

Role hệ thống vẫn chỉ 3 loại: **ADMIN / SELLER / CUSTOMER**.

Một shop (`TechStore Official`) có thể có nhiều tài khoản role **SELLER** (chung kho/đơn/POS).  
Chỉ Admin tạo thêm tại `/admin/sellers` hoặc `POST /api/admin/seller-accounts`.

Seed mặc định:

- Admin: `admin@techstore.local` / `Admin@123`
- Seller gốc: `seller@techstore.local` / `Seller@123`

Lần chạy backend đầu tiên seed 7 danh mục và 53 sản phẩm mock vào `techstoredb`. Frontend đọc catalog qua API, không còn list trong `lib/products.ts`.

TechStore dùng cổng **8081** (không dùng 8080 — cổng đó thường bị chiếm).
Nếu báo `Port 8081 was already in use` thì backend **đã chạy**, chỉ việc mở link trên, **đừng** gõ `spring-boot:run` lần nữa.

Tài khoản seed:

- Admin: `admin@techstore.local` / `Admin@123`
- Seller: `seller@techstore.local` / `Seller@123` (Admin tạo thêm seller ở `/admin/sellers`)
