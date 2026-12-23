> **Ghi chú nội bộ (không copy vào báo cáo):** Bảng dưới đây đã đối chiếu với nội dung Chương 3 và Phụ lục. Các viết tắt có trong danh mục cũ nhưng không xuất hiện trong báo cáo (HTTPS) đã bỏ. Các viết tắt xuất hiện trong báo cáo nhưng thiếu ở danh mục cũ đã được thêm. UI giữ lại vì Chương 4 sẽ mô tả giao diện; nếu Chương 4 không dùng thì bỏ.

---

## DANH MỤC KÝ HIỆU VÀ CHỮ VIẾT TẮT

| Viết tắt | Tên đầy đủ | Ý nghĩa |
|---|---|---|
| ACT | Actor | Tác nhân: người hoặc hệ thống bên ngoài tương tác với hệ thống |
| API | Application Programming Interface | Giao diện lập trình ứng dụng |
| BE | Backend | Phần xử lý phía máy chủ |
| BR | Business Rule | Quy tắc nghiệp vụ, ký hiệu dạng BR-UCxx-yy |
| CHECK | Check constraint | Ràng buộc kiểm tra giá trị của cột |
| CRUD | Create, Read, Update, Delete | Thêm, đọc, sửa, xóa dữ liệu |
| CSS | Cascading Style Sheets | Ngôn ngữ định kiểu trang web |
| DB | Database | Cơ sở dữ liệu |
| DTO | Data Transfer Object | Đối tượng dùng để truyền dữ liệu giữa các lớp |
| ERD | Entity–Relationship Diagram | Sơ đồ thực thể–liên kết |
| FE | Frontend | Phần giao diện phía người dùng |
| FK | Foreign Key | Khóa ngoại |
| FR | Functional Requirement | Yêu cầu chức năng, ký hiệu dạng FR-xx |
| GET, POST, PUT, PATCH, DELETE | HTTP methods | Các phương thức của giao thức HTTP dùng để gọi API |
| HTTP | HyperText Transfer Protocol | Giao thức truyền siêu văn bản |
| JPA | Jakarta Persistence API | Giao diện ánh xạ đối tượng–quan hệ |
| JSON | JavaScript Object Notation | Định dạng dữ liệu trao đổi giữa frontend và backend |
| JWT | JSON Web Token | Mã xác thực dạng JSON |
| KH | Khách hàng | Tác nhân khách hàng, dùng trong các sơ đồ |
| NFR | Non-Functional Requirement | Yêu cầu phi chức năng, ký hiệu dạng NFR-xx |
| O2O | Online to Offline | Mô hình khách đặt trực tuyến và nhận tại cửa hàng |
| OTP | One-Time Password | Mã xác thực dùng một lần, gửi qua email |
| PK | Primary Key | Khóa chính |
| PL | Phụ lục | Tiền tố của bảng và hình trong phụ lục, ví dụ Bảng PL.1 |
| POS | Point of Sale | Bán hàng tại quầy |
| QR | Quick Response | Mã QR, dùng để thanh toán bằng chuyển khoản |
| REST | Representational State Transfer | Kiến trúc dịch vụ web theo tài nguyên |
| SHIP | Ship | Mã đơn giao tận nơi |
| SMTP | Simple Mail Transfer Protocol | Giao thức gửi thư điện tử |
| SQL | Structured Query Language | Ngôn ngữ truy vấn cơ sở dữ liệu |
| STORE | Store | Mã đơn nhận tại cửa hàng |
| TMĐT | Electronic Commerce | Thương mại điện tử |
| UC | Use Case | Ca sử dụng, ký hiệu dạng UC-xx |
| UI | User Interface | Giao diện người dùng |
| UQ | Unique constraint | Ràng buộc duy nhất của cột |

**Kiểu dữ liệu trong bảng cơ sở dữ liệu** (dùng trong Hình 3.13 đến Hình 3.17): VARCHAR (chuỗi ký tự có độ dài tối đa), BIGINT, INTEGER, SMALLINT (số nguyên), NUMERIC (số thập phân), BOOLEAN (đúng hoặc sai), TIMESTAMPTZ (thời điểm có múi giờ), BIGSERIAL (số nguyên tự tăng).

**Mã trạng thái đơn hàng** (dùng trong Mục 3.5): PENDING (chờ thanh toán), PROCESSING (đang xử lý), SHIPPING (đang giao), READY_FOR_PICKUP (sẵn sàng nhận tại cửa hàng), COMPLETED (hoàn tất), CANCELLED (đã hủy).
