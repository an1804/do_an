> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file bằng chế độ xem trước Markdown (Ctrl+Shift+V), bôi đen từ tiêu đề "3.1. Kiến trúc tổng thể của hệ thống" đến hết mục 3.1.3 rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn". Hình 3.1 vẽ theo mã PlantUML ở cuối file, thay cho ảnh kiến trúc cũ ở mục 2.3. Mục này không thêm bảng hay hình mới ngoài Hình 3.1 và Bảng 3.1, nên không làm lệch số bảng, số hình các mục sau.

---

## 3.1. Kiến trúc tổng thể của hệ thống

### 3.1.1. Mô hình ba lớp và các thành phần

Hệ thống được xây dựng theo mô hình client – server gồm ba lớp: giao diện web (frontend), máy chủ ứng dụng (backend) và cơ sở dữ liệu. Người dùng gồm khách hàng, Seller và Admin truy cập hệ thống qua trình duyệt. Frontend tiếp nhận thao tác và gửi yêu cầu đến backend qua các API REST với dữ liệu dạng JSON. Backend xác thực, phân quyền, xử lý nghiệp vụ, truy cập cơ sở dữ liệu và làm việc với các dịch vụ bên ngoài gồm SePay (thanh toán QR) và dịch vụ email (gửi mã OTP). Frontend không truy cập trực tiếp cơ sở dữ liệu. Kiến trúc tổng thể được thể hiện trong Hình 3.1.

**Hình 3.1.** Sơ đồ kiến trúc tổng thể của hệ thống

Các thành phần của kiến trúc và vai trò của từng thành phần được tóm tắt trong Bảng 3.1.

**Bảng 3.1.** Các thành phần của kiến trúc tổng thể

| Thành phần | Công nghệ hoặc vị trí | Vai trò |
|---|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS | Hiển thị giao diện cho khách hàng, Seller và Admin; gọi API của backend; lưu giỏ hàng và lịch sử xem gần đây trên trình duyệt. |
| Backend API | Spring Boot (Java), Spring Web | Tiếp nhận yêu cầu HTTP, gọi use case nghiệp vụ và trả kết quả dạng JSON. Mã nguồn tổ chức theo phân hệ nghiệp vụ và hướng hexagonal (mục 3.1.2). |
| Truy cập dữ liệu | Spring Data JPA | Ánh xạ thực thể lưu trữ với bảng trong cơ sở dữ liệu; nằm ở lớp adapter lưu trữ. |
| Cơ sở dữ liệu | PostgreSQL | Lưu tài khoản, catalog, tồn kho, đơn hàng, khuyến mãi và đánh giá. |
| Xác thực và phân quyền | Spring Security, JWT, BCrypt | Xác thực người dùng bằng access token và refresh token; phân quyền theo vai trò; mật khẩu chỉ lưu dạng băm. |
| Thanh toán QR | SePay, VietQR | Hiển thị mã QR chuyển khoản; xác nhận giao dịch tự động qua SePay bằng tra cứu giao dịch và webhook. |
| Dịch vụ email | JavaMailSender (SMTP) | Gửi mã OTP khi đăng ký tài khoản và khi đặt lại mật khẩu. |
| Gợi ý đã xem gần đây | Frontend (localStorage) | Ghi nhận danh sách sản phẩm khách vừa xem trên từng trình duyệt, không cần lưu trên máy chủ. |
| Gợi ý thường mua cùng | Backend và PostgreSQL | Thống kê các sản phẩm cùng xuất hiện trong đơn hàng đã hoàn tất. |
| Gợi ý phụ kiện tương thích | Backend và PostgreSQL | Đối chiếu thông số sản phẩm đang xem với thông số phụ kiện để tìm phụ kiện dùng được cho thiết bị đó. |
| Gợi ý sản phẩm tương tự | Backend và PostgreSQL | Lấy các sản phẩm cùng danh mục với sản phẩm đang xem. |

### 3.1.2. Tổ chức mã nguồn phía máy chủ theo kiến trúc hexagonal

Backend được chia thành các phân hệ nghiệp vụ độc lập gồm: auth (tài khoản và xác thực), catalog (danh mục và sản phẩm), inventory (tồn kho), order (đơn hàng), payment (thanh toán), review (đánh giá), recommend (gợi ý), loyalty (điểm tích lũy), membership (hạng thành viên), voucher (mã giảm giá), flashsale (khung giờ giảm giá nhanh), giftvoucher (phiếu quà) và store (cửa hàng). Các thành phần dùng chung như cấu hình, bảo mật và tiện ích nằm ngoài các phân hệ.

