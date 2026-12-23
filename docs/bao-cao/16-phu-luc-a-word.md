> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file bằng chế độ xem trước Markdown, bôi đen từ tiêu đề "PHỤ LỤC" đến hết Hình PL.1 (trước khối mã PlantUML) rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn". Phụ lục này đặt sau Tài liệu tham khảo. Hình PL.1 vẽ theo mã PlantUML ở cuối file.

---

# PHỤ LỤC. ĐẶC TẢ CÁC USE CASE HỖ TRỢ

Phụ lục này trình bày ba use case hỗ trợ ít quan trọng hơn nghiệp vụ mua bán (UC-01, UC-02, UC-03) và sơ đồ tuần tự của use case theo dõi đơn hàng (UC-08). Các use case này được liệt kê trong Bảng 3.5 của mục 3.3.2.

## 1. Đặc tả UC-01: Đăng ký tài khoản

**Bảng PL.1.** Đặc tả use case UC-01: Đăng ký tài khoản

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-01 |
| Tên use case | Đăng ký tài khoản |
| Mục tiêu | Cho phép khách tạo tài khoản khách hàng để mua hàng và theo dõi đơn. |
| Tác nhân chính | Khách hàng |
| Yêu cầu liên quan | FR-01 |
| Kích hoạt | Khách chọn đăng ký tài khoản. |
| Tiền điều kiện | Khách chưa đăng nhập; email và số điện thoại chưa được đăng ký. |
| Hậu điều kiện | Tài khoản khách hàng được tạo sau khi xác minh email; khách được đăng nhập tự động. |

**Luồng chính**

1. Khách mở trang đăng ký.
2. Khách nhập họ tên, email, số điện thoại và mật khẩu (tối thiểu 6 ký tự), rồi gửi biểu mẫu.
3. Hệ thống kiểm tra dữ liệu đầu vào và kiểm tra email, số điện thoại chưa được đăng ký.
4. Hệ thống gửi mã xác nhận qua email. Mã có hiệu lực trong 120 giây.
5. Khách nhập mã xác nhận.
6. Hệ thống kiểm tra mã, tạo tài khoản khách hàng với mật khẩu đã băm và cấp phiên đăng nhập.

**Luồng thay thế và ngoại lệ**

- Dữ liệu không hợp lệ hoặc mật khẩu dưới 6 ký tự: hệ thống báo lỗi và yêu cầu nhập lại.
- Email hoặc số điện thoại đã được đăng ký: hệ thống báo lỗi, không tạo tài khoản.
- Khách chưa nhận được mã: có thể yêu cầu gửi lại sau 60 giây kể từ lần gửi trước.
- Mã xác nhận sai: hệ thống báo lỗi. Sau 5 lần nhập sai, khách phải yêu cầu gửi lại mã.
- Mã đã hết hạn: khách phải yêu cầu gửi lại mã.

**Quy tắc nghiệp vụ**

- Mỗi email và mỗi số điện thoại chỉ gắn với một tài khoản khách hàng.
- Mật khẩu không được lưu dạng văn bản gốc, chỉ lưu giá trị băm.
- Mã xác nhận cũng được lưu dạng băm và bị xóa sau khi đăng ký thành công.

## 2. Đặc tả UC-02: Đăng nhập và đăng xuất

**Bảng PL.2.** Đặc tả use case UC-02: Đăng nhập và đăng xuất

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-02 |
| Tên use case | Đăng nhập và đăng xuất |
| Mục tiêu | Xác thực người dùng để truy cập đúng quyền; kết thúc phiên làm việc khi đăng xuất. |
| Tác nhân chính | Khách hàng, Seller, Admin |
| Yêu cầu liên quan | FR-01, FR-16 |
| Kích hoạt | Người dùng chọn đăng nhập, đăng xuất hoặc quên mật khẩu. |
| Tiền điều kiện | Đăng nhập: tài khoản tồn tại và đang được bật. |
| Hậu điều kiện | Đăng nhập thành công: có phiên xác thực hợp lệ. Đăng xuất: phiên bị xóa khỏi trình duyệt. |

**Luồng chính: đăng nhập**

1. Người dùng mở trang đăng nhập.
2. Người dùng nhập email và mật khẩu rồi gửi.
3. Hệ thống tìm tài khoản theo email và so khớp mật khẩu với giá trị băm.
4. Nếu hợp lệ, hệ thống cấp access token và refresh token dạng JWT, lưu trong cookie httpOnly và trả về thông tin cơ bản của người dùng.
5. Giao diện chuyển người dùng đến khu vực phù hợp với vai trò: khách hàng, Seller hoặc Admin.

**Luồng chính: đăng xuất**

1. Người dùng chọn đăng xuất.
2. Hệ thống xóa cookie chứa access token và refresh token.
3. Giao diện chuyển người dùng về trang chủ.

**Luồng thay thế: quên mật khẩu**

