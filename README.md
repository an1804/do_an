# TechStore

Website thương mại điện tử đồ công nghệ (hệ thống gợi ý sản phẩm làm sau).

## Stack

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Axios
- Backend: Spring Boot 3.5, Java 21, Spring Security, JPA
- Database: PostgreSQL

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

Đơn hàng (public guest checkout):

- `POST /api/orders` — tạo đơn từ giỏ hàng
- `GET /api/orders/{code}` — xem đơn theo mã

Thanh toán theo hình thức giao:

- `SHIP` (giao tận nơi): chỉ `QR_TRANSFER`
- `STORE` (nhận siêu thị): `STORE_CASH` hoặc `QR_TRANSFER`

Seller (cookie JWT, role SELLER):

- `GET /api/seller/products`
- `POST /api/seller/products`
- `PUT /api/seller/products/{id}`
- `DELETE /api/seller/products/{id}` (ẩn SP)
- `GET /api/seller/inventory?q=&lowStockOnly=`
- `PUT /api/seller/inventory/{variantId}/stock`
- `GET /api/seller/orders?status=&deliveryType=`
- `PUT /api/seller/orders/{code}/status`
- `POST /api/seller/pos/sales` — bán tại quầy (POS)

Luồng đơn seller:

- Đơn mới (online): `PROCESSING` (trừ tồn kho theo biến thể)
- Giao tận nơi (`SHIP`): `PROCESSING` → `SHIPPING` → `COMPLETED`
- Nhận siêu thị (`STORE`): `PROCESSING` → `READY_FOR_PICKUP` → `COMPLETED`
- POS tại quầy: tạo đơn `STORE` + `COMPLETED` ngay, trừ tồn, thanh toán `STORE_CASH` hoặc `QR_TRANSFER`
- Có thể `CANCELLED` khi còn `PENDING` / `PROCESSING`

UI seller: `/seller/dashboard`, `/seller/products`, `/seller/inventory`, `/seller/orders`, `/seller/pos`, `/seller/staff`

Role hệ thống vẫn chỉ 3 loại: **ADMIN / SELLER / CUSTOMER**.

Một shop (`TechStore Official`) có thể có nhiều tài khoản role **SELLER** (chung kho/đơn/POS).  
Tạo thêm tại `/seller/staff` hoặc `POST /api/seller/staff`.

Seed mặc định:

- Admin: `admin@techstore.local` / `Admin@123`
- Seller gốc: `seller@techstore.local` / `Seller@123`

Lần chạy backend đầu tiên seed 7 danh mục và 53 sản phẩm mock vào `techstoredb`. Frontend đọc catalog qua API, không còn list trong `lib/products.ts`.

TechStore dùng cổng **8081** (không dùng 8080 — cổng đó thường bị chiếm).
Nếu báo `Port 8081 was already in use` thì backend **đã chạy**, chỉ việc mở link trên, **đừng** gõ `spring-boot:run` lần nữa.

Tài khoản seed:

- Admin: `admin@techstore.local` / `Admin@123`
- Seller: `seller@techstore.local` / `Seller@123` (tạo thêm seller cùng shop ở `/seller/staff`)