Trong mỗi phân hệ, mã nguồn được tổ chức theo hướng hexagonal (ports and adapters) với ba phần:

1. Domain: chứa mô hình nghiệp vụ và các chính sách thuần túy, ví dụ chính sách chuyển trạng thái đơn hàng, thuật toán xếp hạng sản phẩm thường mua cùng, quy tắc so khớp phụ kiện. Phần này không phụ thuộc vào Spring hay JPA.
2. Application: chứa các use case điều phối nghiệp vụ và định nghĩa các cổng (port). Cổng vào mô tả những việc hệ thống cung cấp; cổng ra mô tả những gì hệ thống cần từ bên ngoài như lưu dữ liệu, gửi email, tra cứu giao dịch SePay. Giao dịch cơ sở dữ liệu được khai báo ở tầng use case.
3. Adapter: kết nối lõi nghiệp vụ với thế giới bên ngoài. Adapter vào gồm các controller nhận yêu cầu HTTP, chuyển thành lời gọi use case rồi chuyển kết quả thành phản hồi. Adapter ra hiện thực các cổng ra, gồm lưu trữ bằng JPA, gửi email và gọi SePay.

Quy tắc phụ thuộc là adapter vào gọi application, application gọi domain, và adapter ra hiện thực các cổng do application định nghĩa. Controller không gọi trực tiếp kho dữ liệu (repository) và không trả về thực thể JPA. Cách tổ chức này giúp kiểm thử đơn vị lõi nghiệp vụ mà không cần khởi động Spring, đồng thời khi thay đổi dịch vụ bên ngoài như SePay hay email thì chỉ ảnh hưởng đến adapter tương ứng.

### 3.1.3. Xác thực, phân quyền và giao tiếp giữa các thành phần

Frontend và backend trao đổi dữ liệu qua RESTful API. Sau khi đăng nhập, backend cấp access token và refresh token dạng JWT, lưu trong cookie httpOnly với thuộc tính SameSite ở mức Strict, nên mã JavaScript trên trình duyệt không đọc được token. Việc phân quyền theo vai trò được thực hiện ở backend: nhóm API quản trị chỉ dành cho Admin, nhóm API của shop chỉ dành cho Seller và nhóm API khách hàng yêu cầu đăng nhập với vai trò khách hàng.

Một số API được mở công khai để khách chưa đăng nhập vẫn sử dụng được, gồm xem catalog và gợi ý sản phẩm, tạo đơn hàng, xem thông tin đơn và trạng thái thanh toán theo mã đơn, và nhận thông báo (webhook) từ SePay. Thông tin kết nối cơ sở dữ liệu, khóa ký JWT và cấu hình SePay được quản lý ở phía backend, không công khai ở phía giao diện.

---

# MÃ PLANTUML HÌNH 3.1 (không copy vào báo cáo; dán vào plantuml.com hoặc extension PlantUML rồi xuất PNG)

```plantuml
@startuml
skinparam shadowing false
skinparam componentStyle rectangle
title Hình 3.1 - Sơ đồ kiến trúc tổng thể của hệ thống

actor "Khách hàng,\nSeller, Admin" as U

node "Trình duyệt" {
  component "Frontend\n(Next.js, React, TypeScript)" as FE
  component "Khối gợi ý trên trang sản phẩm\n(đã xem gần đây, thường mua cùng,\nphụ kiện tương thích, sản phẩm tương tự)" as REC
  database "localStorage\n(giỏ hàng, đã xem gần đây)" as LS
}

node "Máy chủ ứng dụng (Spring Boot)" {
  component "Adapter vào\n(REST controller)" as IN
  component "Application\n(use case, cổng vào/ra)" as APP
  component "Domain\n(mô hình, chính sách nghiệp vụ)" as DOM
  component "Phân hệ gợi ý\n(recommend)" as RCM
  component "Adapter ra\n(JPA, email, SePay)" as OUT
}

database "PostgreSQL" as DB
cloud "SePay\n(VietQR, webhook)" as SEPAY
cloud "Dịch vụ email\n(SMTP)" as MAIL

U --> FE
FE --> REC : hiển thị
REC --> LS : đọc danh sách đã xem
FE --> LS
FE --> IN : REST/JSON,\nJWT trong cookie httpOnly
REC --> IN : API gợi ý
IN --> APP
APP --> DOM
IN --> RCM : gợi ý
RCM --> DOM : chính sách\nxếp hạng, so khớp
RCM --> OUT
OUT --> DB
OUT --> SEPAY : tra cứu giao dịch
SEPAY --> IN : webhook
OUT --> MAIL : gửi OTP
@enduml
```