1. Người dùng chọn quên mật khẩu và nhập email.
2. Hệ thống kiểm tra email có tồn tại và tài khoản đang được bật, rồi gửi mã xác nhận qua email. Mã có hiệu lực trong 120 giây; có thể gửi lại sau 60 giây.
3. Người dùng nhập mã xác nhận và mật khẩu mới (tối thiểu 6 ký tự).
4. Hệ thống kiểm tra mã; nếu đúng, cập nhật mật khẩu mới dưới dạng băm.

**Luồng thay thế và ngoại lệ**

- Sai email hoặc mật khẩu: hệ thống báo đăng nhập không hợp lệ.
- Tài khoản đã bị vô hiệu hóa: hệ thống từ chối đăng nhập và báo tài khoản bị khóa.
- Access token hết hạn: hệ thống dùng refresh token để cấp lại phiên; nếu refresh token cũng hết hạn hoặc đã bị thu hồi, người dùng phải đăng nhập lại.
- Không đủ quyền quản trị hoặc quyền Seller: hệ thống từ chối truy cập chức năng tương ứng.
- Quên mật khẩu với email không tồn tại: hệ thống báo email không tồn tại trong hệ thống.

**Quy tắc nghiệp vụ**

- Không trả mật khẩu hoặc giá trị băm trong phản hồi.
- Các API cần đăng nhập chỉ xác định người dùng qua JWT trong cookie.
- Quyền được kiểm tra trước mọi thao tác quản trị và bán hàng.

## 3. Đặc tả UC-03: Xem thông tin tài khoản

**Bảng PL.3.** Đặc tả use case UC-03: Xem thông tin tài khoản

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-03 |
| Tên use case | Xem thông tin tài khoản |
| Mục tiêu | Cho người dùng xem thông tin tài khoản đang đăng nhập theo vai trò. |
| Tác nhân chính | Khách hàng, Seller, Admin |
| Yêu cầu liên quan | FR-02 |
| Kích hoạt | Người dùng đã đăng nhập mở thông tin tài khoản. |
| Tiền điều kiện | Đã đăng nhập và phiên xác thực còn hiệu lực. |
| Hậu điều kiện | Thông tin tài khoản được hiển thị. Không có dữ liệu nào bị thay đổi. |

**Luồng chính**

1. Người dùng mở trang thông tin tài khoản.
2. Hệ thống xác thực phiên và xác định tài khoản đang đăng nhập.
3. Hệ thống trả về thông tin theo vai trò: họ tên, email và số điện thoại (khách hàng); tên shop và vai trò nhân viên (Seller).
4. Giao diện hiển thị thông tin cho người dùng.

**Luồng thay thế và ngoại lệ**

- Phiên không hợp lệ hoặc đã hết hạn: hệ thống từ chối và yêu cầu đăng nhập lại.

**Quy tắc nghiệp vụ**

- Người dùng chỉ xem được thông tin của chính tài khoản đang đăng nhập.
- Hiện tại hệ thống chưa hỗ trợ cập nhật hồ sơ trên giao diện; thông tin chỉ được xem.

## 4. Sơ đồ tuần tự UC-08: Theo dõi đơn hàng của tôi

Khách hàng đã đăng nhập mở danh sách đơn hàng. Hệ thống xác thực phiên, xác định số điện thoại trong hồ sơ khách hàng và chỉ trả về các đơn gắn với số điện thoại đó, kèm trạng thái đơn. Khi khách chọn một đơn, giao diện gọi API chi tiết đơn theo mã đơn để hiển thị sản phẩm, thông tin thanh toán và trạng thái. Thao tác chỉ xem, không làm thay đổi trạng thái đơn. Trình tự được thể hiện trong Hình PL.1.

**Hình PL.1.** Sơ đồ tuần tự UC-08: Theo dõi đơn hàng của tôi

---

# MÃ PLANTUML HÌNH PL.1 (không copy vào báo cáo)

```plantuml
@startuml
skinparam shadowing false
title Sơ đồ tuần tự UC-08: Theo dõi đơn hàng của tôi
actor "Khách hàng" as KH
participant "Giao diện web" as FE
participant "Backend" as BE
database "PostgreSQL" as DB

KH -> FE : Mở danh sách đơn hàng
FE -> BE : GET /api/customer/orders (kèm cookie JWT)
BE -> BE : Xác thực phiên, xác định tài khoản
BE -> DB : Lấy số điện thoại trong hồ sơ khách hàng
BE -> DB : Truy vấn đơn theo số điện thoại
DB --> BE : Danh sách đơn
BE --> FE : Danh sách đơn và trạng thái
alt Chưa có đơn
  FE --> KH : Hiển thị danh sách trống
else Có đơn
  FE --> KH : Hiển thị danh sách đơn
  KH -> FE : Chọn một đơn
  FE -> BE : GET /api/orders/mã-đơn
  BE -> DB : Đọc đơn và các dòng đơn
  DB --> BE : Thông tin đơn
  BE --> FE : Chi tiết đơn
  FE --> KH : Hiển thị sản phẩm, thanh toán, trạng thái
end
@enduml
```
