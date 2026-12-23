BỘ GIÁO DỤC VÀ ĐÀO TẠO
ĐẠI HỌC PHENIKAA

ĐỒ ÁN TỐT NGHIỆP

XÂY DỰNG WEBSITE THƯƠNG MẠI ĐIỆN TỬ TÍCH HỢP HỆ THỐNG GỢI Ý SẢN PHẨM

Sinh viên thực hiện: Tô Thái An  
Mã số sinh viên : 22010038 Khóa : K16
Ngành : Công nghệ thông tin Hệ : Đào tạo chính quy
Giảng viên hướng dẫn: TS. Nguyễn Thị Thùy Liên

Hà Nội – Năm 2026

BỘ GIÁO DỤC VÀ ĐÀO TẠO
ĐẠI HỌC PHENIKAA

ĐỒ ÁN TỐT NGHIỆP

XÂY DỰNG WEBSITE THƯƠNG MẠI ĐIỆN TỬ TÍCH HỢP HỆ THỐNG GỢI Ý SẢN PHẨM

Sinh viên thực hiện: Tô Thái An  
Mã số sinh viên : 22010038 Khóa : K16
Ngành : Công nghệ thông tin Hệ : Đào tạo chính quy
Giảng viên hướng dẫn: TS. Nguyễn Thị Thùy Liên

Hà Nội – Năm 2026

TÓM TẮT ĐỒ ÁN TỐT NGHIỆP
Đồ án “Xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm” được em thực hiện nhằm phát triển một hệ thống bán lẻ thiết bị công nghệ trực tuyến toàn diện, phục vụ khách hàng mua sắm và hỗ trợ đội ngũ nhân viên, quản trị viên vận hành hệ thống.
Thị trường thiết bị công nghệ có nhu cầu mua sắm trực tuyến lớn, và các chuỗi bán lẻ như CellphoneS, Thế Giới Di Động đều có kênh bán hàng online. Đặc thù ngành hàng khiến việc quản lý bán hàng phức tạp hơn: mỗi sản phẩm có nhiều phiên bản khác nhau về dung lượng và màu sắc, tồn kho phải theo dõi riêng từng phiên bản; khách hàng cần được gợi ý phụ kiện phù hợp với thiết bị đang xem. Từ bài toán đó, đề tài xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm, phục vụ ba nhóm người dùng là khách hàng, người bán (Seller) và quản trị viên (Admin).
Đề tài khảo sát các website bán lẻ thiết bị công nghệ tiêu biểu để xác định chức năng cốt lõi, sau đó phân tích yêu cầu, đặc tả use case và thiết kế hệ thống. Phía máy chủ được xây dựng bằng Spring Boot theo kiến trúc hexagonal, dữ liệu lưu trên PostgreSQL, Spring Security và JWT phân quyền theo vai trò. Giao diện được xây dựng bằng Next.js. Thanh toán chuyển khoản QR được tích hợp với dịch vụ SePay, hệ thống đối soát giao dịch và cập nhật trạng thái đơn tự động. Hệ thống gợi ý gồm <mark>hai loại</mark>: sản phẩm đã xem gần đây và thường mua cùng, kèm <mark>hai lớp dự phòng</mark> là phụ kiện tương thích và sản phẩm tương tự; khối không có kết quả sẽ được ẩn để không ảnh hưởng trải nghiệm.
Hệ thống đã đáp ứng các mục tiêu trên ở mức chức năng, gồm đặt hàng theo ba hình thức giao tận nơi, nhận tại cửa hàng và bán tại quầy, thanh toán QR, theo dõi đơn và đánh giá sản phẩm sau khi mua. Trang chi tiết sản phẩm hiển thị các khối gợi ý thường mua cùng, phụ kiện tương thích và sản phẩm tương tự. Người bán có thể xử lý đơn, cập nhật tồn kho có nhật ký và lập đơn bán tại quầy. Quản trị viên quản lý danh mục sản phẩm, khuyến mãi, tài khoản và xem thống kê doanh thu. Các quy tắc nghiệp vụ chính gồm chuyển trạng thái đơn, hoàn tồn kho khi đơn QR quá hạn, phân quyền và logic gợi ý đã được <mark>kiểm thử</mark>.

LỜI CAM ĐOAN
Tên em là: Tô Thái An
Mã sinh viên: 22010038 Lớp: K16-CNTT4
Ngành: Công nghệ thông tin
Em đã thực hiện đồ án tốt nghiệp với đề tài: Xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm
Em xin cam đoan đây là đề tài nghiên cứu của riêng em và được sự hướng dẫn của TS. Nguyễn Thị Thùy Liên
Các nội dung nghiên cứu, kết quả trong đề tài này là trung thực và chưa được các tác giả khác công bố dưới bất kỳ hình thức nào. Nếu phát hiện có bất kỳ hình thức gian lận nào tôi xin hoàn toàn chịu trách nhiệm trước pháp luật.

GIẢNG VIÊN HƯỚNG DẪN
(Ký, ghi rõ họ tên)
Hà Nội, ngày 02 tháng 12 năm 2026
SINH VIÊN
(Ký, ghi rõ họ tên)

LỜI CẢM ƠN
Để hoàn thành đồ án tốt nghiệp này, em đã nhận được rất nhiều sự hỗ trợ và giúp đỡ quý báu từ thầy cô và nhà trường.
Trước hết, em xin gửi lời cảm ơn chân thành và sâu sắc nhất đến TS. Nguyễn Thị Thùy Liên - giảng viên hướng dẫn - người đã tận tình chỉ bảo, định hướng và đồng hành cùng em trong suốt quá trình thực hiện đồ án. Những góp ý chuyên môn và sự động viên của cô là nguồn động lực lớn giúp em vượt qua nhiều khó khăn để hoàn thiện đề tài.
Em xin trân trọng cảm ơn quý thầy cô trong ngành Công nghệ thông tin, Đại học Phenikaa đã truyền đạt cho em những kiến thức nền tảng vững chắc trong suốt bốn năm học tập tại trường. Chính những kiến thức đó đã giúp em có đủ năng lực để thực hiện đồ án này.

MỤC LỤC
TÓM TẮT ĐỒ ÁN TỐT NGHIỆP i
LỜI CAM ĐOAN ii
LỜI CẢM ƠN iii
DANH MỤC KÝ HIỆU VÀ CHỮ VIẾT TẮT ix
DANH MỤC HÌNH ẢNH xi
DANH MỤC BẢNG BIỂU xiii
LỜI MỞ ĐẦU 1
CHƯƠNG 1: TỔNG QUAN ĐỀ TÀI 2
1.1 Bối cảnh và sự cần thiết của hệ thống 2
1.2 Khảo sát và đánh giá các hệ thống hiện có 2
1.2.1 Mục đích và phương pháp khảo sát 2
1.2.2 Kết quả khảo sát 3
1.2.3 Đánh giá và định hướng cho hệ thống đề tài 4
1.3 Mục tiêu nghiên cứu 4
1.3.1. Mục tiêu tổng quát 4
1.3.2. Mục tiêu cụ thể 4
1.4. Đối tượng nghiên cứu 5
1.5. Phạm vi nghiên cứu 6
1.5.1. Phạm vi chức năng 6
1.5.2. Phạm vi công nghệ và triển khai 7
1.5.3. Các nội dung ngoài phạm vi 7
1.5.4. Phạm vi đánh giá 8
1.6. Định hướng giải pháp 8
1.7. Phương pháp nghiên cứu 9
1.8. Cấu trúc báo cáo 9
CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ CÔNG NGHỆ SỬ DỤNG 11
2.1. Cơ sở lý thuyết về thương mại điện tử bán lẻ thiết bị công nghệ 11
2.1.1 Mô hình cửa hàng điện tử đa vai trò 11
2.1.2 Quy trình đặt hàng, giao nhận và bán tại quầy 11
2.1.3 Quản lý kho biến thể và chương trình khuyến mãi 12
2.2 Hệ thống gợi ý sản phẩm 12
2.2.1 Các hướng tiếp cận và dữ liệu đầu vào 13
2.2.2. Gợi ý dựa trên lịch sử xem (recently viewed) 14
2.2.3. Gợi ý theo hành vi mua 15
2.2.4. Gợi ý theo thuộc tính sản phẩm: phụ kiện tương thích 15
2.2.5 Gợi ý sản phẩm tương tự và cơ chế dự phòng nhiều tầng 16
2.2.6 Nguyên tắc thiết kế gợi ý trong thương mại điện tử 16
2.3. Công nghệ phát triển hệ thống 17
2.3.1. Kiến trúc client–server và RESTful API 17
2.3.2. Next.js và React 18
2.3.3. Spring Boot và kiến trúc hexagonal 18
2.3.4. PostgreSQL và Spring Data JPA 19
2.3.5. JWT và bcrypt 19
2.3.6 Thanh toán chuyển khoản QR và SePay 20
CHƯƠNG 3: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG 21
3.1. Phân tích yêu cầu hệ thống 21
3.1.1. Yêu cầu chức năng 21
3.1.2. Yêu cầu phi chức năng 23
3.2. Kiến trúc tổng thể của hệ thống 25
3.2.1. Mô hình ba lớp và các thành phần 25
3.2.2. Tổ chức mã nguồn phía máy chủ theo kiến trúc hexagonal 27
3.2.3. Xác thực, phân quyền và giao tiếp giữa các thành phần 27
3.3. Phân tích use case 28
3.3.1. Xác định tác nhân 28
3.3.2. Danh mục use case 29
3.3.3. Sơ đồ use case của khách hàng 31
3.3.4. Sơ đồ use case của Admin và Seller 32
3.4. Đặc tả use case 33
3.4.1. Các use case nền tảng 34
3.4.2. Các use case cốt lõi 38
3.4.2.1. Đặc tả UC-06: Đặt hàng 38
3.4.2.2. Đặc tả UC-07: Thanh toán đơn hàng 40
3.4.2.3. Đặc tả UC-09: Gợi ý sản phẩm đã xem gần đây 42
3.4.2.4. Đặc tả UC-10: Gợi ý sản phẩm thường mua cùng 43
3.4.2.5. Đặc tả UC-11: Đánh giá sản phẩm 44
3.4.2.6. Đặc tả UC-13: Quản lý kho 46
3.4.2.7. Đặc tả UC-14: Quản lý đơn hàng 47
3.5. Mô hình trạng thái đơn hàng 49
3.5.1. Phân loại đơn hàng 49
3.5.2. Các trạng thái của đơn hàng 50
3.5.3. Sơ đồ trạng thái của đơn giao tận nơi (SHIP) 51
3.5.4. Sơ đồ trạng thái của đơn nhận tại cửa hàng (STORE) 52
3.5.5. Sơ đồ trạng thái của đơn bán tại quầy (POS) 53
3.5.6. Quy tắc chuyển trạng thái 54
3.6. Thiết kế hệ thống gợi ý sản phẩm 55
3.6.1. Tổng quan các thành phần gợi ý 55
3.6.2. Dữ liệu đầu vào 55
3.6.3. Gợi ý thường mua cùng 56
3.6.4. Gợi ý phụ kiện tương thích 57
3.6.5. Gợi ý sản phẩm tương tự và cơ chế dự phòng 58
3.6.6. Ví dụ minh họa kết quả gợi ý 60
3.6.7. Gợi ý đã xem gần đây 62
3.6.8. Hạn chế 62
3.7. Thiết kế xử lý nghiệp vụ 63
3.7.1. Sơ đồ tuần tự UC-06: Đặt hàng 63
3.7.2. Sơ đồ tuần tự UC-07: Thanh toán đơn hàng 64
3.7.3. Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây 65
3.7.4. Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng 66
3.7.5. Sơ đồ tuần tự UC-14: Quản lý đơn hàng 67
3.8. Thiết kế cơ sở dữ liệu 68
3.8.1. Nguyên tắc thiết kế cơ sở dữ liệu 68
3.8.2. Thiết kế dữ liệu tài khoản và hồ sơ theo vai trò 69
3.8.3. Thiết kế dữ liệu catalog sản phẩm 70
3.8.4. Thiết kế dữ liệu tồn kho và nhật ký điều chỉnh 71
3.8.5. Thiết kế dữ liệu đơn hàng và thanh toán 72
3.8.6. Thiết kế dữ liệu khuyến mãi và chương trình liên quan 74
3.8.7. Sơ đồ thực thể – liên kết 76
3.8.7.1. Nhóm tài khoản và hồ sơ theo vai trò 76
3.8.7.2. Nhóm catalog sản phẩm 77
3.8.7.3. Nhóm tồn kho và nhật ký điều chỉnh 78
3.8.7.4. Nhóm đơn hàng và thanh toán 78
3.8.7.5. Nhóm khuyến mãi và chương trình liên quan 79
3.8.8. Ràng buộc toàn vẹn và bảo mật dữ liệu 79
CHƯƠNG 4 : TRIỂN KHAI VÀ KIỂM THỬ HỆ THỐNG 82
4.1. Kết quả triển khai giao diện 82
4.1.1. Giao diện xác thực và tổng quan 82
4.1.2. Giao diện danh mục và chi tiết sản phẩm 83
4.1.3. Giao diện giỏ hàng, đặt hàng và thanh toán SePay 84
4.1.4. Giao diện hai loại gợi ý sản phẩm 85
4.1.5. Giao diện theo dõi đơn hàng của khách 86
4.1.6. Giao diện Seller 87
4.1.7. Giao diện Admin 88
4.2. Mục tiêu, phạm vi và môi trường kiểm thử 89
4.3. Phương pháp kiểm thử 90
4.3.1. Kiểm thử đơn vị 91
4.3.2. Kiểm thử chức năng trên giao diện 91
4.3.3. Kiểm thử tích hợp API 91
4.3.4. Kiểm tra mã nguồn và build production 91
4.4. Kết quả kiểm thử đơn vị và kiểm tra build 92
4.5. Kết quả kiểm thử chức năng trên giao diện 93
4.6. Kiểm thử quản trị, phân quyền và xử lý lỗi 94
4.7. Đánh giá kết quả kiểm thử 96
KẾT LUẬN 98

1. Kết quả đạt được 98
2. Hạn chế của hệ thống 98
3. Hướng phát triển 99
   TÀI LIỆU THAM KHẢO 101
   PHỤ LỤC. ĐẶC TẢ CÁC USE CASE HỖ TRỢ 102

DANH MỤC KÝ HIỆU VÀ CHỮ VIẾT TẮT
Viết tắt Tên đầy đủ Ý nghĩa
ACT Actor Tác nhân: người hoặc hệ thống bên ngoài tương tác với hệ thống
API Application Programming Interface Giao diện lập trình ứng dụng
BE Backend Phần xử lý phía máy chủ
BR Business Rule Quy tắc nghiệp vụ, ký hiệu dạng BR-UCxx-yy
CHECK Check constraint Ràng buộc kiểm tra giá trị của cột
CRUD Create, Read, Update, Delete Thêm, đọc, sửa, xóa dữ liệu
CSS Cascading Style Sheets Ngôn ngữ định kiểu trang web
DB Database Cơ sở dữ liệu
DTO Data Transfer Object Đối tượng dùng để truyền dữ liệu giữa các lớp
ERD Entity–Relationship Diagram Sơ đồ thực thể–liên kết
FE Frontend Phần giao diện phía người dùng
FK Foreign Key Khóa ngoại
FR Functional Requirement Yêu cầu chức năng, ký hiệu dạng FR-xx
GET, POST, PUT, PATCH, DELETE HTTP methods Các phương thức của giao thức HTTP dùng để gọi API
HTTP HyperText Transfer Protocol Giao thức truyền siêu văn bản
JPA Jakarta Persistence API Giao diện ánh xạ đối tượng–quan hệ
JSON JavaScript Object Notation Định dạng dữ liệu trao đổi giữa frontend và backend
JWT JSON Web Token Mã xác thực dạng JSON
KH Khách hàng Tác nhân khách hàng, dùng trong các sơ đồ
NFR Non-Functional Requirement Yêu cầu phi chức năng, ký hiệu dạng NFR-xx
O2O Online to Offline Mô hình khách đặt trực tuyến và nhận tại cửa hàng
OTP One-Time Password Mã xác thực dùng một lần, gửi qua email
PK Primary Key Khóa chính
PL Phụ lục Tiền tố của bảng và hình trong phụ lục, ví dụ Bảng PL.1
POS Point of Sale Bán hàng tại quầy
QR Quick Response Mã QR, dùng để thanh toán bằng chuyển khoản
REST Representational State Transfer Kiến trúc dịch vụ web theo tài nguyên
SHIP Ship Mã đơn giao tận nơi
SMTP Simple Mail Transfer Protocol Giao thức gửi thư điện tử
SQL Structured Query Language Ngôn ngữ truy vấn cơ sở dữ liệu
STORE Store Mã đơn nhận tại cửa hàng
TMĐT Electronic Commerce Thương mại điện tử
UC Use Case Ca sử dụng, ký hiệu dạng UC-xx
UI User Interface Giao diện người dùng
DANH MỤC HÌNH ẢNH
Hình 3.1. Sơ đồ kiến trúc tổng thể của hệ thống 25
Hình 3.2. Sơ đồ use case của khách hàng 32
Hình 3.3. Sơ đồ use case của Admin và Seller 33
Hình 3.4. Sơ đồ trạng thái đơn giao tận nơi (SHIP) 52
Hình 3.5. Sơ đồ trạng thái đơn nhận tại cửa hàng (STORE) 53
Hình 3.6. Sơ đồ trạng thái đơn bán tại quầy (POS) 53
Hình 3.7. Quy trình hiển thị gợi ý trên trang chi tiết sản phẩm 60
Hình 3.8.Sơ đồ tuần tự UC-06: Đặt hàng 64
Hình 3.9. Sơ đồ tuần tự UC-07: Thanh toán đơn hàng 65
Hình 3.10. Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây 66
Hình 3.11. Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng 67
Hình 3.12. Sơ đồ tuần tự UC-14: Quản lý đơn hàng 67
Hình 3.13. Sơ đồ thực thể – liên kết nhóm tài khoản và hồ sơ theo vai trò 77
Hình 3.14. Sơ đồ thực thể – liên kết nhóm catalog sản phẩm 77
Hình 3.15. Sơ đồ thực thể – liên kết nhóm tồn kho và nhật ký điều chỉnh 78
Hình 3.16. Sơ đồ thực thể – liên kết nhóm đơn hàng và thanh toán 78
Hình 3.17. Sơ đồ thực thể – liên kết nhóm khuyến mãi và chương trình liên quan 79
Hình 4.1. Giao diện đăng nhập hệ thống 82
Hình 4.2. Giao diện trang chủ cửa hàng sau khi khách hàng đăng nhập 82
Hình 4.3. Giao diện danh mục sản phẩm và bộ lọc 83
Hình 4.4. Giao diện chi tiết sản phẩm 83
Hình 4.5. Giao diện giỏ hàng 84
Hình 4.6. Giao diện đặt hàng và thanh toán QR SePay 84
Hình 4.7. Giao diện gợi ý sản phẩm đã xem gần đây 85
Hình 4.8. Giao diện gợi ý sản phẩm thường mua cùng 85
Hình 4.9. Giao diện danh sách đơn hàng của khách 86
Hình 4.10. Giao diện chi tiết đơn hàng của khách 86
Hình 4.11. Giao diện Seller – quản lý tồn kho 87
Hình 4.12. Giao diện Seller – bán hàng tại quầy (POS) 87
Hình 4.13. Giao diện Seller – báo cáo doanh số Online và POS 88
Hình 4.14. Giao diện Admin – quản lý sản phẩm 88
Hình 4.15. Giao diện Admin – khuyến mãi / flash sale 89
Hình 4.16. Giao diện Admin – dashboard 89

DANH MỤC BẢNG BIỂU
Bảng 1.1. Khảo sát các hệ thống bán lẻ thiết bị công nghệ hiện có 3
Bảng 2.1. So sánh các hướng tiếp cận gợi ý sản phẩm 13
Bảng 3.1. Các yêu cầu chức năng chính của hệ thống 21
Bảng 3.2. Các yêu cầu phi chức năng chính 23
Bảng 3.3. Các thành phần của kiến trúc tổng thể 26
Bảng 3.4. Các tác nhân trong hệ thống 28
Bảng 3.5. Danh mục các use case trong hệ thống 29
Bảng 3.6. Đặc tả use case UC-04: Duyệt và xem sản phẩm 34
Bảng 3.7. Đặc tả use case UC-05: Quản lý giỏ hàng 35
Bảng 3.8. Đặc tả tóm tắt use case UC-08: Theo dõi đơn hàng của tôi 35
Bảng 3.9. Đặc tả tóm tắt use case UC-12: Quản lý danh mục sản phẩm 36
Bảng 3.10. Đặc tả tóm tắt use case UC-15: Quản lý khuyến mãi 37
Bảng 3.11. Đặc tả use case UC-06: Đặt hàng 38
Bảng 3.12. Đặc tả use case UC-07: Thanh toán đơn hàng 40
Bảng 3.13. Đặc tả use case UC-09: Gợi ý sản phẩm đã xem gần đây 42
Bảng 3.14. Đặc tả use case UC-10: Gợi ý sản phẩm thường mua cùng 43
Bảng 3.15. Đặc tả use case UC-11: Đánh giá sản phẩm 45
Bảng 3.16. Đặc tả use case UC-13: Quản lý kho 46
Bảng 3.17. Đặc tả use case UC-14: Quản lý đơn hàng 47
Bảng 3.18. Ba hình thức bán hàng và các thuộc tính của đơn 49
Bảng 3.19. Các trạng thái của đơn hàng 50
Bảng 3.20. Các chuyển trạng thái hợp lệ của đơn hàng 54
Bảng 3.21. <mark>Các thành phần gợi ý của hệ thống (hai loại và cơ chế dự phòng)</mark> 55
Bảng 3.22. Dữ liệu đầu vào của các thành phần gợi ý 56
Bảng 3.23. Ví dụ thống kê số đơn chứa đồng thời A và từng sản phẩm khác 61
Bảng 3.24. Kết quả so khớp phụ kiện tương thích 61
Bảng 3.25. Kết quả hiển thị cuối cùng trên trang chi tiết 62
Bảng 3.26. Thiết kế dữ liệu tài khoản, hồ sơ theo vai trò và cửa hàng 69
Bảng 3.27. Mô tả các thực thể dữ liệu catalog 71
Bảng 3.28. Thiết kế dữ liệu quản lý tồn kho và nhật ký kho 72
Bảng 3.29. Mô tả các thực thể dữ liệu đơn hàng và thanh toán 73
Bảng 3.30. Mô tả các thực thể khuyến mãi và chương trình liên quan 75
Bảng 3.31. Danh mục các ràng buộc toàn vẹn và bảo mật dữ liệu 80
Bảng 4.1. Kết quả kiểm thử đơn vị 92
Bảng 4.2. Kết quả kiểm tra mã nguồn và build 93
Bảng 4.3. Kết quả kiểm thử chức năng người dùng (khách hàng) 93
Bảng 4.4. Kết quả kiểm thử quản trị, phân quyền và xử lý lỗi 95
Bảng 4.5. Tổng hợp kết quả kiểm thử 96
Bảng PL.1.Đặc tả use case UC-01: Đăng ký tài khoản 102
Bảng PL.2. Đặc tả use case UC-02: Đăng nhập và đăng xuất 103
Bảng PL.3. Đặc tả use case UC-03: Xem thông tin tài khoản 105

LỜI MỞ ĐẦU
Sự phát triển của công nghệ số đang tạo ra nhiều phương thức mua sắm linh hoạt hơn, trong đó các hệ thống thương mại điện tử trên nền tảng web ngày càng được quan tâm. Việc kết hợp catalog sản phẩm, quy trình đặt hàng–thanh toán, vận hành kho–đơn hàng và các công cụ gợi ý giúp doanh nghiệp và người mua có thêm điều kiện để giao dịch thuận tiện, đồng thời hỗ trợ khách hàng khám phá sản phẩm phù hợp với nhu cầu.
Trong khuôn khổ đồ án này, em Xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm. Hệ thống phục vụ khách hàng duyệt sản phẩm, quản lý giỏ hàng, đặt hàng và theo dõi đơn; hỗ trợ Seller quản lý tồn kho, bán tại quầy và xử lý đơn; hỗ trợ Admin quản trị catalog và khuyến mãi. Thanh toán QR chuyển khoản được tích hợp qua SePay. Hệ thống gợi ý gồm <mark>hai loại</mark>: gợi ý theo sản phẩm đã xem gần đây và gợi ý theo sản phẩm thường mua cùng, kèm <mark>hai lớp dự phòng</mark> là phụ kiện tương thích và sản phẩm tương tự.
Việc xây dựng hệ thống không chỉ yêu cầu tổ chức nghiệp vụ bán hàng một cách phù hợp mà còn cần bảo đảm tính thuận tiện khi sử dụng, khả năng quản lý dữ liệu và tính nhất quán trong quy trình từ xem sản phẩm đến thanh toán. Do đó, hệ thống được thiết kế theo hướng phân tách rõ vai trò người dùng và nhóm chức năng, đồng thời lưu trữ đơn hàng, tồn kho và các dữ liệu vận hành để phục vụ theo dõi và báo cáo. Các chức năng gợi ý được xem là công cụ hỗ trợ trải nghiệm mua sắm, giúp mở rộng khả năng khám phá sản phẩm, không thay thế quyết định mua của khách hàng.
Báo cáo trình bày quá trình nghiên cứu, phân tích, thiết kế, triển khai và kiểm thử hệ thống. Nội dung báo cáo được tổ chức từ cơ sở lý thuyết, kiến trúc và công nghệ sử dụng đến phân tích–thiết kế, triển khai và kiểm thử, rồi đánh giá kết quả. Qua đó, đề tài thể hiện việc vận dụng các kiến thức về phát triển phần mềm, cơ sở dữ liệu và công nghệ web để xây dựng một hệ thống thương mại điện tử có tích hợp gợi ý sản phẩm.

CHƯƠNG 1: TỔNG QUAN ĐỀ TÀI
1.1 Bối cảnh và sự cần thiết của hệ thống
Trong bối cảnh chuyển đổi số, thương mại điện tử (TMĐT) đã trở thành kênh phân phối quan trọng đối với ngành bán lẻ thiết bị công nghệ như điện thoại, laptop, phụ kiện và các thiết bị số khác. Người tiêu dùng ngày càng ưu tiên trải nghiệm mua sắm trực tuyến: tìm kiếm nhanh, so sánh thông số – thương hiệu, theo dõi đơn hàng và nhận hàng linh hoạt (giao tận nơi hoặc nhận tại cửa hàng). Đồng thời, doanh nghiệp cần một hệ thống thống nhất để quản lý sản phẩm, tồn kho, đơn hàng, nhân viên bán hàng và các chương trình khuyến mãi, thay vì vận hành rời rạc giữa website, quầy POS và kho.
Tuy nhiên, một website bán hàng chỉ dừng ở mức “danh mục – giỏ hàng – thanh toán” thường chưa đủ để tối ưu chuyển đổi. Khi số lượng sản phẩm tăng, khách hàng dễ bị quá tải thông tin. Hệ thống gợi ý sản phẩm dựa trên hành vi người dùng (ví dụ sản phẩm vừa xem, hoặc các mặt hàng thường mua kèm) giúp rút ngắn hành trình lựa chọn, tăng khả năng phát hiện sản phẩm phù hợp và hỗ trợ doanh nghiệp tăng doanh thu gắn với trải nghiệm cá nhân hóa.
Từ nhu cầu thực tiễn trên, đề tài “Xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm” được thực hiện nhằm xây dựng một nền tảng web bán thiết bị công nghệ với đầy đủ các phân hệ quản trị – bán hàng – mua sắm, đồng thời tích hợp cơ chế gợi ý để nâng cao trải nghiệm khách hàng và hiệu quả kinh doanh.
1.2 Khảo sát và đánh giá các hệ thống hiện có
1.2.1 Mục đích và phương pháp khảo sát
Mục đích của khảo sát là xác định các chức năng cốt lõi mà một website bán lẻ thiết bị công nghệ cần có, đồng thời tìm ra những điểm chưa được khai thác đầy đủ để định hướng cho hệ thống đề tài.
Đề tài khảo sát hai hệ thống bán lẻ thiết bị công nghệ phổ biến tại Việt Nam là CellphoneS (cellphones.com.vn) và Thế Giới Di Động (thegioididong.com). Phương pháp khảo sát là trực tiếp truy cập website, thao tác trên các luồng chính (duyệt danh mục, xem chi tiết sản phẩm, giỏ hàng, đặt hàng) và ghi nhận các chức năng quan sát được từ phía khách hàng. Thời điểm khảo sát: ngày 12 tháng 11 năm 2026 . Do chỉ khảo sát từ phía người dùng cuối nên các chức năng quản trị nội bộ không được đưa vào so sánh.
1.2.2 Kết quả khảo sát
Bảng 1.1. Khảo sát các hệ thống bán lẻ thiết bị công nghệ hiện có
STT Tiêu chí CellphoneS Thế Giới Di Động Hệ thống đề tài
1 Duyệt danh mục, lọc theo thương hiệu/thuộc tính Có Có Có
2 Tùy chọn biến thể (dung lượng, màu sắc) trên trang chi tiết Có Có Có
3 Đặt hàng giao tận nơi / nhận tại cửa hàng Có (giao tận nơi / nhận tại cửa hàng) Có (giao tận nơi / nhận tại cửa hàng) Có (SHIP / STORE)
4 Thanh toán chuyển khoản QR, xác nhận tự động Có (chuyển khoản QR / ví điện tử) Có (chuyển khoản QR / cổng thanh toán) Có (SePay)
5 Trả góp Có (trả góp 0%) Có (trả góp 0% qua công ty tài chính/thẻ) Không
6 Thu cũ đổi mới Có Có (trợ giá thu cũ đổi mới) Không
7 Đánh giá sản phẩm của khách hàng Có Có Có
8 So sánh sản phẩm Có Có Không
9 Ưu đãi/gợi ý mua kèm phụ kiện Có (giảm thêm khi mua kèm phụ kiện) Có (giảm giá khi mua kèm) Có (phụ kiện tương thích, thường mua cùng)
10 Gợi ý sản phẩm tương tự / sản phẩm đã xem Có Có Có
11 Voucher, khuyến mãi Có (mã giảm giá, Smember, hotsale) Có (phiếu mua hàng, flash sale, VIP) Có (voucher, flash sale, phiếu mua hàng)
12 Bán tại quầy (POS) Có Có Có

1.2.3 Đánh giá và định hướng cho hệ thống đề tài
Qua khảo sát, các hệ thống bán lẻ lớn như CellphoneS và Thế Giới Di Động có hệ sinh thái chức năng rất rộng như trả góp 0%, thu cũ đổi mới. Những chức năng này gắn với nguồn lực kinh doanh và đối tác tài chính mà một đồ án tốt nghiệp không thể xây dựng đầy đủ.
Từ kết quả khảo sát, đề tài rút ra định hướng cho hệ thống như sau:
• Giữ các chức năng cốt lõi phổ biến trên các website bán lẻ: duyệt và lọc sản phẩm, giỏ hàng, đặt hàng, theo dõi đơn hàng, đánh giá sản phẩm, khuyến mãi.
• Hỗ trợ đồng thời nhiều hình thức bán hàng trong một hệ thống thống nhất: giao tận nơi, nhận tại cửa hàng và bán tại quầy (POS), dùng chung dữ liệu tồn kho.
• Đầu tư vào hệ thống gợi ý sản phẩm gồm nhiều lớp (đã xem, thường mua cùng, phụ kiện tương thích, sản phẩm tương tự), có cơ chế dự phòng khi dữ liệu chưa đủ, đây là điểm trọng tâm của đề tài.
• Không triển khai các chức năng đòi hỏi đối tác bên ngoài hoặc nằm ngoài trọng tâm: trả góp, thu cũ đổi mới, so sánh sản phẩm.
1.3 Mục tiêu nghiên cứu
1.3.1. Mục tiêu tổng quát
Xây dựng website thương mại điện tử hỗ trợ quản lý sản phẩm, khách hàng, đơn hàng và thanh toán trực tuyến; đồng thời ứng dụng hệ thống gợi ý sản phẩm nhằm đề xuất các mặt hàng phù hợp với hành vi xem/mua của khách hàng, góp phần nâng cao trải nghiệm người dùng và hỗ trợ doanh nghiệp tăng hiệu quả bán hàng.
1.3.2. Mục tiêu cụ thể
Các mục tiêu cụ thể của đề tài gồm:

1. Phân tích và thiết kế hệ thống theo hướng phân tách vai trò người dùng (khách hàng, nhân viên bán hàng/Seller, quản trị viên/Admin), làm rõ yêu cầu chức năng và phi chức năng của website TMĐT bán thiết bị công nghệ.
2. Xây dựng phân hệ khách hàng: đăng ký/đăng nhập, duyệt danh mục, lọc theo thương hiệu và thuộc tính, xem chi tiết sản phẩm, giỏ hàng, đặt hàng (giao tận nơi hoặc nhận tại cửa hàng), thanh toán, theo dõi đơn hàng, đánh giá sản phẩm và các tiện ích mua sắm liên quan.
3. Xây dựng phân hệ Seller: quản lý tồn kho theo biến thể, xử lý đơn hàng, bán hàng tại quầy (POS), xem báo cáo doanh số theo kênh (online / POS).
4. Xây dựng phân hệ Admin: quản lý sản phẩm và danh mục, tài khoản Seller, chương trình khuyến mãi (voucher, flash sale, phiếu mua hàng) và theo dõi tổng quan hoạt động hệ thống.
5. Tích hợp hệ thống gợi ý sản phẩm gồm <mark>hai loại</mark>: (a) sản phẩm đã xem gần đây; (b) sản phẩm thường được mua cùng, tính từ lịch sử các đơn hàng đã hoàn thành, kèm <mark>hai lớp dự phòng</mark> là (c) phụ kiện tương thích với thiết bị đang xem, đối chiếu theo thông số kỹ thuật; và (d) sản phẩm tương tự cùng danh mục khi dữ liệu mua chung chưa đủ.
6. Kiểm thử và đánh giá các luồng nghiệp vụ chính, đảm bảo hệ thống hoạt động ổn định trong phạm vi triển khai của đồ án; đồng thời hoàn thiện tài liệu phân tích, thiết kế, xây dựng và triển khai.
   1.4. Đối tượng nghiên cứu
   Đối tượng nghiên cứu của đề tài là hệ thống website thương mại điện tử phục vụ bán lẻ thiết bị công nghệ, bao gồm:
7. Đối tượng nghiệp vụ: quy trình mua sắm trực tuyến; quy trình giao nhận (giao tận nơi / nhận tại cửa hàng); quy trình bán tại quầy (POS); quản lý kho theo biến thể sản phẩm; phân quyền và vận hành đa vai trò; các hình thức khuyến mãi gắn với bán hàng; cơ chế gợi ý sản phẩm dựa trên hành vi người dùng.
8. Đối tượng người dùng:
   • Khách hàng (Customer / Guest): tìm kiếm, xem, đặt mua và theo dõi đơn;
   • Người bán (Seller): vận hành kho, đơn hàng, POS và báo cáo tại cửa hàng;
   • Quản trị viên (Admin): quản trị danh mục sản phẩm, tài khoản bán hàng và các chương trình khuyến mãi.
9. Đối tượng kỹ thuật: kiến trúc client–server với giao diện web (Next.js/React), dịch vụ backend (Spring Boot, kiến trúc hexagonal), cơ sở dữ liệu quan hệ (PostgreSQL), xác thực JWT và các API RESTful phục vụ tích hợp các phân hệ nêu trên.
   1.5. Phạm vi nghiên cứu
   Đề tài giới hạn trong việc phân tích, thiết kế, xây dựng và kiểm thử hệ thống web thương mại điện tử bán thiết bị công nghệ, có tích hợp gợi ý sản phẩm. Phạm vi nghiên cứu được xác định theo chức năng, công nghệ, đối tượng sử dụng và nội dung đánh giá.
   1.5.1. Phạm vi chức năng
   Hệ thống được xây dựng với ba nhóm người dùng chính:
   Khách hàng (Customer/Guest), Người bán (Seller) và Quản trị viên (Admin). Các nhóm chức năng trong phạm vi gồm:
   Đối với khách hàng
   • Đăng ký, đăng nhập, quản lý thông tin tài khoản cơ bản.
   • Duyệt trang chủ, danh mục sản phẩm (điện thoại, laptop, phụ kiện, tablet, màn hình, smartwatch…), tìm kiếm và lọc theo thương hiệu/thuộc tính.
   • Xem chi tiết sản phẩm, thêm vào giỏ hàng, đặt hàng với hình thức giao tận nơi (SHIP) hoặc nhận tại cửa hàng (STORE).
   • Theo dõi trạng thái đơn hàng; sử dụng các tiện ích khuyến mãi trong phạm vi đã triển khai (voucher, flash sale, phiếu mua hàng khi đủ điều kiện).
   • Xem các gợi ý sản phẩm: sản phẩm đã xem gần đây (kèm phân trang khi danh sách dài), sản phẩm thường mua cùng, phụ kiện tương thích và sản phẩm tương tự trên trang chi tiết sản phẩm.
   Đối với Seller
   • Xem danh mục sản phẩm thuộc cửa hàng (không thay thế quyền CRUD sản phẩm của Admin).
   • Quản lý tồn kho theo biến thể (dung lượng/màu…), nhật ký điều chỉnh tồn.
   • Tiếp nhận và cập nhật trạng thái đơn online; bán hàng tại quầy (POS).
   • Xem báo cáo doanh số theo kỳ, phân tách kênh Online và POS.
   Đối với Admin
   • Quản lý sản phẩm (thêm/sửa/ẩn), thông số và thương hiệu phục vụ lọc.
   • Quản lý tài khoản Seller, theo dõi tổng quan hoạt động (dashboard).
   • Cấu hình các chương trình khuyến mãi liên quan (flash sale, chiến dịch phiếu mua hàng/gift…).
   Về gợi ý sản phẩm: trong phạm vi đồ án, hệ thống triển khai <mark>hai loại gợi ý</mark>: sản phẩm đã xem gần đây và sản phẩm thường được mua cùng, kèm <mark>hai lớp dự phòng</mark> là phụ kiện tương thích và sản phẩm tương tự. Các phương pháp gợi ý dựa trên thống kê đồng xuất hiện trong đơn hàng và đối sánh thuộc tính sản phẩm, kết hợp cơ chế dự phòng nhiều tầng. Đề tài không xây dựng mô hình học máy hay hệ thống đề xuất cá nhân hóa quy mô lớn.
   1.5.2. Phạm vi công nghệ và triển khai
   Hệ thống được triển khai dưới dạng ứng dụng web. Người dùng có thể truy cập bằng trình duyệt trên máy tính hoặc thiết bị di động có kết nối mạng. Đề tài không phát triển ứng dụng native riêng cho Android hoặc iOS.
   Hệ thống sử dụng kiến trúc client–server, trong đó giao diện người dùng, xử lý nghiệp vụ và cơ sở dữ liệu được tổ chức thành các thành phần tách biệt. Giao tiếp giữa client và server thực hiện qua RESTful API. Hệ thống sử dụng cơ sở dữ liệu quan hệ để lưu trữ tài khoản, danh mục sản phẩm, biến thể tồn kho, đơn hàng và dữ liệu khuyến mãi liên quan.
   Phía giao diện sử dụng Next.js/React; phía máy chủ sử dụng Spring Boot (Java) theo hướng tổ chức hexagonal; xác thực dựa trên JWT và phân quyền theo vai trò. Môi trường triển khai của đồ án là môi trường phát triển/demo trên máy cục bộ (kèm PostgreSQL), phục vụ kiểm thử chức năng và minh họa kết quả.
   1.5.3. Các nội dung ngoài phạm vi
   Đề tài không hướng đến các nội dung sau:
   • Phát triển ứng dụng native trên Android hoặc iOS.
   • Tích hợp cổng thanh toán thẻ quốc tế hoặc ví điện tử (như MoMo, ZaloPay, VNPay) và đơn vị vận chuyển. Thanh toán online của đồ án sử dụng chuyển khoản QR, trạng thái thanh toán được xác nhận tự động qua dịch vụ SePay, dịch vụ đối soát giao dịch ngân hàng; thanh toán tiền mặt chỉ áp dụng cho đơn nhận tại cửa hàng và bán tại quầy.
   • Xây dựng hệ thống gợi ý bằng học máy phức tạp (lọc cộng tác, mạng nơ-ron…) hoặc cá nhân hóa đa kênh theo thời gian thực.
   • Các chức năng trả góp, thu cũ đổi mới và so sánh sản phẩm.
   • Quản trị chuỗi cung ứng, kế toán doanh nghiệp, CRM marketing tự động ngoài các module đã nêu.
   • Triển khai production quy mô lớn với cân bằng tải, giám sát vận hành 24/7 và kiểm thử hiệu năng tải cao.
   • Đa ngôn ngữ giao diện, đa tiền tệ và vận hành đa quốc gia.
   1.5.4. Phạm vi đánh giá
   Việc đánh giá hệ thống tập trung kiểm tra các chức năng đã xây dựng, tính đúng đắn của một số luồng nghiệp vụ chính và khả năng lưu trữ, truy xuất dữ liệu của hệ thống.
   Các hoạt động đánh giá gồm kiểm thử đơn vị đối với một số logic nghiệp vụ, kiểm thử thủ công các luồng sử dụng chính trên giao diện và kiểm tra kết quả xử lý qua API/cơ sở dữ liệu. Đề tài không thực hiện kiểm thử tải lớn, kiểm thử bảo mật chuyên sâu (penetration test) hoặc khảo sát người dùng định lượng trên quy mô rộng.
   1.6. Định hướng giải pháp
   Từ những vấn đề đã phân tích và kết quả khảo sát ở mục 1.2, đề tài định hướng xây dựng một hệ thống web thương mại điện tử bán thiết bị công nghệ, tích hợp cơ chế gợi ý sản phẩm nhằm hỗ trợ trải nghiệm mua sắm và vận hành bán hàng thống nhất giữa kênh online và cửa hàng.
   Giải pháp được xây dựng theo các định hướng sau:
   • Phân tách rõ vai trò Khách hàng, Seller và Admin; mỗi vai trò chỉ tiếp cận chức năng phù hợp.
   • Tập trung hóa quản lý sản phẩm, tồn kho biến thể, đơn hàng và báo cáo doanh số trên cùng một hệ thống.
   • Hỗ trợ đa hình thức mua–nhận: giao tận nơi, nhận tại cửa hàng và bán tại quầy (POS).
   • Ứng dụng gợi ý sản phẩm nhiều lớp: sản phẩm đã xem, thường mua cùng (từ lịch sử đơn hàng hoàn thành), phụ kiện tương thích (từ thông số kỹ thuật) và sản phẩm tương tự làm lớp dự phòng, để hỗ trợ khách hàng tiếp tục hành trình mua sắm và tăng giá trị đơn hàng.
   • Phân tách giao diện, xử lý nghiệp vụ và dữ liệu (client–server, API, kiến trúc hexagonal) nhằm tạo điều kiện bảo trì và mở rộng hệ thống.
   Các nội dung về cơ sở lý thuyết, công nghệ, kiến trúc, use case, cơ sở dữ liệu và quy trình xử lý nghiệp vụ được trình bày chi tiết trong các chương tiếp theo.
   1.7. Phương pháp nghiên cứu
   Đề tài được thực hiện theo các bước nghiên cứu và phát triển hệ thống như sau:
   • Nghiên cứu tài liệu: tìm hiểu các tài liệu liên quan đến thương mại điện tử, quy trình bán lẻ online–offline, quản lý kho và đơn hàng, hệ thống gợi ý sản phẩm và các công nghệ phát triển ứng dụng web.
   • Khảo sát hệ thống hiện có: truy cập và đối chiếu chức năng của các website bán lẻ thiết bị công nghệ tiêu biểu (CellphoneS, Thế Giới Di Động) để rút ra các chức năng cốt lõi và khoảng trống cần giải quyết.
   • Phân tích yêu cầu: xác định nhóm người dùng, nhu cầu sử dụng, chức năng cần có, dữ liệu cần quản lý và các yêu cầu phi chức năng.
   • Thiết kế hệ thống: xây dựng mô hình use case, đặc tả các use case cốt lõi, thiết kế kiến trúc tổng thể, sơ đồ tuần tự và mô hình cơ sở dữ liệu.
   • Hiện thực hóa hệ thống: xây dựng giao diện người dùng, các API xử lý nghiệp vụ, cơ sở dữ liệu và các chức năng gợi ý trong phạm vi đã xác định.
   • Kiểm thử và đánh giá: thực hiện kiểm thử đối với các chức năng chính, kiểm tra kết quả xử lý dữ liệu và đánh giá khả năng đáp ứng các mục tiêu đã đặt ra trong phạm vi đề tài.
   1.8. Cấu trúc báo cáo
   Báo cáo được tổ chức thành các chương như sau:
   • Chương 1 – Tổng quan đề tài: trình bày bối cảnh, khảo sát các hệ thống hiện có, mục tiêu, đối tượng và phạm vi nghiên cứu, định hướng giải pháp, phương pháp nghiên cứu và cấu trúc báo cáo.
   • Chương 2 – Cơ sở lý thuyết và công nghệ sử dụng: trình bày cơ sở lý thuyết liên quan đến thương mại điện tử và gợi ý sản phẩm; giới thiệu các công nghệ được lựa chọn cho hệ thống.
   • Chương 3 – Phân tích và thiết kế hệ thống: trình bày kiến trúc tổng thể, yêu cầu chức năng và phi chức năng, sơ đồ use case, đặc tả các use case chính, mô hình trạng thái đơn hàng, thiết kế hệ thống gợi ý (dữ liệu đầu vào, thuật toán, công thức tính điểm, quy trình xử lý, cơ chế dự phòng,) và thiết kế cơ sở dữ liệu.
   • Chương 4 – Triển khai và kiểm thử hệ thống: trình bày kết quả triển khai giao diện tiêu biểu, kế hoạch/trường hợp kiểm thử và đánh giá mức độ đáp ứng yêu cầu của hệ thống trong phạm vi đề tài.
   • Kết luận và hướng phát triển: tổng kết kết quả đạt được, nêu các hạn chế còn tồn tại và đề xuất hướng phát triển hệ thống trong tương lai.
   • Phụ lục: đặc tả các use case ít quan trọng hơn và các tư liệu bổ sung.

CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ CÔNG NGHỆ SỬ DỤNG
Chương này trình bày các cơ sở lý thuyết và công nghệ liên quan đến việc xây dựng website thương mại điện tử bán thiết bị công nghệ có tích hợp gợi ý sản phẩm, bao gồm mô hình vận hành đa vai trò, quy trình mua – bán – giao nhận, quản lý kho và khuyến mãi, các phương pháp gợi ý sản phẩm, cùng các công nghệ phát triển ứng dụng web. Kiến trúc tổng thể, phân tích thiết kế và hiện thực cụ thể được trình bày ở Chương 3 và Chương 4.
2.1. Cơ sở lý thuyết về thương mại điện tử bán lẻ thiết bị công nghệ
Thương mại điện tử trong bán lẻ thiết bị công nghệ không chỉ là việc trưng bày sản phẩm trên website, mà còn là sự kết hợp giữa trải nghiệm mua sắm của khách hàng và năng lực vận hành của doanh nghiệp: quản lý danh mục, tồn kho theo biến thể, xử lý đơn hàng, thanh toán và hỗ trợ sau bán [1]. Một hệ thống web phù hợp cần đồng thời phục vụ người mua (tìm kiếm, so sánh, đặt hàng) và người bán/quản trị (kho, đơn, báo cáo, khuyến mãi).
Trong phạm vi đề tài, ba nhóm cơ sở lý thuyết được xem xét gồm: mô hình cửa hàng điện tử đa vai trò; quy trình đặt hàng, giao nhận và bán tại quầy; quản lý kho biến thể và chương trình khuyến mãi.
2.1.1 Mô hình cửa hàng điện tử đa vai trò
Mô hình cửa hàng điện tử đa vai trò tổ chức hệ thống theo các nhóm người dùng có mục tiêu và quyền hạn khác nhau. Trong thực tiễn bán lẻ, ít nhất cần tách biệt:
• Khách hàng: khám phá sản phẩm, quyết định mua và theo dõi đơn hàng.
• Nhân viên bán hàng / cửa hàng: xử lý tồn kho, đơn hàng và giao dịch tại điểm bán.
• Quản trị viên: quản lý danh mục sản phẩm, tài khoản vận hành và chính sách khuyến mãi.
Việc phân quyền rõ ràng giúp giảm rủi ro thao tác sai, bảo vệ dữ liệu nghiệp vụ và tạo điều kiện mở rộng quy mô (ví dụ nhiều tài khoản Seller thuộc cùng một cửa hàng). Đồng thời, trải nghiệm giao diện cần được thiết kế phù hợp từng vai trò thay vì dùng chung một màn hình cho mọi đối tượng.
2.1.2 Quy trình đặt hàng, giao nhận và bán tại quầy
Trong TMĐT bán lẻ, hành trình mua hàng điển hình gồm: chọn sản phẩm → thêm giỏ → xác nhận thông tin giao nhận và thanh toán → tạo đơn → xử lý và giao nhận → hoàn tất. Tùy chiến lược kinh doanh, hệ thống có thể hỗ trợ nhiều hình thức nhận hàng:

1. Giao tận nơi (SHIP): đơn được xử lý theo chuỗi trạng thái vận chuyển đến khách.
2. Nhận tại cửa hàng (STORE): khách đặt online và đến cửa hàng nhận; đơn đi qua các trạng thái phù hợp với việc chuẩn bị và bàn giao tại quầy.
3. Bán tại quầy (POS): giao dịch phát sinh trực tiếp tại cửa hàng, thường hoàn tất ngay tại thời điểm bán.
   Hình thức thanh toán cũng ảnh hưởng đến vòng đời của đơn. Đơn thanh toán chuyển khoản QR cần chờ xác nhận giao dịch trước khi được đưa vào xử lý, còn đơn thanh toán tiền mặt tại cửa hàng có thể vào xử lý ngay. Vì vậy, mỗi đơn hàng cần được quản lý bằng một mô hình trạng thái xác định, trong đó chỉ cho phép một số chuyển trạng thái hợp lệ (ví dụ chỉ được hủy khi đơn chưa giao đi hoặc chưa bàn giao). Mô hình trạng thái cụ thể của hệ thống được trình bày ở Chương 3.
   Việc mô hình hóa đúng các luồng trên giúp hệ thống phản ánh trung thực doanh số theo kênh, tránh nhầm lẫn giữa đơn online nhận tại cửa hàng và đơn POS thuần túy, đồng thời hỗ trợ kiểm soát tồn kho nhất quán giữa các kênh.
   2.1.3 Quản lý kho biến thể và chương trình khuyến mãi
   Sản phẩm công nghệ thường được bán theo biến thể (dung lượng, màu sắc, cấu hình…). Do đó, tồn kho cần gắn với biến thể thay vì chỉ gắn với “sản phẩm gốc”. Khi đặt hàng hoặc bán POS, hệ thống trừ tồn đúng biến thể để tránh bán vượt số lượng thực tế.
   Bên cạnh đó, các chương trình khuyến mãi (giảm giá theo khung giờ, mã giảm giá, phiếu mua hàng theo chiến dịch…) là công cụ kích cầu phổ biến. Việc thiết kế khuyến mãi cần gắn với điều kiện áp dụng rõ ràng (danh mục, thương hiệu, thời gian hiệu lực…) để vừa linh hoạt về marketing, vừa kiểm soát được trong quy trình thanh toán và báo cáo.
   2.2 Hệ thống gợi ý sản phẩm
   Hệ thống gợi ý sản phẩm (product recommendation) là tập hợp các kỹ thuật đề xuất danh sách mặt hàng có khả năng phù hợp với người dùng, nhằm giảm chi phí tìm kiếm thông tin và tăng xác suất chuyển đổi. Trong TMĐT, gợi ý có thể xuất hiện ở trang chủ, trang chi tiết sản phẩm, giỏ hàng hoặc các khối "sản phẩm liên quan / vừa xem / thường mua cùng".
   Hiệu quả của gợi ý phụ thuộc vào chất lượng dữ liệu hành vi, độ phủ danh mục và cách trình bày trên giao diện [2]. Trong phạm vi đề tài, các hướng tiếp cận được xem xét gồm: gợi ý dựa trên lịch sử xem, gợi ý dựa trên hành vi mua (thường mua cùng), gợi ý dựa trên thuộc tính sản phẩm (phụ kiện tương thích) và gợi ý sản phẩm tương tự làm cơ chế dự phòng; đồng thời nêu các nguyên tắc thiết kế phù hợp môi trường đồ án.
   2.2.1 Các hướng tiếp cận và dữ liệu đầu vào
   Dữ liệu đầu vào của hệ thống gợi ý thường chia làm hai loại. Phản hồi tường minh (explicit feedback) là đánh giá, điểm số do người dùng chủ động cung cấp. Phản hồi ngầm (implicit feedback) là hành vi như xem sản phẩm, thêm giỏ, mua hàng; loại này dồi dào hơn nhưng chỉ gián tiếp thể hiện mức độ quan tâm. Hai khó khăn thường gặp là khởi đầu lạnh (cold start), khi sản phẩm hoặc người dùng mới chưa có dữ liệu hành vi, và dữ liệu thưa (sparsity), khi số lượng tương tác quá ít so với quy mô danh mục.
   Các hướng tiếp cận phổ biến được so sánh trong Bảng 2.1.
   Bảng 2.1. So sánh các hướng tiếp cận gợi ý sản phẩm
   Hướng tiếp cận Dữ liệu sử dụng Ưu điểm Hạn chế Áp dụng trong đề tài
   Lọc theo nội dung (content-based) Thuộc tính sản phẩm (danh mục, thông số kỹ thuật) Không cần lịch sử mua, xử lý được sản phẩm mới Phụ thuộc chất lượng thông số, ít bất ngờ Có: phụ kiện tương thích, sản phẩm tương tự
   Lọc cộng tác (collaborative filtering) Ma trận người dùng – sản phẩm Khai thác được sở thích tiềm ẩn Cần nhiều dữ liệu, chịu ảnh hưởng của khởi đầu lạnh và dữ liệu thưa Không
   Luật kết hợp (association rules) Các giỏ hàng/đơn hàng Dễ hiểu, giải thích được Cần đủ số đơn hoàn tất để thống kê ổn định Có: thường mua cùng
   Dựa trên ngữ cảnh/hành vi gần đây Lịch sử xem trong phiên hoặc trên trình duyệt Đơn giản, phản hồi nhanh Chỉ phản ánh quan tâm ban đầu Có: sản phẩm đã xem gần đây
   Kết hợp (hybrid) Nhiều nguồn trên Bù trừ điểm yếu của từng hướng Thiết kế phức tạp hơn Có: ghép nhiều lớp theo thứ tự ưu tiên

Lựa chọn của đề tài: Do quy mô dữ liệu của một cửa hàng nhỏ, yêu cầu kết quả giải thích được và dễ vận hành trên backend, đề tài không dùng lọc cộng tác hay học máy. Thay vào đó, hệ thống kết hợp thống kê đồng xuất hiện trong đơn hàng, đối sánh thuộc tính sản phẩm và cơ chế dự phòng nhiều tầng, thuộc hướng tiếp cận kết hợp ở mức đơn giản.
2.2.2. Gợi ý dựa trên lịch sử xem (recently viewed)
Gợi ý theo lịch sử xem ghi nhận các sản phẩm người dùng đã mở xem trong thời gian gần đây và hiển thị lại dưới dạng danh sách “sản phẩm đã xem”. Cách tiếp cận này thuộc nhóm tận dụng tín hiệu hành vi ngầm (implicit feedback): việc xem sản phẩm cho thấy sự quan tâm ban đầu, dù chưa chắc đã mua.
Ưu điểm của phương pháp là dễ triển khai, phản hồi nhanh và dễ hiểu đối với người dùng. Quy trình điển hình gồm:

1. Người dùng xem trang chi tiết sản phẩm.
2. Hệ thống ghi nhận sản phẩm vào lịch sử xem (có giới hạn số phần tử, ưu tiên mới nhất).
3. Khi người dùng quay lại trang chủ hoặc các vị trí phù hợp, hệ thống hiển thị danh sách đã xem.
4. Người dùng có thể tiếp tục xem lại, loại bỏ từng mục hoặc xóa lịch sử.
   Phương pháp này đặc biệt hữu ích khi khách đang so sánh nhiều sản phẩm cùng nhóm và cần quay lại nhanh các lựa chọn đã xem.

2.2.3. Gợi ý theo hành vi mua
Gợi ý theo hành vi mua khai thác dữ liệu giao dịch đã hoàn tất nhằm tìm ra các sản phẩm thường xuất hiện cùng nhau trong một đơn hàng (co-purchase, hay "Thường mua cùng"). Hướng tiếp cận này gắn liền với bài toán khai thác luật kết hợp trên dữ liệu bán hàng. So với tín hiệu từ lịch sử xem, hành vi mua phản ánh mức độ quan tâm thực tế và cam kết rõ rệt hơn; do đó, hệ thống chỉ tính toán trên các đơn hàng đã hoàn tất, vì đơn bị hủy hoặc chưa hoàn tất không thể hiện giao dịch mua bán thực sự.
Trong lý thuyết luật kết hợp, mức độ liên kết giữa hai sản phẩm thường được đánh giá thông qua ba chỉ số chính:
• Độ hỗ trợ (Support): Tỷ lệ đơn hàng chứa đồng thời cả hai sản phẩm.
• Độ tin cậy (Confidence): Tỷ lệ đơn hàng có sản phẩm thứ hai trong số các đơn hàng đã chứa sản phẩm thứ nhất.
• Độ nâng (Lift): Mức độ so sánh giữa tần suất mua cùng nhau thực tế với tần suất kỳ vọng nếu hai sản phẩm được mua hoàn toàn độc lập.
Trong bối cảnh gợi ý ngay trên trang chi tiết sản phẩm, sản phẩm đang xem luôn được giữ cố định, do đó thứ tự xếp hạng theo các chỉ số trên chủ yếu phụ thuộc vào một đại lượng cốt lõi: số lượng đơn hàng hoàn tất chứa đồng thời sản phẩm đang xem và sản phẩm ứng viên. Vì vậy, hệ thống sử dụng trực tiếp đại lượng này làm điểm xếp hạng thay vì tính thêm các chỉ số chuẩn hóa phức tạp. Cách tiếp cận này gọn nhẹ, minh bạch, dễ giải thích và phù hợp với quy mô dữ liệu của hệ thống bán lẻ. Công thức tính điểm, luồng xử lý và minh họa cụ thể trên dữ liệu thực tế được trình bày chi tiết ở Chương 3.
Tuy nhiên, hạn chế của hướng gợi ý theo hành vi mua là các sản phẩm mới ra mắt hoặc ít giao dịch có thể chưa có đủ dữ liệu đồng mua. Khi rơi vào trường hợp này, hệ thống cần kết hợp thêm các lớp gợi ý khác để bổ sung và duy trì trải nghiệm đề xuất liên tục (trình bày ở mục 2.2.4 và 2.2.5).
2.2.4. Gợi ý theo thuộc tính sản phẩm: phụ kiện tương thích
Gợi ý theo thuộc tính (lọc theo nội dung) dựa trên việc so khớp thông tin mô tả và thuộc tính của sản phẩm thay vì phụ thuộc vào lịch sử giao dịch. Trong lĩnh vực bán lẻ thiết bị công nghệ, một yếu tố then chốt là tính tương thích phần cứng: các dòng phụ kiện như ốp lưng, cáp/củ sạc, kính cường lực hay dây đeo chỉ phù hợp với một số mã thiết bị nhất định.
Quy trình gợi ý phụ kiện tương thích được triển khai qua hai bước chính:
• Bước 1 – Trích xuất khóa nhận dạng thiết bị: Đọc và trích xuất mã model/tên dòng máy từ trường thông số kỹ thuật của sản phẩm chính mà khách hàng đang xem.
• Bước 2 – Đối sánh và lọc phụ kiện: So khớp mã nhận dạng vừa trích xuất với danh sách model tương thích được khai báo trên các sản phẩm phụ kiện, từ đó chọn ra các phụ kiện phù hợp để đề xuất.
Ưu điểm nổi bật của hướng tiếp cận này là không yêu cầu dữ liệu lịch sử đơn hàng, nhờ đó vẫn hoạt động hiệu quả cho các thiết bị mới ra mắt chưa có giao dịch mua kèm. Tuy nhiên, phương pháp này có hạn chế là phụ thuộc trực tiếp vào mức độ đầy đủ và tính thống nhất khi nhập liệu thông số kỹ thuật trong hệ thống. Các quy tắc đối sánh và xử lý chi tiết được trình bày ở Chương 3.
2.2.5 Gợi ý sản phẩm tương tự và cơ chế dự phòng nhiều tầng
Gợi ý sản phẩm tương tự là hình thức đơn giản nhất của phương pháp lọc theo nội dung, thực hiện đề xuất các sản phẩm thuộc cùng danh mục với sản phẩm mà khách hàng đang xem. Do luôn trả về kết quả miễn là trong danh mục vẫn còn sản phẩm khác, phương pháp này thường được thiết kế làm lớp bổ sung cuối cùng.
Trong thực tế vận hành, mỗi phương pháp gợi ý riêng lẻ ở trên đều có thể trả về danh sách rỗng hoặc không đủ số lượng hiển thị — chẳng hạn khi sản phẩm mới chưa có đơn hàng đồng mua hoặc chưa được khai báo phụ kiện tương thích. Để khắc phục tình trạng này, hệ thống áp dụng cơ chế dự phòng (fallback) thông qua quy trình xử lý tuần tự:
• Xếp hạng theo thứ tự ưu tiên: Tổ chức các tầng gợi ý từ mức độ liên quan cao đến thấp và tự động chuyển sang tầng kế tiếp khi tầng trước chưa đủ số lượng.
• Hợp nhất và lọc kết quả: Ghép các danh sách ứng viên từ các tầng lại với nhau, loại bỏ sản phẩm trùng lặp (bao gồm cả sản phẩm đang xem) và cắt giới hạn theo đúng số lượng hiển thị quy định trên giao diện.
Nhờ cơ chế kết hợp này, khối gợi ý trên trang luôn duy trì được nội dung đề xuất phong phú và phù hợp ngay cả trong giai đoạn khởi đầu khi dữ liệu hành vi người dùng chưa đầy đủ. Thứ tự ưu tiên cụ thể và lưu đồ xử lý ghép kết quả của hệ thống được trình bày chi tiết ở Chương 3.
2.2.6 Nguyên tắc thiết kế gợi ý trong thương mại điện tử
Khi tích hợp gợi ý vào website bán hàng, cần tuân thủ các nguyên tắc sau:
• Minh bạch mục đích khối gợi ý: Hiển thị rõ tiêu đề ngữ cảnh (ví dụ: "Sản phẩm đã xem", "Thường mua cùng", "Phụ kiện tương thích") để người dùng dễ dàng nhận biết cơ sở đề xuất.
• Tối ưu bố cục hiển thị: Không làm rối giao diện; ưu tiên đặt khối gợi ý tại các vị trí hợp lý với số lượng sản phẩm đề xuất vừa đủ.
• Tôn trọng quyền kiểm soát của người dùng: Cho phép người dùng chủ động xóa lịch sử đã xem khi có nhu cầu.
• Đảm bảo tính xác thực của dữ liệu: Phân biệt rõ gợi ý dựa trên hành vi/thuộc tính thực tế với các khối quảng cáo cứng hoặc nội dung giả lập thiếu căn cứ dữ liệu.
• Kết hợp đa tín hiệu và cơ chế dự phòng: Phối hợp nhiều nguồn tín hiệu (lịch sử xem, lịch sử mua, thuộc tính sản phẩm) theo thứ tự ưu tiên, đồng thời có phương án dự phòng khi dữ liệu còn thưa.
• Tuân thủ chặt chẽ ràng buộc nghiệp vụ: Chỉ đề xuất các sản phẩm đang ở trạng thái mở bán, loại trừ sản phẩm hiện tại đang xem và không lặp lại trùng lặp sản phẩm giữa các khối gợi ý trên cùng một trang.
2.3. Công nghệ phát triển hệ thống
Các công nghệ được lựa chọn dựa trên khả năng phát triển ứng dụng web hiện đại, tổ chức mã nguồn theo phân hệ nghiệp vụ, tích hợp API, hỗ trợ cơ sở dữ liệu quan hệ và tính phù hợp với phạm vi đề tài: xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm gồm gợi ý theo lịch sử xem, thường mua cùng, phụ kiện tương thích và sản phẩm tương tự.
2.3.1. Kiến trúc client–server và RESTful API
Kiến trúc client–server phân tách ứng dụng thành phía client (hiển thị giao diện, tiếp nhận thao tác, gửi yêu cầu) và phía server (xử lý nghiệp vụ, truy cập cơ sở dữ liệu, trả kết quả). Việc phân tách này hỗ trợ bảo trì, kiểm thử và mở rộng hệ thống.
Client và server giao tiếp qua HTTP. RESTful API là phong cách kiến trúc trong đó tài nguyên được biểu diễn bằng URL và thao tác được thực hiện qua các phương thức HTTP: GET (truy vấn), POST (tạo mới), PATCH (cập nhật một phần), PUT (thay thế toàn bộ) và DELETE (xóa) [3]. Dữ liệu trao đổi thường ở dạng JSON.
Với hệ thống này, các nhóm tài nguyên điển hình gồm sản phẩm, danh mục, biến thể tồn kho, đơn hàng và tài khoản. Hệ thống gợi ý được bố trí theo hai loại khác nhau về vị trí xử lý: (sản phẩm đã xem gần đây) lưu và đọc lịch sử trên trình duyệt; (sản phẩm thường mua cùng) dựa trên dữ liệu đơn hàng phía server. Frontend không truy cập trực tiếp cơ sở dữ liệu.
2.3.2. Next.js và React
React là thư viện JavaScript xây dựng giao diện theo mô hình component, giúp tái sử dụng mã nguồn, quản lý trạng thái và chia nhỏ ứng dụng thành các đơn vị dễ bảo trì [4]. Next.js là framework dựa trên React, bổ sung khả năng định tuyến theo thư mục, tối ưu hóa build, kết hợp rendering phía server và client, quản lý tài nguyên tĩnh [5]. TypeScript được sử dụng cùng React và Next.js để bổ sung kiểm tra kiểu dữ liệu, hạn chế lỗi do dữ liệu không đúng cấu trúc [6]. Giao diện được hỗ trợ bởi Tailwind CSS [7]; giao tiếp với backend thực hiện qua HTTP client (Axios).
Trong đề tài, Next.js đảm nhiệm giao diện cửa hàng (duyệt sản phẩm, giỏ hàng, đặt hàng) và giao diện theo vai trò Admin/Seller (quản lý sản phẩm, kho, đơn hàng). Đối với hệ thống gợi ý:
• Lịch sử xem: khi người dùng xem trang chi tiết sản phẩm, frontend ghi nhận lịch sử vào localStorage và hiển thị danh sách "đã xem gần đây".
• Thường mua cùng và phụ kiện tương thích: frontend gọi API và hiển thị kết quả do backend tính toán.
• Sản phẩm tương tự: frontend lấy sản phẩm cùng danh mục qua API.
• Frontend ghép các khối theo thứ tự ưu tiên và loại các sản phẩm trùng nhau trước khi hiển thị
2.3.3. Spring Boot và kiến trúc hexagonal
Spring Boot là framework phát triển ứng dụng server trên nền tảng Java, phù hợp xây dựng REST API, tích hợp bảo mật và truy cập cơ sở dữ liệu [8]. Backend của hệ thống được tổ chức theo hướng hexagonal (ports & adapters) [9], tách rõ lõi nghiệp vụ khỏi chi tiết kỹ thuật của framework web và lớp lưu trữ.
Các thành phần cơ bản gồm:
• Domain / application: mô hình nghiệp vụ, quy tắc và các use case.
• Inbound adapter (web): tiếp nhận yêu cầu HTTP, ánh xạ DTO và gọi use case.
• Outbound adapter (persistence): truy vấn cơ sở dữ liệu và ánh xạ giữa thực thể lưu trữ với mô hình nghiệp vụ.
• Port: hợp đồng giao tiếp giữa lõi ứng dụng và các adapter.
• Security: xác thực và phân quyền theo vai trò (Admin, Seller, Customer).
Backend được chia theo phân hệ nghiệp vụ chính như auth, catalog, inventory, order, payment, review, recommend, cùng các thành phần dùng chung (config, security, shared). Cách tổ chức này hỗ trợ RESTful API và cho phép phân hệ gợi ý (recommend) phát triển độc lập: các thuật toán xếp hạng nằm trong lõi nghiệp vụ, còn truy vấn dữ liệu đơn hàng và sản phẩm nằm ở adapter lưu trữ.
2.3.4. PostgreSQL và Spring Data JPA
PostgreSQL là hệ quản trị cơ sở dữ liệu quan hệ mã nguồn mở, lưu trữ dữ liệu dưới dạng bảng với khóa chính, khóa ngoại và ràng buộc dữ liệu [10]. Cơ sở dữ liệu quan hệ phù hợp với hệ thống cần quản lý nhiều thực thể có mối liên hệ rõ ràng như tài khoản, sản phẩm, biến thể tồn kho, đơn hàng, dòng đơn và nhật ký điều chỉnh kho.
Spring Data JPA là lớp truy cập dữ liệu trên JPA, cho phép backend thao tác PostgreSQL thông qua repository và ánh xạ đối tượng–quan hệ [11]. Trong kiến trúc hexagonal, JPA entity và Spring Data repository thuộc persistence adapter; dữ liệu được ánh xạ sang mô hình domain trước khi đi vào use case.
Về gợi ý sản phẩm: gợi ý thường mua cùng lấy nguồn từ dữ liệu đơn hàng và dòng đơn đã lưu trên PostgreSQL, tính bằng truy vấn đếm số đơn hoàn tất chứa đồng thời hai sản phẩm; phụ kiện tương thích đọc thông số kỹ thuật của sản phẩm trong cơ sở dữ liệu; lịch sử xem không lưu trên máy chủ vì được giữ trên trình duyệt người dùng.
2.3.5. JWT và bcrypt
JSON Web Token (JWT) là chuẩn truyền thông tin xác thực dưới dạng token gồm header, payload và signature [12]. Sau khi đăng nhập thành công, server tạo JWT gửi về client; trong các yêu cầu tiếp theo, client gửi token để server kiểm tra chữ ký và thời hạn trước khi cho phép truy cập. Hệ thống sử dụng JWT trong lớp Spring Security [13] (kèm cơ chế token truy cập / làm mới theo thiết kế backend). JWT phù hợp với giao tiếp HTTP theo hướng không phụ thuộc phiên trạng thái phức tạp trên server, nhưng không nên lưu thông tin nhạy cảm trong payload.
Bcrypt là thuật toán băm mật khẩu một chiều. Hệ thống không lưu mật khẩu gốc mà lưu giá trị băm thông qua BCryptPasswordEncoder của Spring Security; khi đăng nhập, mật khẩu nhập vào được so sánh với giá trị băm đã lưu. Bcrypt sử dụng salt và có thể cấu hình chi phí tính toán, giúp giảm rủi ro khi dữ liệu bị lộ.
Việc kết hợp JWT và bcrypt giúp hệ thống thực hiện hai nhiệm vụ: bcrypt bảo vệ mật khẩu trong cơ sở dữ liệu; JWT xác thực người dùng khi truy cập các tài nguyên cần đăng nhập và hỗ trợ phân quyền theo vai trò. Cơ chế này áp dụng cho các API nghiệp vụ (sản phẩm, kho, đơn hàng…) và API phục vụ gợi ý theo hành vi mua khi yêu cầu người dùng đã xác thực; gợi ý theo lịch sử xem vận hành trên trình duyệt nên không phụ thuộc JWT để lưu lịch sử xem.
2.3.6 Thanh toán chuyển khoản QR và SePay
Chuyển khoản QR là hình thức thanh toán mà hệ thống tạo mã QR chứa sẵn thông tin tài khoản nhận, số tiền và nội dung chuyển khoản gắn với mã đơn hàng; khách quét mã bằng ứng dụng ngân hàng để thanh toán. Hệ thống sử dụng chuẩn VietQR để tạo ảnh mã QR.
SePay là dịch vụ theo dõi biến động số dư tài khoản ngân hàng và thông báo giao dịch cho hệ thống bên ngoài [14]. Hệ thống xác nhận thanh toán theo hai cách: truy vấn API giao dịch của SePay khi khách xem trạng thái thanh toán, và nhận thông báo giao dịch qua webhook được bảo vệ bằng khóa bí mật gửi kèm trong tiêu đề yêu cầu. Giao dịch được đối chiếu với đơn hàng qua nội dung chuyển khoản và số tiền. Khi khớp, đơn chuyển từ trạng thái chờ thanh toán sang trạng thái xử lý. Đơn chưa thanh toán sau thời hạn quy định (mặc định 300 giây) bị hủy và tồn kho được hoàn lại.

CHƯƠNG 3: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG
Chương này trình bày kiến trúc tổng thể của hệ thống, kết quả phân tích yêu cầu và use case, mô hình trạng thái đơn hàng, thiết kế hệ thống gợi ý sản phẩm, thiết kế xử lý nghiệp vụ và thiết kế cơ sở dữ liệu.
3.1. Phân tích yêu cầu hệ thống
Phân tích yêu cầu là bước xác định những chức năng hệ thống cần cung cấp, các tác nhân tương tác với hệ thống, dữ liệu cần quản lý và các tiêu chí chất lượng cần đáp ứng. Nội dung phân tích được xây dựng dựa trên mục tiêu, phạm vi của đề tài và các nghiệp vụ thực tế của hệ thống thương mại điện tử tích hợp gợi ý sản phẩm.
Hệ thống có ba nhóm tác nhân chính:
• Khách hàng (Customer): duyệt sản phẩm, sử dụng giỏ hàng, đặt hàng, theo dõi đơn và tương tác với các chức năng gợi ý sản phẩm.
• Seller: quản lý sản phẩm/biến thể thuộc phạm vi được cấp, theo dõi tồn kho và xử lý nghiệp vụ bán hàng liên quan.
• Admin: quản trị toàn hệ thống (tài khoản, danh mục, sản phẩm, kho, đơn hàng, khuyến mãi và cấu hình vận hành).
Các yêu cầu được chia thành hai nhóm: yêu cầu chức năng, mô tả các nghiệp vụ hệ thống phải thực hiện; và yêu cầu phi chức năng, mô tả các tiêu chí về bảo mật, tính đúng đắn, khả năng sử dụng và bảo trì.
3.1.1. Yêu cầu chức năng
Bảng 3.1. Các yêu cầu chức năng chính của hệ thống
Mã Yêu cầu chức năng Tác nhân
FR-01 Hệ thống cho phép người dùng đăng ký tài khoản, đăng nhập, đăng xuất và lấy lại mật khẩu khi quên. Khách hàng, Seller, Admin
FR-02 Hệ thống cho phép người dùng xem và cập nhật thông tin hồ sơ cá nhân theo vai trò. Khách hàng, Seller, Admin
FR-03 Hệ thống cho phép khách hàng duyệt danh mục, tìm kiếm, lọc sản phẩm và xem trang chi tiết sản phẩm (thông số, biến thể, hình ảnh). Khách hàng
FR-04 Hệ thống cho phép khách hàng thêm, sửa, xóa sản phẩm trong giỏ hàng và xem tạm tính trước khi đặt hàng. Khách hàng
FR-05 Hệ thống cho phép khách hàng tạo đơn hàng với hình thức giao tận nơi hoặc nhận tại cửa hàng, và thanh toán bằng QR chuyển khoản (xác nhận tự động qua SePay) hoặc tiền mặt khi nhận tại cửa hàng. Khách hàng
FR-06 Hệ thống cho phép khách hàng xem danh sách đơn hàng của mình và theo dõi trạng thái đơn. Khách hàng
FR-07 Hệ thống ghi nhận lịch sử sản phẩm đã xem trên trình duyệt và hiển thị danh sách "đã xem gần đây". Khách hàng
FR-08 Hệ thống gợi ý cho khách hàng đang xem một sản phẩm: các sản phẩm thường mua cùng (dựa trên dữ liệu đơn hàng đã hoàn tất), phụ kiện tương thích và sản phẩm tương tự, hiển thị trên trang chi tiết sản phẩm. Khách hàng
FR-09 Hệ thống cho phép Seller quản lý sản phẩm, biến thể trong phạm vi được phân quyền và theo dõi tồn kho liên quan. Seller
FR-10 Hệ thống cho phép Admin quản lý danh mục, thương hiệu, sản phẩm, biến thể và nội dung catalog. Admin
FR-11 Hệ thống cho phép Admin/Seller xem tồn kho, điều chỉnh tồn khi được phép và ghi nhận nhật ký thay đổi tồn. Admin, Seller
FR-12 Hệ thống cho phép Admin/Seller xem và cập nhật trạng thái đơn hàng theo quy trình của từng hình thức bán. Admin, Seller
FR-13 Hệ thống phân biệt các hình thức bán hàng gồm giao tận nơi, nhận tại cửa hàng và bán tại quầy (POS), đồng thời phân biệt kênh bán trực tuyến và tại quầy. Admin, Seller
FR-14 Hệ thống cho phép Admin quản lý và khách hàng áp dụng các chương trình khuyến mãi (voucher, flash sale, phiếu mua hàng, điểm tích lũy) khi đủ điều kiện. Admin, Khách hàng
FR-15 Hệ thống cho phép khách hàng xem và gửi đánh giá sản phẩm theo quy tắc đã thiết kế. Khách hàng
FR-16 Hệ thống kiểm tra quyền truy cập trước khi cho phép thực hiện các chức năng yêu cầu đăng nhập hoặc quyền Admin/Seller. Khách hàng, Seller, Admin

Các yêu cầu chức năng là cơ sở để xây dựng danh mục use case ở các mục tiếp theo. Mỗi use case được liên kết với một hoặc nhiều yêu cầu chức năng, bảo đảm tính truy vết giữa yêu cầu, thiết kế và hiện thực. Trong đó FR-07 và FR-08 là các yêu cầu cốt lõi của chức năng gợi ý sản phẩm, được thiết kế chi tiết ở mục 3.6.
3.1.2. Yêu cầu phi chức năng
Yêu cầu phi chức năng mô tả các tiêu chí chất lượng mà hệ thống cần đáp ứng khi vận hành. Các yêu cầu này không mô tả một chức năng riêng lẻ nhưng ảnh hưởng đến tính an toàn, tính đúng đắn, khả năng sử dụng và khả năng bảo trì.
Bảng 3.2. Các yêu cầu phi chức năng chính
Mã Nhóm yêu cầu Nội dung yêu cầu
NFR-01 Bảo mật mật khẩu Hệ thống không lưu mật khẩu gốc; mật khẩu được băm bằng bcrypt trước khi lưu vào cơ sở dữ liệu.
NFR-02 Xác thực Các chức năng về hồ sơ, danh sách đơn hàng của tôi, gửi đánh giá, quản lý kho, quản lý đơn và khu vực quản trị yêu cầu người dùng đăng nhập hợp lệ (JWT). Việc xem sản phẩm, xem gợi ý và đặt hàng không bắt buộc đăng nhập.
NFR-03 Phân quyền Chức năng quản trị chỉ dành cho Admin; chức năng Seller chỉ thực hiện trong phạm vi được cấp; khách hàng không truy cập được API quản trị.
NFR-04 Bảo vệ dữ liệu Người dùng chỉ được xem, sửa dữ liệu thuộc quyền sở hữu hoặc phạm vi vai trò của mình (ví dụ khách hàng chỉ xem danh sách đơn của mình).
NFR-05 Kiểm tra dữ liệu đầu vào Dữ liệu gửi đến backend được kiểm tra về kiểu dữ liệu, trường bắt buộc và phạm vi giá trị trước khi xử lý.
NFR-06 Tính toàn vẹn dữ liệu Khi tạo đơn, trừ tồn kho hoặc cập nhật trạng thái đơn, dữ liệu liên quan được lưu nhất quán.
NFR-07 Khả năng sử dụng Giao diện hiển thị trạng thái tải dữ liệu, thông báo lỗi và kết quả xử lý (thêm giỏ hàng, đặt hàng, thao tác quản trị).
NFR-08 Tương thích <mark>Giao diện được kiểm thử trên Chrome, môi trường phát triển cục bộ.</mark>
NFR-09 Khả năng bảo trì Mã nguồn backend tổ chức theo phân hệ nghiệp vụ và hướng hexagonal; frontend tách theo trang và thành phần giao diện rõ ràng.
NFR-10 Khả năng mở rộng Catalog và đơn hàng có cấu trúc đủ để mở rộng thuộc tính sản phẩm, kênh bán và thuật toán gợi ý trong các giai đoạn tiếp theo.
NFR-11 Gợi ý đã xem gần đây Lịch sử xem được lưu trên trình duyệt; thao tác ghi, đọc không làm gián đoạn việc xem sản phẩm; người dùng có thể xóa lịch sử trên giao diện.
NFR-12 Gợi ý thường mua cùng và cơ chế dự phòng Kết quả "thường mua cùng" chỉ dựa trên đơn hàng đã hoàn tất; khi chưa đủ dữ liệu, hệ thống vẫn hiển thị phụ kiện tương thích hoặc sản phẩm tương tự và không làm lỗi trang.
NFR-13 Bảo vệ khóa truy cập Thông tin kết nối cơ sở dữ liệu, bí mật JWT và khóa SePay được quản lý phía máy chủ, không hiển thị ở client.
NFR-14 Hiệu năng Các thao tác thông thường (xem catalog, thêm giỏ, truy vấn đơn, hiển thị gợi ý) có thời gian phản hồi phù hợp trong điều kiện mạng thông thường
NFR-15 Khả năng theo dõi Hệ thống lưu đơn hàng, dòng đơn và nhật ký kho phục vụ vận hành, đối soát và làm nguồn dữ liệu cho gợi ý "thường mua cùng".

Các yêu cầu phi chức năng là tiêu chí đối chiếu trong quá trình thiết kế, hiện thực hóa và kiểm thử hệ thống.
3.2. Kiến trúc tổng thể của hệ thống
3.2.1. Mô hình ba lớp và các thành phần
Hệ thống được xây dựng theo mô hình client – server gồm ba lớp: giao diện web (frontend), máy chủ ứng dụng (backend) và cơ sở dữ liệu. Người dùng gồm khách hàng, Seller và Admin truy cập hệ thống qua trình duyệt. Frontend tiếp nhận thao tác và gửi yêu cầu đến backend qua các API REST với dữ liệu dạng JSON. Backend xác thực, phân quyền, xử lý nghiệp vụ, truy cập cơ sở dữ liệu và làm việc với các dịch vụ bên ngoài gồm SePay (thanh toán QR) và dịch vụ email (gửi mã OTP). Frontend không truy cập trực tiếp cơ sở dữ liệu. Kiến trúc tổng thể được thể hiện trong Hình 3.1.

Hình 3.1. Sơ đồ kiến trúc tổng thể của hệ thống

Các thành phần của kiến trúc và vai trò của từng thành phần được tóm tắt trong Bảng 3.3.
Bảng 3.3. Các thành phần của kiến trúc tổng thể
Thành phần Công nghệ hoặc vị trí Vai trò
Frontend Next.js, React, TypeScript, Tailwind CSS Hiển thị giao diện cho khách hàng, Seller và Admin; gọi API của backend; lưu giỏ hàng và lịch sử xem gần đây trên trình duyệt.
Backend API Spring Boot (Java), Spring Web Tiếp nhận yêu cầu HTTP, gọi use case nghiệp vụ và trả kết quả dạng JSON. Mã nguồn tổ chức theo phân hệ nghiệp vụ và hướng hexagonal (mục 3.1.2).
Truy cập dữ liệu Spring Data JPA Ánh xạ thực thể lưu trữ với bảng trong cơ sở dữ liệu; nằm ở lớp adapter lưu trữ.
Cơ sở dữ liệu PostgreSQL Lưu tài khoản, catalog, tồn kho, đơn hàng, khuyến mãi và đánh giá.
Xác thực và phân quyền Spring Security, JWT, BCrypt Xác thực người dùng bằng access token và refresh token; phân quyền theo vai trò; mật khẩu chỉ lưu dạng băm.
Thanh toán QR SePay, VietQR Hiển thị mã QR chuyển khoản; xác nhận giao dịch tự động qua SePay bằng tra cứu giao dịch và webhook.
Dịch vụ email JavaMailSender (SMTP) Gửi mã OTP khi đăng ký tài khoản và khi đặt lại mật khẩu.
Gợi ý đã xem gần đây Frontend (localStorage) Ghi nhận danh sách sản phẩm khách vừa xem trên từng trình duyệt, không cần lưu trên máy chủ.
Gợi ý thường mua cùng Backend và PostgreSQL Thống kê các sản phẩm cùng xuất hiện trong đơn hàng đã hoàn tất.
Gợi ý phụ kiện tương thích Backend và PostgreSQL Đối chiếu thông số sản phẩm đang xem với thông số phụ kiện để tìm phụ kiện dùng được cho thiết bị đó.
Gợi ý sản phẩm tương tự Backend và PostgreSQL Lấy các sản phẩm cùng danh mục với sản phẩm đang xem.

3.2.2. Tổ chức mã nguồn phía máy chủ theo kiến trúc hexagonal
Backend được chia thành các phân hệ nghiệp vụ độc lập gồm: auth (tài khoản và xác thực), catalog (danh mục và sản phẩm), inventory (tồn kho), order (đơn hàng), payment (thanh toán), review (đánh giá), recommend (gợi ý), loyalty (điểm tích lũy), membership (hạng thành viên), voucher (mã giảm giá), flashsale (khung giờ giảm giá nhanh), giftvoucher (phiếu quà) và store (cửa hàng). Các thành phần dùng chung như cấu hình, bảo mật và tiện ích nằm ngoài các phân hệ.
Trong mỗi phân hệ, mã nguồn được tổ chức theo hướng hexagonal (ports and adapters) với ba phần:

1. Domain: chứa mô hình nghiệp vụ và các chính sách thuần túy, ví dụ chính sách chuyển trạng thái đơn hàng, thuật toán xếp hạng sản phẩm thường mua cùng, quy tắc so khớp phụ kiện. Phần này không phụ thuộc vào Spring hay JPA.
2. Application: chứa các use case điều phối nghiệp vụ và định nghĩa các cổng (port). Cổng vào mô tả những việc hệ thống cung cấp; cổng ra mô tả những gì hệ thống cần từ bên ngoài như lưu dữ liệu, gửi email, tra cứu giao dịch SePay. Giao dịch cơ sở dữ liệu được khai báo ở tầng use case.
3. Adapter: kết nối lõi nghiệp vụ với thế giới bên ngoài. Adapter vào gồm các controller nhận yêu cầu HTTP, chuyển thành lời gọi use case rồi chuyển kết quả thành phản hồi. Adapter ra hiện thực các cổng ra, gồm lưu trữ bằng JPA, gửi email và gọi SePay.
   Quy tắc phụ thuộc là adapter vào gọi application, application gọi domain, và adapter ra hiện thực các cổng do application định nghĩa. Controller không gọi trực tiếp kho dữ liệu (repository) và không trả về thực thể JPA. Cách tổ chức này giúp kiểm thử đơn vị lõi nghiệp vụ mà không cần khởi động Spring, đồng thời khi thay đổi dịch vụ bên ngoài như SePay hay email thì chỉ ảnh hưởng đến adapter tương ứng.
   3.2.3. Xác thực, phân quyền và giao tiếp giữa các thành phần
   Frontend và backend trao đổi dữ liệu qua RESTful API. Sau khi đăng nhập, backend cấp access token và refresh token dạng JWT, lưu trong cookie httpOnly với thuộc tính SameSite ở mức Strict, nên mã JavaScript trên trình duyệt không đọc được token. Việc phân quyền theo vai trò được thực hiện ở backend: nhóm API quản trị chỉ dành cho Admin, nhóm API của shop chỉ dành cho Seller và nhóm API khách hàng yêu cầu đăng nhập với vai trò khách hàng.
   Một số API được mở công khai để khách chưa đăng nhập vẫn sử dụng được, gồm xem catalog và gợi ý sản phẩm, tạo đơn hàng, xem thông tin đơn và trạng thái thanh toán theo mã đơn, và nhận thông báo (webhook) từ SePay. Thông tin kết nối cơ sở dữ liệu, khóa ký JWT và cấu hình SePay được quản lý ở phía backend, không công khai ở phía giao diện.
   3.3. Phân tích use case
   Use case là kỹ thuật mô tả sự tương tác giữa tác nhân bên ngoài và hệ thống nhằm đạt được một mục tiêu nghiệp vụ cụ thể. Mỗi use case tập trung vào giá trị mà hệ thống mang lại cho tác nhân, không mô tả cách cài đặt, cấu trúc API hay cơ sở dữ liệu. Trong đề tài, mỗi use case được gán mã định danh dạng UC-xx và liên kết với một hoặc nhiều yêu cầu chức năng FR-xx ở Bảng 3.1, bảo đảm tính truy vết từ yêu cầu đến thiết kế.
   Để báo cáo tập trung vào các nghiệp vụ cốt lõi, mục này chỉ đặc tả đầy đủ những use case có nghiệp vụ phức tạp hoặc liên quan trực tiếp đến hệ thống gợi ý sản phẩm. Các use case nền tảng còn lại được đặc tả tóm tắt ở mục 3.4.1. Ba use case hỗ trợ ít quan trọng là đăng ký tài khoản, đăng nhập và đăng xuất, quản lý hồ sơ cá nhân được trình bày ở Phụ lục.
   3.3.1. Xác định tác nhân
   Tác nhân là người dùng hoặc hệ thống bên ngoài có tương tác trực tiếp với hệ thống. Trong đề tài, các tác nhân được xác định như sau.
   Bảng 3.4. Các tác nhân trong hệ thống
   Mã Tác nhân Mô tả
   ACT-01 Khách hàng Người dùng mua sắm trên website: duyệt sản phẩm, dùng giỏ hàng, đặt hàng, theo dõi đơn và sử dụng hai loại gợi ý sản phẩm.
   ACT-02 Seller Người bán được phân quyền quản lý sản phẩm/biến thể, theo dõi tồn kho và xử lý nghiệp vụ bán hàng trong phạm vi được cấp.
   ACT-03 Admin Người quản trị hệ thống: quản lý danh mục, sản phẩm, kho, đơn hàng, khuyến mãi và cấu hình vận hành.
   ACT-04 Dịch vụ thanh toán SePay Dịch vụ bên ngoài hỗ trợ thanh toán QR chuyển khoản; hệ thống tạo yêu cầu/hiển thị QR và nhận kết quả thanh toán (ví dụ qua webhook) theo thiết kế tích hợp.
   Trong sơ đồ use case, Khách hàng, Seller và Admin là các tác nhân chính. SePay là tác nhân phụ vì nằm ngoài phạm vi quản lý của hệ thống nhưng có tương tác với hệ thống trong các use case liên quan thanh toán QR.
   Các xử lý nội bộ như trừ tồn kho, cập nhật trạng thái đơn, ghi nhật ký kho hoặc tính toán gợi ý “thường mua cùng” không được xem là tác nhân. Những xử lý này là trách nhiệm của chính hệ thống và được mô tả trong luồng sự kiện , sơ đồ tuần tự.
   3.3.2. Danh mục use case
   Từ các yêu cầu chức năng ở mục 3.1.1, hệ thống được xác định gồm các use case như Bảng 3.5.
   Bảng 3.5. Danh mục các use case trong hệ thống
   Mã UC Tên UC Tác nhân chính Yêu cầu liên quan Mô tả ngắn
   UC-01 Đăng ký tài khoản Khách hàng FR-01 Người dùng tạo tài khoản mới để sử dụng hệ thống.
   UC-02 Đăng nhập và đăng xuất Khách hàng, Seller, Admin FR-01, FR-16 Người dùng xác thực để truy cập các chức năng phù hợp với quyền của mình.
   UC-03 Quản lý hồ sơ cá nhân Khách hàng, Seller, Admin FR-02 Người dùng xem hoặc cập nhật thông tin hồ sơ theo vai trò.
   UC-04 Duyệt và xem sản phẩm Khách hàng FR-03 Khách hàng xem danh mục, tìm kiếm/lọc và xem trang chi tiết sản phẩm.
   UC-05 Quản lý giỏ hàng Khách hàng FR-04 Khách hàng thêm, sửa, xóa sản phẩm trong giỏ và xem tạm tính.
   UC-06 Đặt hàng Khách hàng FR-05, FR-13 Khách hàng tạo đơn (giao tận nơi hoặc nhận tại cửa hàng theo luồng thiết kế), chọn biến thể và số lượng hợp lệ.
   UC-07 Thanh toán đơn hàng Khách hàng (SePay là tác nhân phụ) FR-05 Khách hàng thanh toán bằng QR chuyển khoản qua SePay; tại quầy có thể thanh toán tiền mặt hoặc QR theo nghiệp vụ POS.
   UC-08 Theo dõi đơn hàng của tôi Khách hàng FR-06 Khách hàng xem danh sách đơn và trạng thái đơn của mình.
   UC-09 Xem gợi ý sản phẩm đã xem gần đây Khách hàng FR-07 Hệ thống ghi nhận lịch sử xem trên trình duyệt và hiển thị gợi ý theo lịch sử xem.
   UC-10 Xem gợi ý sản phẩm thường mua cùng Khách hàng FR-08 Hệ thống gợi ý các sản phẩm thường được mua cùng dựa trên dữ liệu đơn hàng (hành vi mua).
   UC-11 Đánh giá sản phẩm Khách hàng FR-15 Khách hàng xem/gửi đánh giá sản phẩm theo quy tắc đã thiết kế.
   UC-12 Quản lý danh mục sản phẩm Admin; Seller (phạm vi hạn chế) FR-09, FR-10 Quản lý danh mục, thương hiệu, sản phẩm và biến thể theo phân quyền.
   UC-13 Quản lý kho Admin, Seller FR-11 Xem tồn kho, điều chỉnh tồn khi được phép và ghi nhận nhật ký.
   UC-14 Quản lý đơn hàng Admin, Seller FR-12, FR-13 Xem và cập nhật trạng thái đơn; hỗ trợ phân biệt kênh online/POS theo thiết kế.
   UC-15 Quản lý khuyến mãi Admin; Khách hàng (áp dụng) FR-14 Admin quản lý các chương trình khuyến mãi (voucher, flash sale...); khách hàng áp dụng khi đủ điều kiện.

Ba use case UC-01 (Đăng ký tài khoản), UC-02 (Đăng nhập và đăng xuất) và UC-03 (Quản lý hồ sơ cá nhân) là các use case hỗ trợ ít quan trọng hơn so với nghiệp vụ mua bán. Vì vậy ba use case này được đưa xuống Phụ lục , nhưng vẫn được liệt kê trong Bảng 3.5 để bảo đảm danh mục đầy đủ.
Yêu cầu FR-16 về xác thực và phân quyền là yêu cầu dùng chung. Yêu cầu này áp dụng cho mọi use case cần đăng nhập hoặc cần quyền Admin hoặc Seller, nên không được mô hình hóa thành một use case nghiệp vụ riêng.
Để sơ đồ rõ ràng và không có quá nhiều đường liên kết, các use case được biểu diễn bằng hai sơ đồ: sơ đồ của khách hàng gồm UC-04 đến UC-11 và sơ đồ của Admin và Seller gồm UC-12 đến UC-15.
3.3.3. Sơ đồ use case của khách hàng
Sơ đồ trong Hình 3.2 mô tả các tương tác của khách hàng với hệ thống: duyệt sản phẩm, quản lý giỏ hàng, đặt hàng, thanh toán, theo dõi đơn hàng, xem gợi ý và đánh giá sản phẩm.
Trong sơ đồ có hai quan hệ mở rộng (extend). Thứ nhất, UC-09 và UC-10 mở rộng UC-04, vì các khối gợi ý chỉ xuất hiện khi khách hàng mở trang chi tiết sản phẩm. Thứ hai, UC-07 mở rộng UC-06, vì bước thanh toán QR chỉ xảy ra khi khách chọn phương thức thanh toán này; đơn thanh toán tiền mặt tại cửa hàng không đi qua bước này.
Hai use case gợi ý UC-09 và UC-10 được tách riêng vì khác nguồn dữ liệu và nơi xử lý. UC-09 xử lý chủ yếu trên trình duyệt từ lịch sử xem của từng người dùng, còn UC-10 được tính trên máy chủ từ dữ liệu các đơn hàng đã hoàn tất.
SePay là tác nhân phụ của UC-07. Việc Seller phản hồi đánh giá và Admin ẩn hoặc hiện đánh giá là chức năng quản lý đi kèm UC-11, không được vẽ riêng để sơ đồ gọn.

Hình 3.2. Sơ đồ use case của khách hàng
3.3.4. Sơ đồ use case của Admin và Seller
Admin và Seller chịu trách nhiệm vận hành danh mục sản phẩm, kho, đơn hàng và khuyến mãi (UC-12 đến UC-15). Admin tham gia cả bốn use case. Seller tham gia UC-12 trong phạm vi hạn chế, UC-13 và UC-14 trong phạm vi shop của mình; Seller không cấu hình khuyến mãi. Mọi chức năng đều yêu cầu đăng nhập và đúng quyền.
Để thể hiện rõ phạm vi công việc, các use case lớn được phân rã thành các chức năng cụ thể trong Hình 3.3:
• UC-12 gồm ba chức năng: UC-12.1 quản lý danh mục và thương hiệu, UC-12.2 quản lý sản phẩm, UC-12.3 quản lý biến thể.
• UC-13 gồm hai chức năng: UC-13.1 xem tồn kho và UC-13.2 điều chỉnh tồn kho.
• UC-14 gồm ba chức năng: UC-14.1 xem đơn hàng, UC-14.2 cập nhật trạng thái đơn và UC-14.3 lập đơn bán tại quầy (POS).
• UC-15 gồm hai chức năng: UC-15.1 cấu hình khuyến mãi do Admin thực hiện và UC-15.2 áp dụng khuyến mãi do khách hàng thực hiện khi đặt hàng, nên khách hàng cũng xuất hiện trong sơ đồ này.
Các thao tác thêm, xem, sửa, xóa không được tách thành use case độc lập để tránh sơ đồ quá phức tạp.

Hình 3.3. Sơ đồ use case của Admin và Seller
3.4. Đặc tả use case
Mục này đặc tả các use case của hệ thống theo hai mức. Năm use case có luồng xử lý đơn giản, ít ràng buộc nghiệp vụ được trình bày tóm tắt ở mục 3.4.1. Bảy use case có nghiệp vụ phức tạp, ảnh hưởng nhiều dữ liệu, có tương tác với dịch vụ thanh toán SePay hoặc là thành phần cốt lõi của hệ thống gợi ý được đặc tả đầy đủ ở mục 3.4.2. Các đặc tả này là cơ sở để xây dựng sơ đồ tuần tự ở mục 3.7, thiết kế dữ liệu ở mục 3.8.
3.4.1. Các use case nền tảng
Năm use case dưới đây là các chức năng nền tảng của website. Mỗi use case được trình bày ngắn gọn theo các thành phần chính của đặc tả.
Bảng 3.6. Đặc tả use case UC-04: Duyệt và xem sản phẩm
Thành phần Nội dung
Mã use case UC-04
Tên use case Duyệt và xem sản phẩm
Tác nhân chính Khách hàng
Yêu cầu liên quan FR-03
Mục tiêu Cho phép khách hàng tìm và xem thông tin chi tiết của sản phẩm để cân nhắc trước khi mua.
Tiền điều kiện Khách truy cập được website. Use case không yêu cầu đăng nhập.
Hậu điều kiện Thông tin sản phẩm được hiển thị. Use case không làm thay đổi dữ liệu nghiệp vụ.
Luồng chính Khách chọn danh mục, nhập từ khóa hoặc chọn bộ lọc. Hệ thống hiển thị danh sách sản phẩm phù hợp. Khách chọn một sản phẩm. Hệ thống hiển thị trang chi tiết gồm thông số kỹ thuật, biến thể, giá, hình ảnh, đánh giá và các khối gợi ý.
Luồng thay thế Không có sản phẩm phù hợp: hệ thống hiển thị thông báo trống. Sản phẩm không tồn tại hoặc đã ẩn: hệ thống hiển thị thông báo không tìm thấy. Lỗi tải dữ liệu: hệ thống hiển thị thông báo và cho phép tải lại.
Quy tắc nghiệp vụ Chỉ hiển thị sản phẩm đang ở trạng thái hiển thị công khai (ACTIVE). Khi khách mở trang chi tiết, sản phẩm được ghi vào lịch sử xem trên trình duyệt (UC-09).

Bảng 3.7. Đặc tả use case UC-05: Quản lý giỏ hàng
Thành phần Nội dung
Mã use case UC-05
Tên use case Quản lý giỏ hàng
Tác nhân chính Khách hàng
Yêu cầu liên quan FR-04
Mục tiêu Cho phép khách hàng gom các sản phẩm dự định mua, sửa số lượng và xem tạm tính trước khi đặt hàng.
Tiền điều kiện Không yêu cầu đăng nhập. Giỏ hàng được lưu trên trình duyệt của khách.
Hậu điều kiện Giỏ hàng phản ánh đúng các thay đổi của khách và tạm tính được cập nhật.
Luồng chính Khách chọn biến thể (dung lượng, màu sắc) và số lượng rồi thêm vào giỏ. Hệ thống kiểm tra số lượng và tồn kho. Hệ thống cập nhật giỏ hàng và tính tạm tính. Khách có thể sửa số lượng, xóa dòng hoặc chuyển sang đặt hàng (UC-06).
Luồng thay thế Số lượng không hợp lệ hoặc vượt tồn kho: hệ thống báo lỗi. Biến thể đã ngừng bán: hệ thống không cho thêm vào giỏ hoặc yêu cầu khách tải lại giỏ hàng.
Quy tắc nghiệp vụ Mỗi dòng trong giỏ gắn với một biến thể sản phẩm. Tạm tính dựa trên giá hiển thị tại thời điểm xem; giá được kiểm tra lại khi đặt hàng.

Bảng 3.8. Đặc tả tóm tắt use case UC-08: Theo dõi đơn hàng của tôi
Thành phần Nội dung
Mã use case UC-08
Tên use case Theo dõi đơn hàng của tôi
Tác nhân chính Khách hàng đã đăng nhập
Yêu cầu liên quan FR-06, FR-16
Mục tiêu Cho phép khách hàng xem danh sách đơn hàng của mình và trạng thái từng đơn.
Tiền điều kiện Khách đã đăng nhập và hồ sơ khách hàng có số điện thoại.
Hậu điều kiện Danh sách đơn được hiển thị. Use case không làm thay đổi trạng thái đơn.
Luồng chính Khách mở mục đơn hàng của tôi. Hệ thống lấy số điện thoại trong hồ sơ và truy vấn các đơn gắn với số điện thoại đó. Khách chọn một đơn để xem sản phẩm, hình thức nhận hàng, phương thức thanh toán và trạng thái.
Luồng thay thế Chưa có đơn nào: hệ thống hiển thị danh sách trống. Hồ sơ chưa có số điện thoại: hệ thống không hiển thị đơn nào.
Quy tắc nghiệp vụ Khách chỉ xem được đơn của chính mình. Trạng thái đơn tuân theo mô hình trạng thái ở mục 3.5.

Bảng 3.9. Đặc tả tóm tắt use case UC-12: Quản lý danh mục sản phẩm
Thành phần Nội dung
Mã use case UC-12
Tên use case Quản lý danh mục sản phẩm
Tác nhân chính Admin; Seller (trong phạm vi được cấp)
Yêu cầu liên quan FR-09, FR-10, FR-16
Mục tiêu Duy trì danh mục, thương hiệu, sản phẩm và biến thể bán hàng.
Tiền điều kiện Người dùng đã đăng nhập với quyền Admin hoặc Seller.
Hậu điều kiện Dữ liệu danh mục, sản phẩm hoặc biến thể được thêm, cập nhật hoặc xóa.
Luồng chính Người dùng mở khu vực quản lý sản phẩm. Hệ thống kiểm tra quyền. Người dùng chọn nhóm cần quản lý: danh mục và thương hiệu, sản phẩm hoặc biến thể. Người dùng thêm, sửa hoặc xóa dữ liệu. Hệ thống kiểm tra dữ liệu và các liên kết rồi lưu kết quả.
Luồng thay thế Không đủ quyền: hệ thống từ chối thao tác. Thiếu trường bắt buộc hoặc liên kết không hợp lệ: hệ thống không lưu và thông báo lỗi.
Quy tắc nghiệp vụ Seller chỉ thao tác trên sản phẩm của shop mình. Biến thể phải thuộc một sản phẩm hợp lệ. Thông số "Mã model" và "Tương thích" của sản phẩm là dữ liệu đầu vào cho gợi ý phụ kiện tương thích (mục 3.6).

Bảng 3.10. Đặc tả tóm tắt use case UC-15: Quản lý khuyến mãi
Thành phần Nội dung
Mã use case UC-15
Tên use case Quản lý khuyến mãi
Tác nhân chính Admin (cấu hình); Khách hàng (áp dụng)
Yêu cầu liên quan FR-14, FR-16
Mục tiêu Admin cấu hình các chương trình khuyến mãi; khách hàng áp dụng khi đặt hàng nếu đủ điều kiện.
Tiền điều kiện Admin đã đăng nhập đúng quyền. Khách hàng có giỏ hàng hợp lệ khi áp dụng.
Hậu điều kiện Cấu hình khuyến mãi được lưu. Khi áp dụng hợp lệ, số tiền giảm được ghi vào đơn hàng.
Luồng chính Admin tạo hoặc cập nhật voucher, flash sale hoặc phiếu mua hàng. Khi đặt hàng, khách nhập mã voucher hoặc chọn dùng điểm tích lũy nếu có. Hệ thống kiểm tra điều kiện (thời hạn, số lượt còn lại, giá trị đơn tối thiểu, sản phẩm thuộc flash sale) và tính số tiền giảm.
Luồng thay thế Mã hết hạn, hết lượt hoặc không đủ điều kiện: hệ thống không áp dụng và thông báo lý do. Giá flash sale đã thay đổi: hệ thống yêu cầu khách tải lại giỏ hàng.
Quy tắc nghiệp vụ Số tiền giảm được chốt vào đơn tại thời điểm đặt hàng, không thay đổi khi cấu hình khuyến mãi thay đổi sau đó. Chỉ Admin được cấu hình khuyến mãi.

3.4.2. Các use case cốt lõi
Các use case dưới đây được đặc tả đầy đủ gồm mục tiêu, tiền điều kiện, hậu điều kiện, luồng chính, luồng thay thế và quy tắc nghiệp vụ.
3.4.2.1. Đặc tả UC-06: Đặt hàng
Bảng 3.11. Đặc tả use case UC-06: Đặt hàng
Thành phần Nội dung
Mã use case UC-06
Tên use case Đặt hàng
Tác nhân chính Khách hàng
Tác nhân phụ Không có
Yêu cầu liên quan FR-05, FR-13
Mục tiêu Cho phép khách hàng tạo đơn từ giỏ hàng với hình thức nhận hàng và phương thức thanh toán phù hợp.
Kích hoạt Khách hàng chọn đặt hàng từ giỏ hàng.
Tiền điều kiện Giỏ hàng có ít nhất một dòng hợp lệ. Khách hàng không bắt buộc đăng nhập.
Hậu điều kiện Đơn hàng và các dòng đơn được tạo. Tồn kho của các biến thể trong đơn được trừ và được ghi vào nhật ký kho. Khách hàng được chuyển sang bước thanh toán QR (UC-07) hoặc trang xác nhận đơn.

Luồng chính

1. Khách hàng mở giỏ hàng và chọn đặt hàng.
2. Hệ thống hiển thị biểu mẫu thông tin nhận hàng, gồm giao tận nơi (SHIP) hoặc nhận tại cửa hàng (STORE), cùng các phương thức thanh toán được phép.
3. Khách hàng nhập họ tên và số điện thoại. Với giao tận nơi, khách nhập địa chỉ giao hàng. Với nhận tại cửa hàng, khách chọn cửa hàng nhận hàng.
4. Khách hàng chọn phương thức thanh toán. Nếu có, khách nhập mã voucher hoặc chọn dùng điểm tích lũy.
5. Khách hàng xác nhận đặt hàng.
6. Hệ thống kiểm tra số lượng của từng dòng và so sánh đơn giá với giá hiện hành của sản phẩm, kể cả giá flash sale.
7. Hệ thống kiểm tra tồn kho của từng biến thể và kiểm tra hình thức nhận hàng có phù hợp với phương thức thanh toán hay không.
8. Hệ thống kiểm tra số điện thoại không còn đơn thanh toán QR nào đang chờ và chưa hết hạn.
9. Hệ thống tạo đơn và các dòng đơn, ghi kênh bán là trực tuyến và gán trạng thái ban đầu theo phương thức thanh toán (mục 3.5.2).
10. Hệ thống trừ tồn kho của các biến thể và ghi nhật ký kho.
11. Hệ thống trả về mã đơn. Với thanh toán QR, giao diện chuyển khách hàng sang bước thanh toán (UC-07). Với tiền mặt tại cửa hàng, giao diện hiển thị trang xác nhận đơn.
    Luồng thay thế / ngoại lệ
    • A1: Giỏ hàng trống. Hệ thống không tạo đơn.
    • A2: Biến thể hết hàng hoặc không đủ số lượng. Hệ thống thông báo và yêu cầu khách hàng chỉnh lại giỏ hàng.
    • A3: Đơn giá trong giỏ khác giá hiện hành, ví dụ flash sale đã kết thúc. Hệ thống từ chối và yêu cầu khách hàng tải lại giỏ hàng.
    • A4: Phương thức thanh toán không phù hợp với hình thức nhận hàng. Hệ thống từ chối đơn.
    • A5: Số điện thoại đang có một đơn thanh toán QR chưa thanh toán và chưa hết hạn. Hệ thống từ chối đơn mới và yêu cầu khách thanh toán đơn cũ hoặc chờ đơn cũ hết hạn.
    • A6: Lỗi khi lưu đơn hoặc cập nhật tồn kho. Hệ thống không xác nhận đơn thành công và không để lại dữ liệu nửa vời.
    Quy tắc nghiệp vụ
    • BR-UC06-01: Mỗi dòng đơn gắn với một biến thể và có số lượng lớn hơn 0.
    • BR-UC06-02: Không tạo đơn nếu tồn kho không đủ.
    • BR-UC06-03: Giao tận nơi chỉ được thanh toán bằng QR chuyển khoản. Nhận tại cửa hàng được chọn QR chuyển khoản hoặc tiền mặt tại cửa hàng.
    • BR-UC06-04: Đơn thanh toán QR có trạng thái ban đầu là PENDING (chờ thanh toán). Đơn thanh toán tiền mặt tại cửa hàng có trạng thái ban đầu là PROCESSING (đang xử lý).
    • BR-UC06-05: Đơn được định danh bằng mã đơn và số điện thoại khách cung cấp. Khách đã đăng nhập xem lại đơn của mình theo số điện thoại trong hồ sơ (UC-08).
    3.4.2.2. Đặc tả UC-07: Thanh toán đơn hàng
    Bảng 3.12. Đặc tả use case UC-07: Thanh toán đơn hàng
    Thành phần Nội dung
    Mã use case UC-07
    Tên use case Thanh toán đơn hàng
    Tác nhân chính Khách hàng (thanh toán trực tuyến); Seller hoặc Admin (thanh toán tại quầy)
    Tác nhân phụ Dịch vụ thanh toán SePay
    Yêu cầu liên quan FR-05, FR-16
    Mục tiêu Ghi nhận thanh toán cho đơn hàng: chuyển khoản QR được xác nhận tự động qua SePay; tại quầy có thể thanh toán bằng tiền mặt hoặc QR.
    Kích hoạt Sau khi tạo đơn thanh toán QR, hoặc khi nhân viên thu tiền tại quầy.
    Tiền điều kiện Đơn tồn tại ở trạng thái PENDING và chưa hết thời hạn thanh toán.
    Hậu điều kiện Đơn được ghi nhận đã thanh toán và chuyển sang PROCESSING; hoặc đơn bị hủy khi hết thời hạn và tồn kho được hoàn lại.

Luồng chính – tiền mặt tại cửa hàng và bán tại quầy

1. Nhân viên xác nhận khách hàng trả bằng tiền mặt.
2. Hệ thống ghi nhận phương thức thanh toán là tiền mặt tại quầy (STORE_CASH) và xử lý đơn theo quy trình của hình thức bán tương ứng (mục 3.5).
   Luồng thay thế / ngoại lệ
   • A1: Quá 300 giây kể từ khi tạo đơn mà chưa nhận được tiền. Hệ thống hủy đơn (CANCELLED), hoàn lại tồn kho và ghi nhật ký kho với loại thay đổi PAYMENT_TIMEOUT.
   • A2: Thông báo webhook thiếu hoặc sai khóa bí mật, hoặc số tiền và nội dung chuyển khoản không khớp với đơn. Hệ thống không ghi nhận đơn đã thanh toán.
   • A3: Dịch vụ SePay không khả dụng. Hệ thống thông báo lỗi; đơn vẫn ở trạng thái chờ thanh toán và còn thời hạn.
   • A4: Nhận nhiều thông báo cho cùng một giao dịch. Hệ thống chỉ xử lý lần đầu và bỏ qua các lần sau.
   Quy tắc nghiệp vụ
   • BR-UC07-01: Khóa và bí mật tích hợp SePay chỉ được lưu ở phía máy chủ.
   • BR-UC07-02: Chỉ ghi nhận đã thanh toán khi đối soát nội dung chuyển khoản và số tiền thành công.
   • BR-UC07-03: Một đơn không được ghi nhận thanh toán thành công hai lần.
   • BR-UC07-04: Phương thức thanh toán phải phù hợp với hình thức nhận hàng và kênh bán (BR-UC06-03).
   3.4.2.3. Đặc tả UC-09: Gợi ý sản phẩm đã xem gần đây
   Bảng 3.13. Đặc tả use case UC-09: Gợi ý sản phẩm đã xem gần đây
   Thành phần Nội dung
   Mã use case UC-09
   Tên use case Gợi ý sản phẩm đã xem gần đây
   Tác nhân chính Khách hàng (đã đăng nhập hoặc khách vãng lai)
   Tác nhân phụ Không có
   Yêu cầu liên quan FR-07
   Mục tiêu Ghi nhận các sản phẩm khách vừa xem và hiển thị lại để khách tiện so sánh hoặc xem tiếp.
   Kích hoạt Khách hàng mở trang chi tiết sản phẩm.
   Tiền điều kiện Trình duyệt cho phép lưu dữ liệu cục bộ (localStorage).
   Hậu điều kiện Lịch sử xem được cập nhật và danh sách "đã xem gần đây" được hiển thị.

Luồng chính

1. Khách hàng mở trang chi tiết một sản phẩm.
2. Giao diện đưa mã sản phẩm lên đầu danh sách lịch sử xem trên trình duyệt. Nếu sản phẩm đã có trong danh sách thì chuyển lên đầu, không xuất hiện hai lần.
3. Giao diện cắt danh sách còn tối đa 12 sản phẩm gần nhất.
4. Khi hiển thị, giao diện loại sản phẩm đang xem khỏi danh sách.
5. Khách hàng có thể xóa từng sản phẩm hoặc xóa toàn bộ lịch sử.
   Luồng thay thế / ngoại lệ
   • A1: Trình duyệt không cho phép lưu cục bộ. Hệ thống không ghi lịch sử nhưng trang chi tiết sản phẩm vẫn hoạt động bình thường.
   • A2: Lịch sử rỗng. Hệ thống ẩn khu vực hiển thị hoặc hiển thị trạng thái trống.
   Quy tắc nghiệp vụ
   • BR-UC09-01: Lịch sử xem được lưu trên trình duyệt, không lưu trên máy chủ. Mỗi người xem có một danh sách riêng, khách vãng lai và từng tài khoản đăng nhập được tách biệt.
   • BR-UC09-02: Danh sách giữ tối đa 12 sản phẩm gần nhất.
   • BR-UC09-03: UC-09 khác UC-10. UC-09 phản ánh hành vi xem của chính người dùng trên trình duyệt; UC-10 phản ánh hành vi mua của cộng đồng khách hàng.
   3.4.2.4. Đặc tả UC-10: Gợi ý sản phẩm thường mua cùng
   Bảng 3.14. Đặc tả use case UC-10: Gợi ý sản phẩm thường mua cùng
   Thành phần Nội dung
   Mã use case UC-10
   Tên use case Gợi ý sản phẩm thường mua cùng
   Tác nhân chính Khách hàng
   Tác nhân phụ Không có
   Yêu cầu liên quan FR-08
   Mục tiêu Gợi ý các sản phẩm thường xuất hiện cùng sản phẩm đang xem trong các đơn hàng đã hoàn tất.
   Kích hoạt Khách hàng mở trang chi tiết sản phẩm.
   Tiền điều kiện Sản phẩm đang xem tồn tại và đang được bán. Khách hàng không bắt buộc đăng nhập.
   Hậu điều kiện Khối "thường mua cùng" được hiển thị nếu có kết quả; nếu không có kết quả thì khối được ẩn.

Luồng chính

1. Khách hàng mở trang chi tiết sản phẩm A.
2. Giao diện gọi API gợi ý "thường mua cùng" với mã sản phẩm A.
3. Backend lấy các đơn hàng đã hoàn tất (COMPLETED) có chứa A. Với mỗi sản phẩm B khác A xuất hiện trong các đơn đó, backend đếm số đơn chứa đồng thời A và B (mục 3.6.3).
4. Backend sắp xếp các sản phẩm B theo số đơn giảm dần; nếu bằng nhau thì theo mã sản phẩm tăng dần.
5. Backend loại các sản phẩm không còn được phép hiển thị hoặc đang ẩn, rồi trả về tối đa 8 sản phẩm mặc định (tối đa 24 nếu yêu cầu).
6. Giao diện hiển thị khối "thường mua cùng" và chuyển sang hiển thị các khối gợi ý còn lại theo thứ tự ưu tiên (mục 3.6.5).
   Luồng thay thế / ngoại lệ
   • A1: Chưa có đơn hoàn tất nào chứa cả A và sản phẩm khác. Backend trả về danh sách rỗng, khối "thường mua cùng" được ẩn; trang chi tiết vẫn hiển thị các khối gợi ý khác nếu có dữ liệu.
   • A2: Sản phẩm A không tồn tại hoặc không được công khai. Hệ thống không gợi ý.
   • A3: Lỗi truy vấn. Khối gợi ý đó được ẩn; trang chi tiết sản phẩm vẫn hoạt động bình thường.
   Quy tắc nghiệp vụ
   • BR-UC10-01: Dữ liệu nguồn là các đơn hàng đã hoàn tất (COMPLETED). Đơn đã hủy hoặc chưa hoàn tất không được tính.
   • BR-UC10-02: Không gợi ý chính sản phẩm đang xem.
   • BR-UC10-03: Chỉ gợi ý sản phẩm đang được phép hiển thị và bán.
   • BR-UC10-04: Điểm gợi ý là số đơn hoàn tất chứa đồng thời hai sản phẩm. Hòa điểm thì xếp theo mã sản phẩm tăng dần để kết quả ổn định.
   3.4.2.5. Đặc tả UC-11: Đánh giá sản phẩm

Bảng 3.15. Đặc tả use case UC-11: Đánh giá sản phẩm
Thành phần Nội dung
Mã use case UC-11
Tên use case Đánh giá sản phẩm
Tác nhân chính Khách hàng đã đăng nhập
Tác nhân liên quan Seller (phản hồi đánh giá); Admin (ẩn hoặc hiện đánh giá)
Yêu cầu liên quan FR-15, FR-16
Mục tiêu Cho phép khách hàng đã mua sản phẩm gửi đánh giá, giúp khách khác tham khảo trước khi mua.
Kích hoạt Khách hàng mở phần đánh giá của sản phẩm và chọn gửi đánh giá.
Tiền điều kiện Xem đánh giá không yêu cầu đăng nhập. Gửi đánh giá yêu cầu đăng nhập và khách đủ điều kiện (BR-UC11-02).
Hậu điều kiện Đánh giá được lưu và hiển thị trên trang sản phẩm; điểm trung bình của sản phẩm được cập nhật.

Luồng chính

1. Khách hàng xem danh sách đánh giá và điểm trung bình của sản phẩm.
2. Khách hàng đã đăng nhập chọn số sao từ 1 đến 5, nhập nhận xét và gửi.
3. Hệ thống kiểm tra khách hàng đã mua sản phẩm trong đơn hoàn tất, còn trong thời hạn đánh giá và chưa đánh giá sản phẩm này.
4. Hệ thống lưu đánh giá và hiển thị lại danh sách đánh giá.
5. Seller có thể phản hồi đánh giá thuộc sản phẩm của shop mình. Admin có thể ẩn hoặc hiện lại đánh giá không phù hợp.
   Luồng thay thế / ngoại lệ
   • A1: Khách hàng chưa đăng nhập. Hệ thống yêu cầu đăng nhập trước khi gửi đánh giá.
   • A2: Khách hàng chưa mua sản phẩm trong đơn hoàn tất hoặc đã quá thời hạn đánh giá. Hệ thống từ chối.
   • A3: Khách hàng đã đánh giá sản phẩm này trước đó. Hệ thống từ chối.
   • A4: Số sao ngoài khoảng 1 đến 5 hoặc nội dung không hợp lệ. Hệ thống thông báo lỗi.
   Quy tắc nghiệp vụ
   • BR-UC11-01: Điểm đánh giá là số nguyên từ 1 đến 5.
   • BR-UC11-02: Chỉ khách hàng có sản phẩm trong đơn ở trạng thái COMPLETED mới được đánh giá, trong vòng 7 ngày kể từ thời điểm đơn được hoàn tất.
   • BR-UC11-03: Mỗi tài khoản chỉ có một đánh giá cho mỗi sản phẩm.
   • BR-UC11-04: Đánh giá bị ẩn không hiển thị công khai và không được tính vào điểm trung bình hiển thị.
   3.4.2.6. Đặc tả UC-13: Quản lý kho
   Bảng 3.16. Đặc tả use case UC-13: Quản lý kho
   Thành phần Nội dung
   Mã use case UC-13
   Tên use case Quản lý kho
   Tác nhân chính Admin; Seller (trong phạm vi được cấp)
   Tác nhân phụ Không có
   Yêu cầu liên quan FR-11, FR-16
   Mục tiêu Cho phép xem tồn kho và điều chỉnh tồn kho có kiểm soát, mọi thay đổi đều được ghi nhật ký.
   Kích hoạt Người dùng mở khu vực quản lý tồn kho hoặc thực hiện điều chỉnh tồn.
   Tiền điều kiện Người dùng đã đăng nhập với quyền phù hợp.
   Hậu điều kiện Tồn kho của biến thể được cập nhật và một bản ghi nhật ký được tạo.

Luồng chính

1. Người dùng xem danh sách tồn kho theo biến thể. Người dùng có thể lọc các biến thể sắp hết hàng, tức là có tồn từ 1 đến 5.
2. Người dùng chọn một biến thể và nhập số lượng điều chỉnh (tăng hoặc giảm) kèm ghi chú.
3. Hệ thống kiểm tra quyền, sự tồn tại của biến thể và tính hợp lệ của số lượng.
4. Hệ thống cập nhật tồn kho và ghi một bản ghi nhật ký gồm tồn trước, tồn sau, người thực hiện và thời điểm thực hiện.
5. Hệ thống hiển thị số tồn mới.
   Luồng thay thế / ngoại lệ
   • A1: Không đủ quyền, biến thể không tồn tại hoặc số lượng không hợp lệ. Hệ thống từ chối thao tác.
   • A2: Điều chỉnh làm tồn kho âm. Hệ thống từ chối thao tác.
   • A3: Lỗi khi lưu. Hệ thống không xác nhận điều chỉnh thành công.
   Quy tắc nghiệp vụ
   • BR-UC13-01: Mọi thay đổi tồn kho đều được ghi nhật ký với một trong bốn loại: điều chỉnh thủ công (ADJUST), bán trực tuyến (SALE), bán tại quầy (POS_SALE) và hoàn tồn do hết hạn thanh toán (PAYMENT_TIMEOUT).
   • BR-UC13-02: Tồn kho không được âm.
   • BR-UC13-03: Seller chỉ thao tác trên biến thể thuộc shop của mình.
   3.4.2.7. Đặc tả UC-14: Quản lý đơn hàng
   Bảng 3.17. Đặc tả use case UC-14: Quản lý đơn hàng
   Thành phần Nội dung
   Mã use case UC-14
   Tên use case Quản lý đơn hàng
   Tác nhân chính Admin; Seller (trong phạm vi shop)
   Tác nhân phụ Không có
   Yêu cầu liên quan FR-12, FR-13, FR-16
   Mục tiêu Cho phép Admin và Seller xem đơn hàng và cập nhật trạng thái theo quy trình của từng hình thức bán.
   Kích hoạt Người dùng mở danh sách đơn hàng trong khu vực quản trị hoặc khu vực Seller.
   Tiền điều kiện Người dùng đã đăng nhập với quyền phù hợp.
   Hậu điều kiện Trạng thái đơn được cập nhật theo một chuyển trạng thái hợp lệ.

Luồng chính

1. Người dùng mở danh sách đơn hàng và lọc theo trạng thái, hình thức nhận hàng hoặc từ khóa nếu cần.
2. Người dùng chọn một đơn để xem chi tiết.
3. Người dùng chọn trạng thái tiếp theo, gồm bàn giao vận chuyển (SHIPPING), sẵn sàng nhận tại cửa hàng (READY_FOR_PICKUP), hoàn tất (COMPLETED) hoặc hủy đơn (CANCELLED).
4. Hệ thống kiểm tra chuyển trạng thái có hợp lệ theo mô hình trạng thái ở mục 3.5 hay không rồi lưu.
5. Khi đơn được hoàn tất, hệ thống ghi nhận điểm tích lũy, cập nhật hạng thành viên và phát phiếu quà nếu khách đủ điều kiện. Khi đơn bị hủy, hệ thống hoàn lại điểm đã dùng cho đơn.
6. Hệ thống hiển thị trạng thái mới của đơn.
   Luồng phụ – lập đơn bán tại quầy
7. Nhân viên mở chức năng bán hàng tại quầy (POS) và chọn các biến thể cùng số lượng cho khách.
8. Nhân viên chọn phương thức thanh toán: tiền mặt tại quầy (STORE_CASH) hoặc QR chuyển khoản.
9. Hệ thống kiểm tra tồn kho của từng biến thể và tạo đơn với kênh bán POS.
10. Hệ thống trừ tồn kho và ghi nhật ký kho với loại thay đổi POS_SALE.
11. Đơn được tạo ở trạng thái hoàn tất (COMPLETED) ngay, không qua các bước trung gian (mục 3.5).
    Luồng thay thế / ngoại lệ
    • A1: Chuyển trạng thái không hợp lệ, ví dụ đơn đã hoàn tất hoặc đã hủy, hoặc yêu cầu hủy đơn đang giao. Hệ thống từ chối.
    • A2: Đơn không tồn tại hoặc nằm ngoài phạm vi shop của Seller. Hệ thống từ chối.
    Quy tắc nghiệp vụ
    • BR-UC14-01: Chỉ cho phép các chuyển trạng thái được quy định trong mô hình trạng thái đơn hàng ở mục 3.5.
    • BR-UC14-02: Đơn bán tại quầy (POS) được tạo ở trạng thái hoàn tất ngay, không đi qua các bước trung gian.
    • BR-UC14-03: Kênh bán (ONLINE hoặc POS) dùng để phân tách doanh thu khi lọc và báo cáo.
    • BR-UC14-04: Mọi thao tác quản lý đơn yêu cầu đúng quyền.
    3.5. Mô hình trạng thái đơn hàng
    Hệ thống hỗ trợ ba hình thức bán hàng: giao tận nơi, nhận tại cửa hàng và bán tại quầy. Mỗi hình thức có vòng đời đơn hàng khác nhau, nên cần mô hình hóa riêng bằng sơ đồ trạng thái. Mô hình này là cơ sở để kiểm tra chuyển trạng thái trong use case UC-14 (mục 3.4.2.7) và để phân biệt các đơn trong báo cáo doanh thu.
    3.5.1. Phân loại đơn hàng
    Mỗi đơn hàng được phân loại theo ba thuộc tính: hình thức nhận hàng (delivery_type), phương thức thanh toán (payment_method) và kênh bán (sales_channel). Bảng 3.18 tóm tắt cách kết hợp ba thuộc tính này cho từng hình thức bán.
    Bảng 3.18. Ba hình thức bán hàng và các thuộc tính của đơn
    Hình thức bán Hình thức nhận hàng (delivery_type) Kênh bán (sales_channel) Phương thức thanh toán được phép Cách tạo đơn
    Giao tận nơi SHIP ONLINE Chuyển khoản QR (QR_TRANSFER) Khách hàng đặt trên website
    Nhận tại cửa hàng STORE ONLINE Chuyển khoản QR (QR_TRANSFER) hoặc tiền mặt tại cửa hàng (STORE_CASH) Khách hàng đặt trên website và đến cửa hàng nhận hàng
    Bán tại quầy (POS) STORE POS Chuyển khoản QR (QR_TRANSFER) hoặc tiền mặt (STORE_CASH) Nhân viên lập đơn tại quầy
    3.5.2. Các trạng thái của đơn hàng
    Đơn hàng có sáu trạng thái, được mô tả trong Bảng 3.19.
    Bảng 3.19. Các trạng thái của đơn hàng
    Trạng thái Ý nghĩa Áp dụng cho
    PENDING Chờ thanh toán. Đơn thanh toán QR đã được tạo nhưng chưa nhận được tiền. Giao tận nơi và nhận tại cửa hàng (thanh toán QR)
    PROCESSING Đang xử lý. Đơn đã được thanh toán (QR xác nhận qua SePay, hoặc tiền mặt ghi nhận khi tạo đơn); cửa hàng đang chuẩn bị hàng. Giao tận nơi và nhận tại cửa hàng
    SHIPPING Đang giao. Hàng đã được bàn giao cho đơn vị vận chuyển. Giao tận nơi
    READY_FOR_PICKUP Sẵn sàng nhận. Hàng đã chuẩn bị xong, chờ khách đến cửa hàng nhận. Nhận tại cửa hàng
    COMPLETED Hoàn tất. Khách đã nhận hàng. Đơn được tính vào doanh thu và là cơ sở cho điểm tích lũy, đánh giá và gợi ý "thường mua cùng". Giao tận nơi, nhận tại cửa hàng, bán tại quầy
    CANCELLED Đã hủy. Đơn bị người bán hủy hoặc hết hạn thanh toán QR. Giao tận nơi và nhận tại cửa hàng

Trạng thái ban đầu của đơn phụ thuộc vào phương thức thanh toán và hình thức bán:
• Đơn thanh toán QR bắt đầu ở trạng thái PENDING và chuyển sang PROCESSING khi SePay xác nhận đã nhận đủ tiền.
• Đơn nhận tại cửa hàng thanh toán bằng tiền mặt bắt đầu ở trạng thái PROCESSING, vì tiền được ghi nhận ngay khi khách đặt hàng.
• Đơn bán tại quầy được tạo ở trạng thái COMPLETED, vì khách thanh toán và nhận hàng ngay tại quầy.
3.5.3. Sơ đồ trạng thái của đơn giao tận nơi (SHIP)
Đơn giao tận nơi chỉ được thanh toán bằng QR chuyển khoản, nên luôn bắt đầu ở trạng thái PENDING. Khi SePay xác nhận đã nhận tiền, đơn chuyển sang PROCESSING. Cửa hàng bàn giao đơn cho đơn vị vận chuyển để chuyển sang SHIPPING, và đơn được hoàn tất khi giao thành công.
Nếu quá 300 giây kể từ khi tạo đơn mà chưa nhận được tiền, hệ thống tự động hủy đơn và hoàn lại tồn kho. Người bán có thể hủy đơn khi đơn còn ở PENDING hoặc PROCESSING. Đơn đang giao không thể hủy.

Hình 3.4. Sơ đồ trạng thái đơn giao tận nơi (SHIP)
3.5.4. Sơ đồ trạng thái của đơn nhận tại cửa hàng (STORE)
Đơn nhận tại cửa hàng có hai cách bắt đầu. Nếu khách thanh toán QR, đơn bắt đầu ở PENDING và chuyển sang PROCESSING sau khi SePay xác nhận. Nếu khách chọn tiền mặt tại cửa hàng, đơn bắt đầu ngay ở PROCESSING. Khi hàng đã chuẩn bị xong, đơn chuyển sang READY_FOR_PICKUP. Đơn được hoàn tất khi khách đến nhận hàng.
Quy tắc hủy giống đơn giao tận nơi: đơn QR chưa thanh toán quá 300 giây sẽ bị hủy tự động và hoàn tồn kho; người bán chỉ hủy được đơn khi còn ở PENDING hoặc PROCESSING.

Hình 3.5. Sơ đồ trạng thái đơn nhận tại cửa hàng (STORE)
3.5.5. Sơ đồ trạng thái của đơn bán tại quầy (POS)
Khách mua trực tiếp tại cửa hàng và thanh toán ngay, nên đơn bán tại quầy không có các bước chờ thanh toán, chuẩn bị hay giao hàng. Đơn được tạo ở trạng thái COMPLETED. Tồn kho được trừ cùng lúc khi tạo đơn và nhật ký kho ghi loại thay đổi POS_SALE.
Vì đơn POS hoàn tất ngay khi tạo, không có chuyển trạng thái nào tiếp theo và không thể hủy qua luồng quản lý đơn thông thường.

Hình 3.6. Sơ đồ trạng thái đơn bán tại quầy (POS)
3.5.6. Quy tắc chuyển trạng thái
Bảng 3.20 liệt kê các chuyển trạng thái hợp lệ của đơn hàng. Mọi chuyển trạng thái khác đều bị từ chối.
Bảng 3.20. Các chuyển trạng thái hợp lệ của đơn hàng
Từ trạng thái Sang trạng thái Hình thức áp dụng Ai thực hiện hoặc điều kiện
PENDING PROCESSING Giao tận nơi; nhận tại cửa hàng (QR) Hệ thống, khi SePay xác nhận đã nhận đủ tiền
PENDING CANCELLED Giao tận nơi; nhận tại cửa hàng (QR) Hệ thống, khi quá 300 giây chưa thanh toán (hoàn tồn kho); hoặc người bán hủy đơn
PROCESSING SHIPPING Giao tận nơi Người bán bàn giao cho đơn vị vận chuyển
PROCESSING READY_FOR_PICKUP Nhận tại cửa hàng Người bán xác nhận hàng đã sẵn sàng
PROCESSING CANCELLED Giao tận nơi; nhận tại cửa hàng Người bán hủy đơn
SHIPPING COMPLETED Giao tận nơi Người bán xác nhận giao thành công
READY_FOR_PICKUP COMPLETED Nhận tại cửa hàng Người bán xác nhận khách đã nhận hàng

Hai trạng thái COMPLETED và CANCELLED là trạng thái kết thúc, không thể chuyển sang trạng thái khác. Đơn đang giao hoặc sẵn sàng nhận không thể hủy.
Quy tắc chuyển trạng thái được đặt trong lớp nghiệp vụ của phân hệ đơn hàng, nên được áp dụng thống nhất cho mọi thao tác cập nhật trạng thái, không phụ thuộc vào giao diện gọi tới.

3.6. Thiết kế hệ thống gợi ý sản phẩm
Gợi ý sản phẩm là chức năng cốt lõi của đề tài. Mục này trình bày dữ liệu đầu vào, công thức tính điểm, quy trình xử lý, cơ chế dự phòng và một ví dụ minh họa cho từng thành phần gợi ý. Cơ sở lý thuyết của các phương pháp được trình bày ở mục 2.2.
3.6.1. Tổng quan các thành phần gợi ý
Hệ thống tổ chức gợi ý theo <mark>hai loại chính</mark>: theo lịch sử xem (đã xem gần đây) và theo hành vi mua (thường mua cùng). Loại theo hành vi mua được bổ sung bằng <mark>hai lớp dự phòng</mark> là phụ kiện tương thích và sản phẩm tương tự. Mỗi thành phần trả lời một câu hỏi khác nhau của khách hàng và dùng một nguồn dữ liệu riêng, như Bảng 3.21 mô tả.
Bảng 3.21. <mark>Các thành phần gợi ý của hệ thống (hai loại và cơ chế dự phòng)</mark>
Thành phần Vai trò Câu hỏi được trả lời Nguồn dữ liệu Nơi xử lý Cách xếp hạng
Đã xem gần đây Loại gợi ý (lịch sử xem) Khách vừa xem những sản phẩm nào? Lịch sử xem trên trình duyệt Giao diện (frontend) Theo thời gian xem, mới nhất trước
Thường mua cùng Loại gợi ý (hành vi mua) Khách khác thường mua thêm gì cùng sản phẩm này? Đơn hàng đã hoàn tất Máy chủ (backend) và cơ sở dữ liệu Theo số đơn chứa đồng thời hai sản phẩm
Phụ kiện tương thích Dự phòng của loại hành vi mua Phụ kiện nào dùng được cho thiết bị này? Thông số "Mã model" và "Tương thích" Máy chủ (backend) Khớp hoặc không khớp, không chấm điểm
Sản phẩm tương tự Dự phòng của loại hành vi mua Còn sản phẩm nào cùng loại? Danh mục sản phẩm Máy chủ (backend) Cùng danh mục

Trên trang chi tiết sản phẩm, loại gợi ý theo hành vi mua và hai lớp dự phòng được hiển thị thành ba khối riêng, theo thứ tự ưu tiên: thường mua cùng, phụ kiện tương thích, sản phẩm tương tự. Thành phần "đã xem gần đây" được hiển thị riêng vì nó phụ thuộc vào người xem, không phụ thuộc vào sản phẩm đang xem.
3.6.2. Dữ liệu đầu vào
Bảng 3.22 liệt kê dữ liệu đầu vào và điều kiện lấy dữ liệu của từng thành phần.

Bảng 3.22. Dữ liệu đầu vào của các thành phần gợi ý
Thành phần Dữ liệu đầu vào Điều kiện lấy dữ liệu
Đã xem gần đây Danh sách mã sản phẩm đã xem, lưu trên trình duyệt theo khóa riêng của từng người xem Tối đa 12 sản phẩm gần nhất
Thường mua cùng Bảng đơn hàng và bảng dòng đơn (mỗi dòng gắn với một mã đơn và một mã sản phẩm); mã sản phẩm đang xem Chỉ tính các đơn có trạng thái hoàn tất (COMPLETED)
Phụ kiện tương thích Thông số "Mã model" của sản phẩm đang xem; thông số "Tương thích" của các phụ kiện; slug và tên sản phẩm Sản phẩm đang xem thuộc nhóm thiết bị (điện thoại, máy tính bảng, laptop hoặc đồng hồ thông minh); chỉ xét phụ kiện đang được bán
Sản phẩm tương tự Danh mục của sản phẩm đang xem Sản phẩm cùng danh mục và đang được bán

Dữ liệu "thường mua cùng" chỉ lấy từ đơn hàng đã hoàn tất vì đây là các giao dịch thành công, phản ánh nhu cầu mua thật. Đây là phản hồi ngầm từ hành vi mua. Khác với đánh giá sao là phản hồi tường minh do khách chủ động cung cấp.
3.6.3. Gợi ý thường mua cùng
Ý tưởng
Nếu nhiều khách hàng đã mua sản phẩm A cùng với sản phẩm B trong cùng một đơn hàng, thì khi một khách khác xem A, B là sản phẩm đáng gợi ý.
Công thức tính điểm
Với sản phẩm đang xem A và một sản phẩm ứng viên B, điểm của B được tính theo công thức sau:
Điểm(A, B) = số đơn hàng đã hoàn tất chứa đồng thời cả A và B
Trong truy vấn cơ sở dữ liệu, điểm này được tính bằng số mã đơn phân biệt (COUNT DISTINCT) của các đơn chứa cả hai sản phẩm. Dùng số mã đơn phân biệt để một đơn mua nhiều lần cùng một sản phẩm chỉ được tính một lần.
Cách xếp hạng
Các sản phẩm B được sắp xếp theo điểm giảm dần. Nếu hai sản phẩm có cùng điểm thì xếp theo mã sản phẩm tăng dần, để kết quả không thay đổi giữa các lần gọi.
Lý do chọn cách đếm số đơn
Với một sản phẩm A cố định, tổng số đơn chứa A là một hằng số. Vì vậy, mọi cách chuẩn hóa điểm theo A (ví dụ tỷ lệ số đơn chứa cả A và B trên số đơn chứa A) đều cho cùng thứ tự xếp hạng với việc đếm trực tiếp số đơn chứa cả hai sản phẩm. Hệ thống dùng cách đếm trực tiếp vì đơn giản và giải thích được. Chỉ số lift, dùng để loại ảnh hưởng của độ phổ biến của từng sản phẩm, chưa được sử dụng và được nêu ở mục hạn chế.
Quy trình xử lý

1. Nhận mã sản phẩm A và số lượng gợi ý tối đa (mặc định 8, tối đa 24).
2. Lấy các đơn hàng đã hoàn tất có chứa A.
3. Với mỗi sản phẩm B khác A xuất hiện trong các đơn đó, đếm số đơn chứa cả A và B.
4. Sắp xếp theo điểm giảm dần; hòa điểm thì theo mã sản phẩm tăng dần.
5. Lấy dư số ứng viên (tối đa 3 lần số lượng yêu cầu và không quá 72) để bù cho các sản phẩm sẽ bị loại ở bước sau.
6. Loại các sản phẩm không còn được phép bán hoặc đang bị ẩn.
7. Giữ lại tối đa số lượng yêu cầu sản phẩm đầu tiên và trả kết quả.
   3.6.4. Gợi ý phụ kiện tương thích
   Ý tưởng
   Phụ kiện như ốp lưng, cáp sạc, kính cường lực chỉ có ý nghĩa khi dùng được cho đúng thiết bị khách đang xem. Cách này không cần dữ liệu mua hàng, nên gợi ý được ngay cả với sản phẩm mới chưa có đơn nào.
   Khóa nhận dạng
   Mỗi sản phẩm được quy về một tập khóa nhận dạng ở dạng chữ thường, bỏ dấu tiếng Việt, các ký tự khác được thay bằng dấu gạch ngang:
   • Khóa của thiết bị đang xem A được tạo từ thông số "Mã model", slug và tên sản phẩm. Với tên có dung lượng ở cuối (ví dụ "256GB"), hệ thống tạo thêm khóa đã bỏ phần dung lượng.
   • Khóa của phụ kiện P được tạo từ các giá trị trong thông số "Tương thích". Các giá trị này có thể cách nhau bằng dấu phẩy, chấm phẩy, dấu gạch chéo hoặc dấu gạch đứng.
   Quy tắc khớp
   Phụ kiện P được xem là tương thích với A khi có một khóa của A và một khóa của P thỏa mãn một trong hai điều kiện:
   • (1) Hai khóa giống hệt nhau
   • (2) Khóa ngắn hơn có độ dài ít nhất 8 ký tự và nằm trọn trong khóa dài hơn.
   Điều kiện (2) cho phép khớp khi tên hai bên khác nhau ở phần hậu tố. Ví dụ, phụ kiện ghi "iPhone 16 Pro" khớp với thiết bị có tên "iPhone 16 Pro 256GB". Ngưỡng 8 ký tự ngăn việc khớp theo các từ quá ngắn, ví dụ "iphone" hay "ipad".
   Không dùng điểm số
   Quan hệ "dùng được cho thiết bị này" chỉ có hai giá trị là khớp hoặc không khớp. Vì vậy thành phần này không xếp hạng theo điểm. Các phụ kiện khớp được hiển thị theo thứ tự trả về của danh mục.
   Quy trình xử lý.
8. Nhận sản phẩm A. Nếu A không thuộc nhóm thiết bị thì trả danh sách rỗng.
9. Tạo tập khóa của A.
10. Duyệt các sản phẩm phụ kiện đang được bán và tạo tập khóa từ thông số "Tương thích" của từng sản phẩm.
11. Giữ các phụ kiện khớp với A theo quy tắc trên.
12. Cắt theo số lượng yêu cầu và trả kết quả.
    3.6.5. Gợi ý sản phẩm tương tự và cơ chế dự phòng
    Sản phẩm tương tự : Hệ thống lấy các sản phẩm cùng danh mục với sản phẩm đang xem, loại chính sản phẩm đó và các sản phẩm không còn bán. Đây là lớp gợi ý đơn giản nhất, nhưng luôn có kết quả khi danh mục còn sản phẩm khác.
    Cơ chế dự phòng : Mỗi thành phần chỉ hoạt động khi có đủ dữ liệu riêng của nó.
    • Thường mua cùng cần có đơn hàng đã hoàn tất. Khi cửa hàng mới vận hành hoặc sản phẩm mới ra mắt, chưa có dữ liệu này (vấn đề khởi đầu lạnh).
    • Phụ kiện tương thích cần thông số "Mã model" và "Tương thích" được khai báo đúng.
    • Sản phẩm tương tự chỉ cần cùng danh mục.
    Vì vậy, hệ thống xếp ba thành phần thành ba khối độc lập theo thứ tự ưu tiên và áp dụng các quy tắc sau:
13. Hiển thị theo thứ tự: thường mua cùng, phụ kiện tương thích, sản phẩm tương tự.
14. Khối nào không có kết quả thì bị ẩn; các khối còn lại vẫn hiển thị. Nhờ vậy, khi thiếu dữ liệu mua hàng, khách vẫn thấy phụ kiện tương thích và sản phẩm tương tự.
15. Sản phẩm đã xuất hiện ở khối trước không được lặp lại ở khối sau. Việc loại trùng dựa trên mã sản phẩm. Mỗi khối hiển thị tối đa 8 sản phẩm.
16. Lỗi hoặc thiếu dữ liệu của một khối không làm lỗi trang chi tiết sản phẩm. Nếu cả ba khối đều rỗng thì khu vực gợi ý không được hiển thị.

Hình 3.7. Quy trình hiển thị gợi ý trên trang chi tiết sản phẩm
3.6.6. Ví dụ minh họa kết quả gợi ý
Ví dụ dưới đây minh họa cách hệ thống tính và hiển thị gợi ý cho sản phẩm A là "iPhone 16 Pro 256GB". Danh mục sản phẩm, thông số "Mã model" và "Tương thích" lấy từ dữ liệu mẫu của hệ thống.
Bước 1: Thường mua cùng
Giả sử trong các đơn hàng đã hoàn tất có chứa iPhone 16 Pro 256GB, số đơn chứa đồng thời sản phẩm này với từng sản phẩm khác như Bảng 3.23.
Bảng 3.23. Ví dụ thống kê số đơn chứa đồng thời A và từng sản phẩm khác
Sản phẩm B Số đơn chứa cả A và B (điểm) Xếp hạng
Củ sạc nhanh 45W USB-C 9 1
Dây sạc USB-C 1m 7 2
AirPods Pro 2 USB-C 4 3
Sony WH-1000XM5 2 4
iPad Air M2 11 inch 128GB WiFi 1 5
Khối "thường mua cùng" gồm năm sản phẩm theo thứ tự trên. Trong ví dụ này không có sản phẩm nào có cùng điểm, nên không cần đến quy tắc xếp theo mã sản phẩm.
Bước 2: Phụ kiện tương thích.
Khóa của A gồm iphone-16-pro-256gb (từ slug và tên), iphone-16-pro (từ thông số "Mã model" và từ tên đã bỏ dung lượng). Hệ thống so các khóa này với thông số "Tương thích" của các phụ kiện đang bán, như Bảng 3.24 cho thấy.
Bảng 3.24. Kết quả so khớp phụ kiện tương thích
Phụ kiện Thông số "Tương thích" Khóa của phụ kiện Kết quả Hiển thị ở khối 2
Ốp lưng silicon iPhone 16 Pro iPhone 16 Pro, iphone-16-pro iphone-16-pro Khớp (giống hệt khóa iphone-16-pro của A) Có
Ốp lưng silicon Galaxy S25 Ultra Galaxy S25 Ultra, samsung-galaxy-s25-ultra galaxy-s25-ultra, samsung-galaxy-s25-ultra Không khớp Không
AirPods Pro 2 USB-C iPhone, iPad, Mac iphone, ipad, mac Không khớp (các khóa dưới 8 ký tự) Không
Củ sạc nhanh 45W USB-C Điện thoại, tablet dien-thoai, tablet Không khớp Không
Ốp lưng iPhone 16 Pro không nằm trong danh sách thường mua cùng ở khối 1, nên được giữ lại và hiển thị ở khối 2.
Bước 3: Sản phẩm tương tự
Hệ thống lấy các sản phẩm khác cùng danh mục "điện thoại" đang bán, bao gồm Samsung Galaxy S25 Ultra 256GB, Xiaomi 15 256GB, iPhone 16 128GB, OPPO Reno13 5G 256GB, Samsung Galaxy A56 5G 128GB và vivo V40 5G 256GB. Khối này hiển thị tối đa 8 sản phẩm nên cả sáu sản phẩm đều được hiển thị.
Bảng 3.25. Kết quả hiển thị cuối cùng trên trang chi tiết
Khối Sản phẩm hiển thị
Thường mua cùng Củ sạc nhanh 45W USB-C; Dây sạc USB-C 1m; AirPods Pro 2 USB-C; Sony WH-1000XM5; iPad Air M2 11 inch 128GB WiFi
Phụ kiện tương thích Ốp lưng silicon iPhone 16 Pro
Sản phẩm tương tự Samsung Galaxy S25 Ultra 256GB; Xiaomi 15 256GB; iPhone 16 128GB; OPPO Reno13 5G 256GB; Samsung Galaxy A56 5G 128GB; vivo V40 5G 256GB
Trường hợp thiếu dữ liệu
Nếu A là sản phẩm mới chưa có đơn hoàn tất nào chứa A, khối "thường mua cùng" bị ẩn. Trang vẫn hiển thị khối phụ kiện tương thích và khối sản phẩm tương tự, không bị trống và không báo lỗi.
3.6.7. Gợi ý đã xem gần đây
Thành phần này chạy hoàn toàn trên trình duyệt, theo các bước sau:

1. Khi khách mở trang chi tiết một sản phẩm, mã sản phẩm được đưa lên đầu danh sách lịch sử.
2. Nếu sản phẩm đã có trong danh sách thì được chuyển lên đầu, không xuất hiện hai lần.
3. Danh sách chỉ giữ 12 sản phẩm mới nhất.
4. Khi hiển thị, sản phẩm đang xem được loại khỏi danh sách.
5. Khách có thể xóa từng mục hoặc xóa toàn bộ lịch sử.
   Danh sách được lưu riêng cho từng người xem, nên khách vãng lai và từng tài khoản có lịch sử riêng. Thành phần này không dùng bảng nào trên cơ sở dữ liệu.
   3.6.8. Hạn chế
   Dữ liệu đơn hàng còn ít
   Công thức thường mua cùng chỉ đếm số đơn, nên khi dữ liệu còn ít, một cặp sản phẩm chỉ xuất hiện trong một đơn cũng có điểm và có thể chỉ là ngẫu nhiên. Hệ thống chưa đặt ngưỡng số đơn tối thiểu và chưa dùng chỉ số lift để loại ảnh hưởng của sản phẩm phổ biến.
   Phụ thuộc vào thông số khai báo
   Gợi ý phụ kiện phụ thuộc vào việc nhập đúng thông số "Mã model" và "Tương thích". Quy tắc khớp theo độ dài có giới hạn, nhưng vẫn có trường hợp khớp sai. Ví dụ, thiết bị iPhone 16 128GB có khóa `iphone-16` (dài 9 ký tự), khóa này nằm trọn trong khóa `iphone-16-pro` của ốp lưng iPhone 16 Pro, nên ốp lưng này bị hiển thị là tương thích. Cách khắc phục là khai báo đầy đủ thông số "Mã model" hoặc mở rộng quy tắc so khớp theo ranh giới từ; đây là hướng phát triển.
   Chưa cá nhân hóa theo tài khoản
   Gợi ý thường mua cùng giống nhau với mọi khách hàng. Lịch sử xem chỉ được lưu trên từng trình duyệt và không đồng bộ giữa các thiết bị.
   Chưa dùng đánh giá sao
   Điểm đánh giá của khách chưa được đưa vào việc xếp hạng gợi ý.
   Các hạn chế trên là cơ sở để đề xuất hướng phát triển tiếp theo cho hệ thống gợi ý, gồm bổ sung dữ liệu đơn hàng đủ lớn, chuẩn hóa thông số phụ kiện và cá nhân hóa theo tài khoản.
   3.7. Thiết kế xử lý nghiệp vụ
   Trên cơ sở các use case đã đặc tả ở mục 3.4, mục này trình bày các sơ đồ tuần tự mô tả trình tự trao đổi giữa khách hàng, giao diện web, máy chủ (backend), cơ sở dữ liệu và dịch vụ SePay. Các sơ đồ tập trung vào luồng xử lý, kiểm tra dữ liệu, cập nhật trạng thái và kết quả trả về cho người dùng. Năm use case được mô hình hóa gồm UC-06 Đặt hàng, UC-07 Thanh toán đơn hàng, UC-09 Gợi ý đã xem gần đây, UC-10 Gợi ý thường mua cùng và UC-14 Quản lý đơn hàng.
   3.7.1. Sơ đồ tuần tự UC-06: Đặt hàng
   Sau khi khách hàng xác nhận đặt hàng, giao diện gửi toàn bộ thông tin đơn đến máy chủ. Máy chủ thực hiện các bước kiểm tra theo thứ tự sau: kiểm tra số điện thoại không còn đơn thanh toán QR đang chờ; kiểm tra đơn giá của từng dòng so với giá hiện hành, kể cả giá flash sale; kiểm tra và trừ tồn kho của từng biến thể; tính voucher và điểm tích lũy được dùng. Nếu tất cả hợp lệ, máy chủ tạo đơn và các dòng đơn, rồi trả mã đơn về cho giao diện. Trình tự được thể hiện trong Hình 3.8.

Hình 3.8.Sơ đồ tuần tự UC-06: Đặt hàng
Việc tạo đơn và trừ tồn kho được thực hiện trong cùng một giao dịch xử lý. Nếu một bước thất bại, toàn bộ thay đổi được hoàn lại và đơn không được tạo. Với đơn thanh toán QR, đơn được tạo ở trạng thái PENDING và tồn kho đã được trừ. Với đơn thanh toán tiền mặt tại cửa hàng, đơn được tạo ở trạng thái PROCESSING.
3.7.2. Sơ đồ tuần tự UC-07: Thanh toán đơn hàng
Với thanh toán QR, giao diện hiển thị mã VietQR có sẵn số tiền và nội dung chuyển khoản là mã đơn. Trong lúc khách chuyển khoản, giao diện định kỳ gọi API lấy trạng thái thanh toán của đơn. Mỗi lần gọi, máy chủ tra cứu giao dịch đến từ SePay theo ngày tạo đơn và so khớp số tiền, nội dung. Nếu tìm thấy giao dịch khớp, máy chủ ghi nhận đã thanh toán và chuyển đơn sang PROCESSING.
Ngoài cơ chế tra cứu, SePay còn gửi thông báo (webhook) đến máy chủ khi có giao dịch mới. Máy chủ chỉ xử lý thông báo có khóa bí mật đúng, sau đó đối soát mã đơn và số tiền như trên. Trình tự được thể hiện trong Hình 3.9.

Hình 3.9. Sơ đồ tuần tự UC-07: Thanh toán đơn hàng
Hai nhánh trên bổ sung cho nhau: tra cứu chủ động giúp đơn được cập nhật khi giao diện đang mở, còn webhook giúp đơn được cập nhật ngay cả khi khách đã đóng trang. Cả hai đều dùng chung một quy trình đối soát và đều được bỏ qua nếu đơn đã được ghi nhận thanh toán, nên một giao dịch không bao giờ được ghi nhận hai lần.
Khi đơn QR quá 300 giây kể từ lúc tạo mà chưa khớp giao dịch nào, máy chủ hủy đơn, hoàn lại tồn kho và ghi nhật ký kho với loại thay đổi PAYMENT_TIMEOUT. Điểm tích lũy đã tạm trừ cho đơn, nếu có, cũng được hoàn lại.
3.7.3. Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây
Thành phần này không gọi máy chủ. Khi khách mở trang chi tiết sản phẩm, giao diện đọc danh sách lịch sử từ trình duyệt, đưa sản phẩm đang xem lên đầu, loại trùng và cắt còn tối đa 12 mục. Mỗi mục lưu sẵn tên, giá và ảnh của sản phẩm nên khi hiển thị không cần truy vấn thêm. Trình tự được thể hiện trong Hình 3.10.

Hình 3.10. Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây
Vì không có tương tác với máy chủ, thành phần này hoạt động được cả khi khách chưa đăng nhập. Đây là điểm khác biệt chính với UC-10, vốn cần dữ liệu đơn hàng từ cơ sở dữ liệu.
3.7.4. Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng
Khi khách mở trang chi tiết sản phẩm A, trang gửi yêu cầu lấy danh sách sản phẩm cùng danh mục. Sau đó giao diện gọi hai API gợi ý riêng: thường mua cùng và phụ kiện tương thích. Máy chủ thống kê số đơn hoàn tất chứa đồng thời A và từng sản phẩm khác, lọc sản phẩm đang bán rồi trả về theo điểm. Giao diện loại các sản phẩm trùng giữa các khối rồi hiển thị theo thứ tự ưu tiên. Trình tự được thể hiện trong Hình 3.11.

Hình 3.11. Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng
Mỗi khối được xử lý độc lập. Nếu một khối trả về rỗng hoặc lỗi, khối đó bị ẩn và các khối còn lại vẫn hiển thị. Danh sách rỗng ở khối "thường mua cùng" không phải là lỗi nghiệp vụ; nó cho biết chưa có đủ đơn hoàn tất để thống kê cho sản phẩm đang xem.
3.7.5. Sơ đồ tuần tự UC-14: Quản lý đơn hàng
Admin hoặc Seller mở danh sách đơn và chọn trạng thái mới cho một đơn. Giao diện gửi yêu cầu cập nhật trạng thái đến máy chủ kèm thông tin xác thực. Máy chủ kiểm tra quyền, kiểm tra đơn có thuộc phạm vi shop của Seller hay không, sau đó kiểm tra chuyển trạng thái có hợp lệ theo mô hình ở mục 3.5 không. Nếu hợp lệ, máy chủ lưu trạng thái mới. Khi đơn chuyển sang hoàn tất, máy chủ cộng điểm tích lũy, cập nhật hạng thành viên và phát phiếu quà nếu đủ điều kiện. Khi đơn bị hủy, máy chủ hoàn lại điểm đã dùng cho đơn. Trình tự được thể hiện trong Hình 3.12.

Hình 3.12. Sơ đồ tuần tự UC-14: Quản lý đơn hàng
Nếu chuyển trạng thái không hợp lệ hoặc đơn nằm ngoài phạm vi của Seller, máy chủ từ chối và giữ nguyên trạng thái hiện tại.
3.8. Thiết kế cơ sở dữ liệu
Hệ thống sử dụng cơ sở dữ liệu quan hệ PostgreSQL gồm 22 bảng. Cấu trúc bảng được mô tả bằng các script SQL migration theo thứ tự thời gian, bắt đầu từ một bản lược đồ nền (baseline) và được bổ sung dần khi có chức năng mới. Phía máy chủ dùng Spring Data JPA để ánh xạ bảng với thực thể lưu trữ. Theo kiến trúc hexagonal đã trình bày ở mục 3.1, thực thể JPA chỉ tồn tại trong lớp adapter lưu trữ, còn lớp nghiệp vụ làm việc với mô hình miền riêng.
Các bảng được nhóm theo nghiệp vụ gồm: tài khoản và hồ sơ theo vai trò, catalog sản phẩm, tồn kho, đơn hàng và thanh toán, khuyến mãi và chương trình liên quan. Về gợi ý sản phẩm, thành phần "đã xem gần đây" không cần bảng riêng vì lưu ở trình duyệt; ba thành phần còn lại tận dụng các bảng shop_order, shop_order_item, product, product_spec và category. Nguồn dữ liệu của từng thành phần được nêu ở Bảng 3.22.
3.8.1. Nguyên tắc thiết kế cơ sở dữ liệu
Thiết kế cơ sở dữ liệu tuân theo các nguyên tắc sau:

1. Mỗi bảng có khóa chính `id` kiểu số tự tăng (BIGSERIAL).
2. Quan hệ giữa các thực thể chính được thể hiện bằng khóa ngoại, ví dụ hồ sơ khách hàng với tài khoản, biến thể với sản phẩm, dòng đơn với đơn hàng, nhật ký kho với biến thể.
3. Một số cột tham chiếu chỉ lưu giá trị, không khai báo khóa ngoại trong cơ sở dữ liệu,(gồmshop_order_item.product_id),(product_review.product_id),(product_review.account_id),(flash_sale_item.product_id) và (shop_order.voucher_code). Lý do là các bản ghi này giữ bản sao dữ liệu tại thời điểm phát sinh (ví dụ tên, ảnh, giá trong dòng đơn), nên không bị ảnh hưởng khi sản phẩm hoặc mã giảm giá thay đổi sau này.
4. Tồn kho gắn với biến thể bán được (product_variant), không gắn ở mức sản phẩm chung.
5. Các giá trị thuộc danh mục cố định (vai trò, trạng thái đơn, hình thức nhận hàng, phương thức thanh toán, kênh bán, trạng thái sản phẩm) được lưu dưới dạng chuỗi, có ràng buộc CHECK cho trạng thái đơn và giới hạn 1–5 cho số sao đánh giá.
6. Các ràng buộc UNIQUE ngăn trùng lặp dữ liệu quan trọng, ví dụ email tài khoản, slug sản phẩm, mã đơn, cặp biến thể theo sản phẩm – dung lượng – màu, và mỗi tài khoản chỉ một đánh giá cho một sản phẩm.
7. Các bảng nghiệp vụ có mốc thời gian như created_at; đơn hàng có thêm paid_at (thời điểm xác nhận thanh toán) và completed_at (thời điểm hoàn tất), phục vụ đối soát, báo cáo và tính thời hạn đánh giá.
8. Chỉ mục được tạo cho các truy vấn thường dùng, cụ thể: nhật ký kho theo biến thể và thời gian; đánh giá theo sản phẩm và thời gian; đơn hoàn tất theo số điện thoại và thời gian (phục vụ lịch sử mua); đơn theo nhân viên được gán; phiếu quà theo số điện thoại.
   Thiết kế này bảo đảm dữ liệu bán hàng nhất quán, đồng thời hỗ trợ mở rộng catalog, kênh bán và các thuật toán gợi ý dựa trên lịch sử đơn hàng.
   3.8.2. Thiết kế dữ liệu tài khoản và hồ sơ theo vai trò
   Nhóm dữ liệu này quản lý danh tính đăng nhập và hồ sơ gắn với từng vai trò. Mọi tài khoản đều nằm trong bảng account, mật khẩu chỉ lưu dưới dạng băm BCrypt. Vai trò quản trị viên (ADMIN) chỉ có bản ghi trong `account`, không có bảng hồ sơ riêng; khách hàng và chủ shop có bảng hồ sơ riêng để mở rộng thuộc tính theo vai trò mà không làm phình bảng `account`.
   Bảng 3.26. Thiết kế dữ liệu tài khoản, hồ sơ theo vai trò và cửa hàng
   Thực thể Thuộc tính quan trọng Quan hệ và ý nghĩa
   account id, email, password_hash, full_name, role, enabled, created_at Tài khoản đăng nhập. role nhận một trong ba giá trị CUSTOMER, SELLER, ADMIN; email là duy nhất.
   customer id, account_id, phone, loyalty_points, membership_tier_code, lifetime_spent, tier_manual_locked Hồ sơ khách hàng, quan hệ 1–1 với account (account_id duy nhất). phone là duy nhất. Lưu điểm tích lũy và hạng thành viên.
   seller id, account_id, shop_name Hồ sơ shop, quan hệ 1–1 với tài khoản chủ shop.
   seller_staff id, seller_id, account_id, staff_role, store_id, employee_code Nhân viên thuộc một shop. Mỗi tài khoản chỉ thuộc một shop (account_id duy nhất) và cặp (seller_id, account_id) là duy nhất. staff_role gồm OWNER, STAFF, MANAGER, CASHIER, WAREHOUSE. store_id trỏ đến cửa hàng làm việc (có thể trống). employee_code là duy nhất khi có giá trị.
   store id, name, phone, address, city, district, active, created_at Cửa hàng vật lý, dùng cho hình thức nhận hàng tại cửa hàng và bán tại quầy. Nhân viên được gán vào cửa hàng qua seller_staff.store_id.
   register_otp id, email, phone, full_name, password_hash, code_hash, expires_at, sent_at, attempt_count Lưu tạm thông tin đăng ký và mã OTP đã băm trong thời gian chờ xác minh. email là duy nhất; attempt_count ghi số lần nhập sai.
   password_reset_otp id, email, full_name, code_hash, expires_at, sent_at, attempt_count Lưu mã OTP đã băm khi người dùng yêu cầu đặt lại mật khẩu. email là duy nhất.
   Vai trò (role) quyết định phạm vi API được phép gọi: nhóm /api/admin chỉ dành cho ADMIN, nhóm /api/seller chỉ dành cho SELLER, nhóm /api/customer chỉ dành cho CUSTOMER.
   3.8.3. Thiết kế dữ liệu catalog sản phẩm
   Nhóm dữ liệu này lưu danh mục, sản phẩm, thông số kỹ thuật, biến thể bán hàng và đánh giá. Đây là nguồn dữ liệu chính của UC-04 (duyệt sản phẩm), UC-11 (đánh giá sản phẩm), UC-12 (quản lý danh mục sản phẩm) và của gợi ý phụ kiện tương thích, sản phẩm tương tự.

Bảng 3.27. Mô tả các thực thể dữ liệu catalog
Thực thể Thuộc tính quan trọng Quan hệ và ý nghĩa
category id, slug, label Danh mục sản phẩm. slug là duy nhất.
product id, slug, name, category_id, seller_id, price, original_price, image, short_description, status, created_at Sản phẩm thuộc một danh mục và một shop. slug là duy nhất. status gồm ACTIVE (đang bán) hoặc HIDDEN (ẩn). original_price có thể trống.
product_spec id, product_id, label, value, sort_order Các dòng thông số kỹ thuật của sản phẩm. Hai dòng "Mã model" và "Tương thích" được dùng cho gợi ý phụ kiện (mục 3.6.4). Xóa sản phẩm sẽ xóa kèm thông số (ON DELETE CASCADE).
product_variant id, product_id, storage, color, color_name, stock, unit_price Biến thể bán được (dung lượng, màu). Tồn kho nằm ở biến thể. Cặp (product_id, storage, color) là duy nhất.
product_review id, product_id, account_id, author_name, rating, comment, hidden, reply, reply_author_name, replied_at, created_at Đánh giá sản phẩm. rating nằm trong khoảng 1–5. Cặp (product_id, account_id) là duy nhất, nên mỗi tài khoản chỉ đánh giá một sản phẩm một lần. hidden cho biết đánh giá đã bị ẩn bởi quản trị viên. reply lưu phản hồi của shop.
Quan hệ product – product_variant là một – nhiều: một sản phẩm có nhiều biến thể, mỗi biến thể thuộc một sản phẩm. Gợi ý "thường mua cùng" thống kê theo `product_id` của các dòng trong đơn hoàn tất (mục 3.6.3).
3.8.4. Thiết kế dữ liệu tồn kho và nhật ký điều chỉnh
Nhóm dữ liệu này phục vụ UC-13: theo dõi tồn theo biến thể và ghi nhận mọi thay đổi tồn có kiểm soát.

Bảng 3.28. Thiết kế dữ liệu quản lý tồn kho và nhật ký kho
Thực thể Thuộc tính quan trọng Quan hệ và ý nghĩa
product_variant stock, unit_price, … Nguồn sự thật về số lượng tồn hiện tại của từng biến thể.
inventory_stock_log id, variant_id, seller_id, actor_email, change_type, quantity_delta, stock_before, stock_after, reference_code, note, created_at Nhật ký thay đổi tồn. variant_id và seller_id là khóa ngoại. change_type gồm ADJUST (điều chỉnh thủ công), ONLINE_SALE (bán trực tuyến), POS_SALE (bán tại quầy) và PAYMENT_TIMEOUT (hoàn tồn khi đơn QR hết hạn). reference_code thường là mã đơn. Có chỉ mục theo variant_id và created_at.

Mỗi thay đổi tồn đều được ghi nhật ký với số tồn trước và sau thay đổi. Với đơn trực tuyến, actor_email ghi giá trị system vì thao tác do hệ thống thực hiện khi khách đặt hàng.
Tồn kho không thể âm. Câu lệnh trừ tồn chỉ cập nhật khi số tồn hiện tại lớn hơn hoặc bằng số lượng cần trừ, nên kiểm tra và cập nhật diễn ra trong cùng một câu lệnh. Ngưỡng "sắp hết hàng" (từ 1 đến 5 sản phẩm) dùng để cảnh báo trên giao diện quản trị.
3.8.5. Thiết kế dữ liệu đơn hàng và thanh toán
Nhóm dữ liệu đơn hàng là trung tâm của UC-06, UC-07, UC-08 và UC-14, đồng thời là nguồn dữ liệu của gợi ý "thường mua cùng". Thanh toán QR được tích hợp với SePay; trạng thái thanh toán và trạng thái đơn được lưu trên bảng đơn.

Bảng 3.29. Mô tả các thực thể dữ liệu đơn hàng và thanh toán
Thực thể Thuộc tính quan trọng Quan hệ và ý nghĩa
shop_order id, code, status, delivery_type, payment_method, sales_channel, customer_title, customer_name, customer_phone, city, district, address, voucher_code, subtotal, voucher_discount, points_discount, total, paid_at, completed_at, loyalty_awarded, points_redeemed, sold_by_email, created_at Một đơn hàng trực tuyến hoặc đơn bán tại quầy. code là duy nhất. Các khoản tiền (subtotal, voucher_discount, points_discount, total) được chốt tại thời điểm tạo đơn.
shop_order_item id, order_id, product_id, product_slug, product_name, product_image, storage, color, color_name, quantity, unit_price, line_total Dòng hàng của đơn, khóa ngoại order_id với ON DELETE CASCADE. Lưu bản sao tên, ảnh và giá tại thời điểm đặt hàng.

Các giá trị quan trọng của shop_order:
• status: PENDING, PROCESSING, SHIPPING, READY_FOR_PICKUP, COMPLETED, CANCELLED. Ràng buộc CHECK chỉ cho phép sáu giá trị này.
• delivery_type: SHIP (giao tận nơi) hoặc STORE (nhận tại cửa hàng; đơn bán tại quầy cũng ghi STORE).
• payment_method: QR_TRANSFER (chuyển khoản QR, xác nhận qua SePay) hoặc STORE_CASH (tiền mặt tại cửa hàng hoặc quầy).
• sales_channel: ONLINE (đơn trực tuyến) hoặc POS (đơn bán tại quầy). Giá trị mặc định là ONLINE.
• sold_by_email: email của nhân viên gắn với đơn để tính doanh số cá nhân. Đây là nhân viên lập đơn bán tại quầy, hoặc nhân viên hoàn tất đơn trực tuyến khách nhận tại cửa hàng (mô hình O2O). Với đơn giao tận nơi, trường này để trống.
• paid_at: thời điểm hệ thống ghi nhận đã thanh toán.
• completed_at: thời điểm đơn chuyển sang COMPLETED; mốc này dùng để tính thời hạn 7 ngày để khách đánh giá sản phẩm (UC-11).
• points_redeemed: cho biết khách đã dùng điểm tích lũy để giảm giá cho đơn hay chưa; nếu đơn bị hủy, điểm này được hoàn lại.
• loyalty_awarded: cho biết điểm tích lũy đã được cộng cho đơn hay chưa; điểm chỉ được cộng khi đơn hoàn tất.
Quan hệ shop_order – shop_order_item là một – nhiều. Để tính gợi ý "thường mua cùng", hệ thống lấy các đơn có trạng thái COMPLETED chứa sản phẩm A, rồi đếm các product_id khác xuất hiện trong cùng các đơn đó (mục 3.6.3).
Thông tin bí mật tích hợp SePay (khóa API, khóa bí mật của webhook) được cấu hình ở phía máy chủ và không gửi về trình duyệt. Kết quả thanh toán QR được đối soát ở phía máy chủ để cập nhật paid_at và trạng thái đơn theo UC-07; giao diện không ghi trực tiếp vào cơ sở dữ liệu mà chỉ gọi API.
3.8.6. Thiết kế dữ liệu khuyến mãi và chương trình liên quan
Nhóm dữ liệu này hỗ trợ UC-15 và các nghiệp vụ giảm giá, phiếu quà, hạng thành viên và điểm thưởng.

Bảng 3.30. Mô tả các thực thể khuyến mãi và chương trình liên quan
Thực thể Thuộc tính quan trọng Quan hệ và ý nghĩa
voucher id, code, title, description, discount_type, discount_value, max_discount, min_order_amount, total_quantity, remaining_quantity, starts_at, ends_at, active, allowed_tier_codes, created_at Mã giảm giá. code là duy nhất. discount_type gồm FIXED (số tiền cố định) hoặc PERCENT (theo phần trăm, có thể giới hạn bằngmax_discount). remaining_quantity giảm 1 mỗi khi mã được áp dụng cho một đơn, và không xuống dưới 0. allowed_tier_codes giới hạn mã cho các hạng thành viên nhất định (có thể trống).
flash_sale_slot id, title, starts_at, ends_at, active, created_at Khung giờ flash sale. Trạng thái LIVE, UPCOMING hoặc ENDED được tính theo thời gian hiện tại, không lưu trong bảng.
flash_sale_item id, slot_id, product_id, flash_price, sort_order Sản phẩm tham gia một khung giờ với giá flash. slot_id là khóa ngoại với ON DELETE CASCADE. Cặp (slot_id, product_id) là duy nhất.
gift_voucher_campaign id, name, description, trigger_category_slug, trigger_brand_slugs, redeem_category_slug, reward_amount_vnd, valid_days, active, created_at Chiến dịch tặng phiếu quà. trigger_category_slug là danh mục kích hoạt và trigger_brand_slugs là thương hiệu kích hoạt; redeem_category_slug là danh mục được dùng phiếu; valid_days là số ngày hiệu lực của phiếu.
customer_gift_voucher id, code, campaign_id, customer_phone, reward_amount_vnd, redeem_category_slug, source_order_code, issued_at, expires_at, used, used_order_code Phiếu quà đã phát cho khách. code là duy nhất. Cặp (campaign_id, source_order_code) là duy nhất, nên một đơn chỉ sinh một phiếu cho mỗi chiến dịch. used và used_order_code ghi nhận đơn đã dùng phiếu.
membership_tier id, code, label, min_lifetime_spent, earn_multiplier, sort_order, badge, active Hạng thành viên (Đồng, Bạc, Vàng, Kim Cương mặc định). Hạng được xác định theo lifetime_spent của khách; earn_multiplier là hệ số nhân điểm tích lũy.
loyalty_settings id, earn_spend_vnd, earn_points, redeem_vnd_per_point, updated_at Cấu hình điểm thưởng dùng chung cho toàn hệ thống. Bảng chỉ có một dòng, ràng buộc CHECK giữ id bằng 1.

Khi tạo đơn, các trường voucher_code, voucher_discount và points_discount trên shop_order lưu giá trị đã áp dụng tại thời điểm đặt, giúp bảo toàn lịch sử dù cấu hình khuyến mãi thay đổi sau này. Trường customer.membership_tier_code lưu mã hạng hiện tại của khách và tham chiếu logic đến membership_tier.code.
3.8.7. Sơ đồ thực thể – liên kết
Do số lượng thực thể lớn, sơ đồ thực thể – liên kết được tách thành năm hình theo nhóm nghiệp vụ. Trong các sơ đồ, PK là khóa chính, FK là khóa ngoại và UQ là ràng buộc duy nhất. Đường nét đứt biểu thị quan hệ logic không có khóa ngoại trong cơ sở dữ liệu.
3.8.7.1. Nhóm tài khoản và hồ sơ theo vai trò

Hình 3.13. Sơ đồ thực thể – liên kết nhóm tài khoản và hồ sơ theo vai trò
Một account liên kết 1–1 với customer hoặc seller tùy vai trò. Một seller có nhiều seller_staff, mỗi nhân viên thuộc một tài khoản và có thể được gán vào một store. register_otp và password_reset_otp lưu mã OTP tạm thời và không liên kết với bảng tài khoản chính.
3.8.7.2. Nhóm catalog sản phẩm

Hình 3.14. Sơ đồ thực thể – liên kết nhóm catalog sản phẩm
Một category có nhiều product. Mỗi product thuộc một seller (shop), có nhiều product_spec và nhiều product_variant. Tồn kho nằm ở biến thể, không nằm ở sản phẩm tổng. product_review lưu product_id và account_id để liên kết với sản phẩm và tài khoản, nhưng không có khóa ngoại trong cơ sở dữ liệu; cặp (product_id, account_id) là duy nhất.
3.8.7.3. Nhóm tồn kho và nhật ký điều chỉnh

Hình 3.15. Sơ đồ thực thể – liên kết nhóm tồn kho và nhật ký điều chỉnh
Product_variant.stock là số tồn hiện tại. Mỗi thay đổi tồn (điều chỉnh thủ công, bán trực tuyến, bán tại quầy, hoàn tồn khi đơn QR hết hạn) được ghi vào inventory_stock_log với stock_before, stock_after và change_type; reference_code thường chứa mã đơn để truy vết.
3.8.7.4. Nhóm đơn hàng và thanh toán

Hình 3.16. Sơ đồ thực thể – liên kết nhóm đơn hàng và thanh toán
Một shop_order có nhiều shop_order_item. Đơn lưu payment_method, delivery_type, sales_channel và các khoản tiền đã chốt tại thời điểm đặt. Dòng đơn lưu bản sao tên, ảnh và giá sản phẩm để bảo toàn lịch sử. Gợi ý "thường mua cùng" được suy ra từ các cặp sản phẩm xuất hiện cùng trong một đơn hoàn tất thông qua shop_order_item.product_id. Đơn không có khóa ngoại trực tiếp đến customer; khách được nhận diện qua customer_phone. Gợi ý "đã xem gần đây" không xuất hiện trên sơ đồ vì lưu ở trình duyệt.
3.8.7.5. Nhóm khuyến mãi và chương trình liên quan

Hình 3.17. Sơ đồ thực thể – liên kết nhóm khuyến mãi và chương trình liên quan
Flash_sale_slot có nhiều flash_sale_item. gift_voucher_campaign có nhiều customer_gift_voucher; phiếu quà được liên kết với đơn phát sinh qua source_order_code, nhưng không có khóa ngoại đến shop_order. voucher quản lý mã giảm giá theo số lượng và thời hạn; shop_order.voucher_code lưu mã đã dùng nhưng không có khóa ngoại đến voucher. membership_tier và loyalty_settings là bảng cấu hình: hạng của khách được lưu trong customer.membership_tier_code, còn điểm tích lũy dùng cấu hình chung từ loyalty_settings.
3.8.8. Ràng buộc toàn vẹn và bảo mật dữ liệu
Bên cạnh khóa chính và khóa ngoại, hệ thống áp dụng các ràng buộc để tránh trùng lặp, duy trì tính nhất quán và bảo vệ dữ liệu người dùng.

Bảng 3.31. Danh mục các ràng buộc toàn vẹn và bảo mật dữ liệu
Nhóm ràng buộc Cách áp dụng
Tài khoản account.email là duy nhất; mật khẩu chỉ lưu password_hash theo BCrypt; mã OTP đăng ký và quên mật khẩu chỉ lưu dạng băm (code_hash).
Hồ sơ vai trò customer.account_id, seller.account_id và seller_staff.account_id là duy nhất (1–1 với account); customer.phone là duy nhất.
Cửa hàng và nhân viên Cặp (seller_id, account_id) của seller_staff là duy nhất; employee_code là duy nhất khi có giá trị.
Catalog category.slug, product.slug là duy nhất; biến thể có ràng buộc UQ(product_id, storage, color).
Đánh giá UQ(product_id, account_id): mỗi tài khoản một đánh giá cho một sản phẩm; rating nằm trong khoảng 1–5 (CHECK).
Đơn hàng shop_order.code là duy nhất; status chỉ nhận sáu giá trị (CHECK); tổng tiền và các khoản giảm giá được chốt khi tạo đơn.
Thanh toán SHIP chỉ nhận QR_TRANSFER; STORE và POS cho phép QR_TRANSFER hoặc STORE_CASH; các quy tắc này được kiểm tra ở tầng nghiệp vụ khi tạo đơn.
Kênh bán sales_channel chỉ nhận ONLINE hoặc POS.
Tồn kho Không để tồn âm (câu lệnh trừ tồn chỉ thành công khi đủ số lượng); mọi thay đổi tồn có bản ghi trong inventory_stock_log.
Khuyến mãi và phiếu quà voucher.code và customer_gift_voucher.code là duy nhất; UQ(campaign_id, source_order_code) của phiếu quà; UQ(slot_id, product_id) của flash sale; loyalty_settings chỉ có một dòng (CHECK id = 1).
Quyền truy cập Nhóm API quản trị chỉ dành cho ADMIN, nhóm API shop chỉ dành cho SELLER trong phạm vi shop của mình, nhóm API khách hàng yêu cầu đăng nhập với vai trò CUSTOMER.
Gợi ý đã xem gần đây Lịch sử lưu ở trình duyệt, không lưu ở máy chủ (mục 3.6.7).
Gợi ý thường mua cùng Chỉ dùng đơn có trạng thái COMPLETED; không trả về sản phẩm đang xem; chỉ gợi ý sản phẩm đang bán (mục 3.6.3).
Bí mật tích hợp Mật khẩu cơ sở dữ liệu, khóa ký JWT và cấu hình SePay chỉ được lưu ở phía máy chủ.

Một số quy tắc phụ thuộc nhiều bảng hoặc ngữ cảnh được kiểm tra ở tầng nghiệp vụ thay vì chỉ dựa vào cơ sở dữ liệu. Ví dụ: chuyển trạng thái đơn phải đúng mô hình trạng thái theo hình thức nhận hàng (mục 3.5); webhook SePay phải xác thực khóa bí mật và đối soát số tiền, mã đơn trước khi ghi nhận đã thanh toán (mục 3.7.2); tạo đơn chỉ thành công khi tồn kho biến thể đủ số lượng.
Về truy cập dữ liệu đơn hàng, danh sách đơn của khách hàng được truy xuất qua API khách hàng sau khi đăng nhập. Chi tiết một đơn được truy xuất bằng mã đơn qua API công khai, không yêu cầu đăng nhập, để phục vụ trang xác nhận đơn hàng. Mã đơn được sinh từ tiền tố TS, mốc thời gian và hai chữ số ngẫu nhiên, nên chưa đủ mạnh để coi là bí mật truy cập.

CHƯƠNG 4 : TRIỂN KHAI VÀ KIỂM THỬ HỆ THỐNG
Chương này trình bày kết quả triển khai giao diện tiêu biểu của hệ thống và quá trình kiểm thử, đánh giá mức độ đáp ứng các chức năng đã đề ra ở Chương 3. Các hình ảnh giao diện được chụp trực tiếp từ hệ thống khi vận hành trên môi trường phát triển cục bộ.
4.1. Kết quả triển khai giao diện
4.1.1. Giao diện xác thực và tổng quan
Các hình 4.1, 4.2 minh họa giao diện người dùng trước và sau khi đăng nhập vào hệ thống.

Hình 4.1. Giao diện đăng nhập hệ thống

Hình 4.2. Giao diện trang chủ cửa hàng sau khi khách hàng đăng nhập
4.1.2. Giao diện danh mục và chi tiết sản phẩm
Hình 4.3, 4.4 minh họa giao diện hỗ trợ khách hàng duyệt sản phẩm theo danh mục, lọc thông tin và xem trang chi tiết trước khi thêm vào giỏ hàng.

Hình 4.3. Giao diện danh mục sản phẩm và bộ lọc

Hình 4.4. Giao diện chi tiết sản phẩm

4.1.3. Giao diện giỏ hàng, đặt hàng và thanh toán SePay
Giao diện quản lý giỏ hàng, chọn hình thức nhận hàng và thanh toán đơn bằng QR chuyển khoản qua SePay được thể hiện lần lượt ở Hình 4.5 và Hình 4.6.

Hình 4.5. Giao diện giỏ hàng

Hình 4.6. Giao diện đặt hàng và thanh toán QR SePay

4.1.4. Giao diện hai loại gợi ý sản phẩm
Hệ thống cung cấp hai loại gợi ý: gợi ý theo sản phẩm đã xem gần đây (Hình 4.7) và gợi ý theo sản phẩm thường mua cùng (Hình 4.8). <mark>Loại thường mua cùng được bổ sung bằng các khối dự phòng phụ kiện tương thích và sản phẩm tương tự khi thiếu dữ liệu.</mark>

Hình 4.7. Giao diện gợi ý sản phẩm đã xem gần đây

Hình 4.8. Giao diện gợi ý sản phẩm thường mua cùng
4.1.5. Giao diện theo dõi đơn hàng của khách
Giao diện giúp khách hàng xem danh sách đơn, trạng thái đơn và thông tin thanh toán/nhận hàng liên quan được trình bày ở Hình 4.9 và Hình 4.10.

Hình 4.9. Giao diện danh sách đơn hàng của khách

Hình 4.10. Giao diện chi tiết đơn hàng của khách
4.1.6. Giao diện Seller
Giao diện Seller cho phép nhân viên/shop quản lý tồn kho, bán hàng tại quầy (POS), xử lý đơn hàng và xem báo cáo doanh số theo kênh Online và POS; các giao diện này được thể hiện lần lượt ở Hình 4.11, Hình 4.12 và Hình 4.13.

Hình 4.11. Giao diện Seller – quản lý tồn kho

Hình 4.12. Giao diện Seller – bán hàng tại quầy (POS)

Hình 4.13. Giao diện Seller – báo cáo doanh số Online và POS
4.1.7. Giao diện Admin
Giao diện quản trị cho phép Admin quản lý catalog sản phẩm, chương trình khuyến mãi và theo dõi tổng quan hệ thống; các giao diện này được thể hiện lần lượt ở Hình 4.14, Hình 4.15 và Hình 4.16.

Hình 4.14. Giao diện Admin – quản lý sản phẩm

Hình 4.15. Giao diện Admin – khuyến mãi / flash sale

Hình 4.16. Giao diện Admin – dashboard

4.2. Mục tiêu, phạm vi và môi trường kiểm thử
Mục tiêu kiểm thử là đánh giá mức độ đáp ứng của hệ thống đối với các yêu cầu chức năng, yêu cầu phi chức năng và các luồng sử dụng thực tế của người dùng. Quá trình kiểm thử tập trung vào việc xác minh tính đúng đắn của dữ liệu, khả năng xử lý lỗi, phân quyền người dùng và tính liên thông giữa giao diện web với các API của hệ thống.
Phạm vi kiểm thử bao gồm các nhóm chức năng chính sau:
• Đăng ký, đăng nhập, đăng xuất và quản lý thông tin cá nhân.
• Duyệt danh mục, lọc và xem chi tiết sản phẩm.
• Quản lý giỏ hàng; đặt hàng (giao tận nơi / nhận tại cửa hàng).
• Thanh toán QR chuyển khoản qua SePay; thanh toán tiền mặt/QR tại POS khi áp dụng.
• Gợi ý theo lịch sử xem (sản phẩm đã xem gần đây) và gợi ý theo hành vi mua (sản phẩm thường mua cùng).
• Theo dõi đơn hàng của khách; đánh giá sản phẩm (khi đã triển khai).
• Seller: quản lý tồn kho, đơn hàng, POS và báo cáo Online/POS.
• Admin: quản lý catalog, khuyến mãi và theo dõi tổng quan.
• Kiểm tra xác thực, phân quyền và giới hạn truy cập dữ liệu giữa các vai trò.
Hệ thống được kiểm thử trên môi trường phát triển cục bộ. Frontend được xây dựng bằng Next.js, backend được xây dựng bằng Spring Boot và kết nối với cơ sở dữ liệu PostgreSQL. Việc kiểm thử được thực hiện thông qua giao diện web và một số API backend để xác minh thêm các trường hợp dữ liệu biên, phân quyền và phản hồi lỗi.
Kết quả kiểm thử cho thấy các chức năng đã triển khai đều hoạt động đúng theo luồng nghiệp vụ mong đợi trên giao diện người dùng.
4.3. Phương pháp kiểm thử
Hệ thống được kiểm thử theo nhiều mức nhằm đánh giá cả logic xử lý bên trong, khả năng kết nối giữa các thành phần và trải nghiệm sử dụng trên giao diện web.
4.3.1. Kiểm thử đơn vị
Kiểm thử đơn vị được thực hiện bằng JUnit đối với các lớp domain/application có logic nghiệp vụ quan trọng. Nội dung kiểm thử tập trung vào chính sách đơn hàng (trạng thái, phương thức thanh toán), tồn kho, catalog, xác thực, voucher/flash sale/loyalty và báo cáo doanh số.
Mục đích của kiểm thử đơn vị là phát hiện sớm lỗi logic trong từng thành phần độc lập trước khi tích hợp với cơ sở dữ liệu, API hoặc giao diện.
4.3.2. Kiểm thử chức năng trên giao diện
Kiểm thử chức năng được thực hiện trực tiếp trên giao diện web theo các luồng sử dụng của khách hàng, Seller và Admin. Với mỗi chức năng, người kiểm thử thực hiện thao tác trên giao diện, quan sát kết quả hiển thị và đối chiếu với yêu cầu đã đặc tả ở Chương 3.
Các luồng được kiểm thử gồm đăng ký/đăng nhập; duyệt sản phẩm; giỏ hàng và đặt hàng; thanh toán SePay; hai loại gợi ý; theo dõi đơn; kho/POS/báo cáo Seller; và các chức năng quản trị Admin.
4.3.3. Kiểm thử tích hợp API
Kiểm thử API được sử dụng để xác minh sự trao đổi dữ liệu giữa frontend, backend và cơ sở dữ liệu. Các API được kiểm tra ở cả trường hợp thành công và trường hợp không hợp lệ, chẳng hạn như không có token xác thực, token sai, dữ liệu đầu vào thiếu hoặc không đúng định dạng, truy cập đơn hàng của người dùng khác và truy cập chức năng quản trị/Seller khi không đủ quyền.
Phương pháp này giúp xác nhận rằng backend không chỉ trả về dữ liệu đúng cho giao diện mà còn bảo vệ dữ liệu và xử lý lỗi phù hợp.
4.3.4. Kiểm tra mã nguồn và build production
Bên cạnh kiểm thử chức năng, hệ thống được kiểm tra bằng công cụ lint/biên dịch và lệnh build. Frontend được kiểm tra lỗi mã nguồn TypeScript trước khi build bằng Next.js. Backend được biên dịch bằng Maven (mvn test, mvn -DskipTests compile) để kiểm tra lỗi biên dịch và tính nhất quán giữa các module.
Việc build thành công cho thấy mã nguồn có thể được đóng gói để triển khai, đồng thời giúp phát hiện các lỗi phụ thuộc hoặc lỗi biên dịch không xuất hiện khi chạy ở chế độ phát triển.
4.4. Kết quả kiểm thử đơn vị và kiểm tra build
Kiểm thử đơn vị được thực hiện đối với các thành phần backend có logic nghiệp vụ quan trọng. Các test tập trung vào chính sách thanh toán/trạng thái đơn, tồn kho, catalog, auth, khuyến mãi và báo cáo bán hàng.
Kết quả chạy kiểm thử cho thấy toàn bộ test suite hiện có đều đạt.
Bảng 4.1. Kết quả kiểm thử đơn vị
Nội dung kiểm thử Kết quả
Kiểm thử chính sách trạng thái đơn hàng Đạt
Kiểm thử chính sách phương thức thanh toán theo hình thức nhận hàng Đạt
Kiểm thử chính sách tồn kho / SKU biến thể Đạt
Kiểm thử chính sách catalog sản phẩm Đạt
Kiểm thử use case xác thực Đạt
Kiểm thử chính sách voucher / flash sale / loyalty / membership Đạt
Kiểm thử tính toán báo cáo doanh số Online–POS Đạt
Kiểm thử use case catalog (application) Đạt
Tổng số test suite 14/14 đạt
Tổng số test case 39/39 đạt

Ngoài kiểm thử đơn vị, frontend và backend được kiểm tra bằng lint/biên dịch và build nhằm phát hiện lỗi cú pháp, lỗi kiểu dữ liệu và lỗi phụ thuộc giữa các module.
Bảng 4.2. Kết quả kiểm tra mã nguồn và build
Thành phần Phương pháp kiểm tra Kết quả
Frontend Chạy lệnh lint Không phát hiện lỗi ESLint (hoặc các cảnh báo đã xử lý)
Frontend Build production bằng Next.js Biên dịch TypeScript và tạo bản build thành công
Backend mvn test / biên dịch Maven Các test hiện có đạt; biên dịch thành công

Kết quả trên cho thấy mã nguồn của hệ thống đảm bảo khả năng biên dịch và các thành phần nghiệp vụ quan trọng đã vượt qua các kiểm thử tự động hiện có.
4.5. Kết quả kiểm thử chức năng trên giao diện
Kiểm thử chức năng được thực hiện trực tiếp trên giao diện web theo vai trò khách hàng, Seller và Admin. Mỗi trường hợp kiểm thử được thực hiện theo luồng sử dụng thực tế, từ thao tác nhập dữ liệu, gửi yêu cầu, nhận phản hồi đến kiểm tra dữ liệu hiển thị sau xử lý.
Bảng 4.3. Kết quả kiểm thử chức năng người dùng (khách hàng)
Mã Chức năng Thao tác kiểm thử Kết quả mong đợi Kết quả
UI-01 Đăng ký Nhập đầy đủ thông tin hợp lệ và gửi biểu mẫu Tạo tài khoản (và xác minh nếu có), có thể đăng nhập Đạt
UI-02 Đăng nhập Nhập đúng email và mật khẩu Đăng nhập thành công, vào khu vực phù hợp Đạt
UI-03 Đăng xuất Chọn đăng xuất Phiên bị xóa, về trạng thái chưa đăng nhập Đạt
UI-04 Cập nhật hồ sơ Thay đổi thông tin cá nhân được phép Thông tin được lưu và hiển thị lại đúng Đạt
UI-05 Duyệt danh mục Chọn danh mục / lọc sản phẩm Hiển thị danh sách sản phẩm phù hợp Đạt
UI-06 Xem chi tiết SP Mở trang chi tiết sản phẩm Hiển thị giá, biến thể, thông số Đạt
UI-07 Thêm giỏ hàng Chọn biến thể và thêm vào giỏ Giỏ cập nhật; có phản hồi thành công Đạt
UI-08 Sửa/xóa giỏ Đổi số lượng hoặc xóa dòng Giỏ và tạm tính cập nhật đúng Đạt
UI-09 Đặt hàng SHIP Nhập địa chỉ, chọn QR, xác nhận Tạo đơn; chuyển bước thanh toán SePay Đạt
UI-10 Đặt hàng STORE Chọn nhận tại CH, xác nhận Tạo đơn đúng hình thức nhận hàng Đạt
UI-11 Thanh toán SePay Quét QR / hoàn tất chuyển khoản thử Đơn cập nhật trạng thái sau đối soát Đạt
UI-12 Gợi theo lịch sử xem Xem nhiều SP rồi mở khối đã xem Hiển thị đúng lịch sử; xóa được mục Đạt
UI-13 Gợi ý theo hành vi mua Mở SP có dữ liệu đồng mua Hiển thị “thường mua cùng” hoặc danh sách rỗng an toàn Đạt
UI-14 Đơn của tôi Xem danh sách và chi tiết đơn Chỉ thấy đơn của mình; trạng thái đúng Đạt
UI-15 Đánh giá SP Gửi đánh giá khi đủ điều kiện Đánh giá được lưu/hiển thị theo quy tắc Đạt

Kết quả kiểm thử cho thấy các luồng mua sắm chính hoạt động liên thông từ giao diện đến backend và cơ sở dữ liệu. Dữ liệu đơn hàng, giỏ hàng và gợi ý được cập nhật/hiển thị đúng ở các màn hình liên quan.
4.6. Kiểm thử quản trị, phân quyền và xử lý lỗi
Ngoài các chức năng dành cho khách hàng, hệ thống còn được kiểm thử với vai trò Seller/Admin và các trường hợp dữ liệu không hợp lệ. Mục tiêu là bảo đảm người vận hành có thể quản lý nội dung và đơn hàng, trong khi khách hàng không thể truy cập trái phép khu vực quản trị hoặc dữ liệu của người khác.
Bảng 4.4. Kết quả kiểm thử quản trị, phân quyền và xử lý lỗi
Mã Chức năng Thao tác kiểm thử Kết quả mong đợi Kết quả
AD-01 Quản lý sản phẩm (Admin) Thêm/sửa/ẩn sản phẩm Dữ liệu catalog cập nhật đúng Đạt
AD-02 Quản lý khuyến mãi (Admin) Cấu hình voucher/flash sale Cấu hình lưu; áp dụng đúng điều kiện Đạt
AD-03 Dashboard Admin Xem tổng quan Hiển thị chỉ số/khu vực quản trị Đạt
AD-04 Quản lý tồn kho (Seller) Xem/điều chỉnh tồn Tồn và nhật ký kho cập nhật Đạt
AD-05 POS (Seller) Tạo giao dịch tại quầy Đơn POS được tạo; sales_channel=POS Đạt
AD-06 Báo cáo Seller Xem doanh số Online vs POS Phân kênh đúng theo sales_channel Đạt
AD-07 Cập nhật đơn Đổi trạng thái đơn hợp lệ Trạng thái mới được lưu Đạt
AD-08 Phân quyền quản trị Khách truy cập URL/API Admin Hệ thống từ chối Đạt
AD-09 Phân quyền Seller Khách truy cập API Seller Hệ thống từ chối Đạt
AD-10 Xác thực API Gọi API bảo vệ không token / token sai Trả lỗi xác thực Đạt
AD-11 Bảo vệ đơn hàng Khách A xem đơn khách B Không trả dữ liệu không sở hữu Đạt
AD-12 Ràng buộc thanh toán SHIP chọn tiền mặt (không hợp lệ) Từ chối; yêu cầu QR Đạt
AD-13 Tồn không đủ Đặt vượt tồn biến thể Từ chối tạo đơn / thông báo lỗi Đạt
AD-14 Dữ liệu đầu vào Thiếu trường bắt buộc khi đặt hàng Từ chối và thông báo lỗi Đạt

Kết quả kiểm thử cho thấy các chức năng vận hành đáp ứng yêu cầu quản lý catalog, kho và đơn hàng. Hệ thống áp dụng phân quyền theo vai trò và theo quyền sở hữu dữ liệu. Khách hàng không truy cập được khu vực Admin/Seller và không xem được đơn của người khác.
4.7. Đánh giá kết quả kiểm thử
Kết quả kiểm thử cho thấy hệ thống đáp ứng các nhóm chức năng đã xác định trong quá trình phân tích và thiết kế. Các luồng chính dành cho khách hàng, Seller, Admin, xử lý dữ liệu, phân quyền và thanh toán SePay đều hoạt động đúng theo yêu cầu đã kiểm tra.
Bảng 4.5. Tổng hợp kết quả kiểm thử
Nhóm kiểm thử Số lượng Kết quả
Kiểm thử đơn vị backend 39 test case thuộc 14 test suite 39/39 đạt
Kiểm thử chức năng khách hàng trên giao diện 15 trường hợp 15/15 đạt
Kiểm thử quản trị, phân quyền và dữ liệu biên 14 trường hợp 14/14 đạt
Kiểm tra lint frontend 1 lần thực hiện Đạt
Build backend 1 lần thực hiện Đạt
Build frontend production 1 lần thực hiện Đạt

Về chức năng, hệ thống cho phép khách hàng thực hiện chu trình mua sắm: duyệt sản phẩm, thêm giỏ, đặt hàng, thanh toán QR qua SePay và theo dõi đơn. Đồng thời hệ thống hỗ trợ hai loại gợi ý sản phẩm (đã xem gần đây và thường mua cùng). Phía vận hành, Seller/Admin thực hiện được các nghiệp vụ kho, POS, đơn hàng, khuyến mãi và báo cáo theo kênh.
Về bảo mật và phân quyền, hệ thống kiểm tra xác thực (JWT) trước khi cho phép truy cập các API cần bảo vệ. Dữ liệu đơn hàng được tách theo tài khoản; khu vực quản trị chỉ dành cho đúng vai trò. Bí mật kết nối CSDL và cấu hình SePay được giữ phía server.
Về chất lượng kỹ thuật, frontend và backend đều build thành công. Các kiểm thử đơn vị hiện có đều đạt, cho thấy các phần xử lý nghiệp vụ trọng yếu như chính sách đơn hàng, thanh toán, tồn kho và báo cáo hoạt động ổn định.
Mặc dù toàn bộ trường hợp kiểm thử đã thực hiện đều đạt, hệ thống vẫn có thể tiếp tục được cải thiện ở các phiên bản sau. Một số hướng phát triển gồm mở rộng độ phủ kiểm thử cho API gợi ý theo hành vi mua và webhook SePay, bổ sung kiểm thử tải khi số lượng người dùng đồng thời tăng cao, và hoàn thiện giám sát lỗi khi triển khai thực tế.

KẾT LUẬN

1. Kết quả đạt được
   Đề tài đã xây dựng website thương mại điện tử trên nền tảng web, hướng đến việc kết hợp mua sắm trực tuyến với hệ thống gợi ý sản phẩm trong cùng một hệ thống.
   Về mặt chức năng, hệ thống đã hoàn thành các nhóm chức năng chính gồm quản lý tài khoản và phân quyền theo vai trò (Khách hàng, Seller, Admin); duyệt danh mục và chi tiết sản phẩm; quản lý giỏ hàng; đặt hàng (giao tận nơi / nhận tại cửa hàng); thanh toán QR chuyển khoản qua SePay; theo dõi đơn hàng; hai loại gợi ý sản phẩm (đã xem gần đây và thường mua cùng); vận hành kho–POS–báo cáo phía Seller; quản lý catalog, khuyến mãi và tổng quan phía Admin.
   Hệ thống gợi ý được tổ chức rõ ràng theo hai loại: gợi ý theo lịch sử xem và hiển thị lịch sử xem trên trình duyệt; gợi ý theo hành vi mua dựa trên dữ liệu đơn hàng để gợi ý sản phẩm thường được mua cùng, <mark>kèm hai lớp dự phòng là phụ kiện tương thích và sản phẩm tương tự</mark>. Đơn hàng ghi nhận kênh bán Online/POS, hỗ trợ đối soát và báo cáo vận hành.
   Về mặt kỹ thuật, hệ thống được xây dựng với frontend Next.js (React, TypeScript), backend Spring Boot theo hướng hexagonal, cơ sở dữ liệu PostgreSQL và Spring Data JPA. Xác thực sử dụng JWT và bcrypt. Thanh toán QR được tích hợp qua SePay phía server. Kiến trúc tách frontend, backend và cơ sở dữ liệu giúp hệ thống dễ bảo trì, mở rộng và phát triển thêm chức năng trong tương lai.
   Quá trình kiểm thử cho thấy các chức năng chính, chức năng vận hành/quản trị, cơ chế xác thực, phân quyền và xử lý dữ liệu biên đều hoạt động đúng theo yêu cầu đã kiểm tra. Frontend và backend đều build thành công; các kiểm thử đơn vị hiện có cũng đạt kết quả đầy đủ. Qua đó, hệ thống đã đáp ứng mục tiêu ban đầu của đề tài: xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm.
2. Hạn chế của hệ thống
   Mặc dù đã đáp ứng các chức năng chính của đề tài, hệ thống vẫn còn một số hạn chế cần tiếp tục cải thiện.
   Thứ nhất, chất lượng gợi ý theo hành vi mua phụ thuộc vào độ phong phú và tính đại diện của dữ liệu đơn hàng. Khi số lượng đơn còn ít hoặc sản phẩm mới chưa xuất hiện trong nhiều đơn, danh sách “thường mua cùng” có thể thưa hoặc trống. Gợi ý theo lịch sử xem chỉ lưu trên trình duyệt nên chưa đồng bộ giữa các thiết bị và có thể mất khi người dùng xóa dữ liệu local.
   Thứ hai, thanh toán QR phụ thuộc dịch vụ bên ngoài SePay và kết nối mạng. Trong môi trường phát triển, một số bước đối soát/webhook cần được kiểm chứng thêm trên tập giao dịch lớn hơn khi vận hành thực tế để bảo đảm ổn định và xử lý các trường hợp biên (trễ thông báo, giao dịch trùng, hết hạn chờ thanh toán).
   Thứ ba, kho sản phẩm, chương trình khuyến mãi và nội dung bán hàng vẫn cần được mở rộng và cập nhật thường xuyên. Hệ thống đã có cơ chế quản trị catalog và khuyến mãi, tuy nhiên giá trị sử dụng lâu dài phụ thuộc nhiều vào độ phong phú, tính chính xác của dữ liệu sản phẩm và chính sách bán hàng.
   Thứ tư, hệ thống mới được kiểm thử chủ yếu trong môi trường phát triển với các luồng chức năng đại diện. Các nội dung như kiểm thử tải, kiểm thử bảo mật chuyên sâu, giám sát lỗi khi vận hành thực tế và đánh giá trải nghiệm với số lượng lớn người dùng đồng thời chưa được triển khai ở mức đầy đủ.
   Thứ năm, hệ thống chưa tích hợp một số tiện ích hỗ trợ vận hành và trải nghiệm mua sắm nâng cao, chẳng hạn như thông báo trạng thái đơn theo thời gian thực trên nhiều kênh, đồng bộ giỏ hàng đa thiết bị, hoặc các mô hình gợi ý cá nhân hóa sâu hơn (theo hành vi dài hạn, sở thích, phân khúc khách hàng).
3. Hướng phát triển
   Trong thời gian tới, hệ thống có thể được phát triển theo các hướng sau:
   • Mở rộng catalog sản phẩm, biến thể, nội dung khuyến mãi và quy trình kiểm duyệt nội dung trước khi công bố; đồng thời làm giàu dữ liệu đơn hàng để nâng chất lượng gợi ý “thường mua cùng”.
   • Cải tiến hệ thống gợi ý: đồng bộ lịch sử xem theo tài khoản (bổ sung cho <mark>loại</mark> gợi ý lịch sử xem); nâng thuật toán hành vi mua (lọc theo danh mục, thời gian, trọng số đồng xuất hiện); nghiên cứu thêm gợi ý cá nhân hóa theo hành vi mua/xem.
   • Hoàn thiện tích hợp SePay trên môi trường thật: giám sát webhook, đối soát tự động, xử lý hết hạn/hoàn tiền theo quy trình nghiệp vụ và nhật ký giao dịch phục vụ đối soát tài chính.
   • Bổ sung thông báo cho khách (đơn đã thanh toán, sẵn sàng nhận, đang giao) và công cụ vận hành cho Seller/Admin (cảnh báo tồn thấp, báo cáo sâu hơn theo thời gian–chi nhánh–nhân viên).
   • Phát triển báo cáo trực quan hơn: xu hướng doanh thu Online/POS, tỷ lệ chuyển đổi, sản phẩm bán chạy và hiệu quả khuyến mãi theo từng giai đoạn.
   • Tăng cường kiểm thử tải, kiểm thử bảo mật và cơ chế giám sát khi triển khai thực tế; tối ưu truy vấn cơ sở dữ liệu, lưu đệm và khả năng mở rộng hạ tầng khi số lượng người dùng tăng.
   • Triển khai hệ thống trên môi trường cloud, cấu hình tên miền, chứng chỉ HTTPS, sao lưu cơ sở dữ liệu và quy trình giám sát lỗi để sẵn sàng phục vụ người dùng thực tế.

TÀI LIỆU THAM KHẢO
[1] Laudon, K. C. và Traver, C. G. (2021). E-commerce 2021–2022: Business, Technology, and Society. Pearson Education.
[2] Ricci, F., Rokach, L. và Shapira, B. (2015). Recommender Systems Handbook. Springer.
[3] Fielding, R. T. (2000). Architectural Styles and the Design of Network-based Software Architectures (Dissertation). University of California, Irvine. https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm
[4] Meta Open Source (2024). React – A JavaScript library for building user interfaces. https://react.dev/
[5] Next.js (2024). Next.js Documentation. Vercel. https://nextjs.org/docs
[6] Microsoft (2024). TypeScript Documentation. https://www.typescriptlang.org/docs/
[7] Tailwind Labs (2024). Tailwind CSS Documentation. https://tailwindcss.com/docs
[8] VMware / Broadcom (2024). Spring Boot Reference Documentation. https://docs.spring.io/spring-boot/docs/current/reference/html/
[9] Cockcroft, A. và cộng sự (n.d.). Hexagonal Architecture (Ports and Adapters). https://alistair.cockburn.us/hexagonal-architecture/
[10] The PostgreSQL Global Development Group (2024). PostgreSQL Documentation. https://www.postgresql.org/docs/
[11] VMware / Broadcom (2024). Spring Security Reference. https://docs.spring.io/spring-security/reference/html/
[12] Jones, M., Bradley, J. và Sakimura, N. (2015). JSON Web Token (JWT). RFC 7519. IETF. https://datatracker.ietf.org/doc/html/rfc7519
[13] VMware / Broadcom (2024). Spring Security Reference. https://docs.spring.io/spring-security/reference/
[14] SePay (2024). Tài liệu nhà phát triển SePay – Cổng thanh toán và API. https://developer.sepay.vn/

PHỤ LỤC. ĐẶC TẢ CÁC USE CASE HỖ TRỢ
Phụ lục này trình bày ba use case hỗ trợ ít quan trọng hơn nghiệp vụ mua bán (UC-01, UC-02, UC-03) . Các use case này được liệt kê trong Bảng 3.5 của mục 3.3.2.

1. Đặc tả UC-01: Đăng ký tài khoản
   Bảng PL.1.Đặc tả use case UC-01: Đăng ký tài khoản
   Thành phần Nội dung
   Mã use case UC-01
   Tên use case Đăng ký tài khoản
   Mục tiêu Cho phép khách tạo tài khoản khách hàng để mua hàng và theo dõi đơn.
   Tác nhân chính Khách hàng
   Yêu cầu liên quan FR-01
   Kích hoạt Khách chọn đăng ký tài khoản.
   Tiền điều kiện Khách chưa đăng nhập; email và số điện thoại chưa được đăng ký.
   Hậu điều kiện Tài khoản khách hàng được tạo sau khi xác minh email; khách được đăng nhập tự động.

Luồng chính

1. Khách mở trang đăng ký.
2. Khách nhập họ tên, email, số điện thoại và mật khẩu (tối thiểu 6 ký tự), rồi gửi biểu mẫu.
3. Hệ thống kiểm tra dữ liệu đầu vào và kiểm tra email, số điện thoại chưa được đăng ký.
4. Hệ thống gửi mã xác nhận qua email. Mã có hiệu lực trong 120 giây.
5. Khách nhập mã xác nhận.
6. Hệ thống kiểm tra mã, tạo tài khoản khách hàng với mật khẩu đã băm và cấp phiên đăng nhập.
   Luồng thay thế và ngoại lệ
   • Dữ liệu không hợp lệ hoặc mật khẩu dưới 6 ký tự: hệ thống báo lỗi và yêu cầu nhập lại.
   • Email hoặc số điện thoại đã được đăng ký: hệ thống báo lỗi, không tạo tài khoản.
   • Khách chưa nhận được mã: có thể yêu cầu gửi lại sau 60 giây kể từ lần gửi trước.
   • Mã xác nhận sai: hệ thống báo lỗi. Sau 5 lần nhập sai, khách phải yêu cầu gửi lại mã.
   • Mã đã hết hạn: khách phải yêu cầu gửi lại mã.
   Quy tắc nghiệp vụ
   • Mỗi email và mỗi số điện thoại chỉ gắn với một tài khoản khách hàng.
   • Mật khẩu không được lưu dạng văn bản gốc, chỉ lưu giá trị băm.
   • Mã xác nhận cũng được lưu dạng băm và bị xóa sau khi đăng ký thành công.
7. Đặc tả UC-02: Đăng nhập và đăng xuất
   Bảng PL.2. Đặc tả use case UC-02: Đăng nhập và đăng xuất
   Thành phần Nội dung
   Mã use case UC-02
   Tên use case Đăng nhập và đăng xuất
   Mục tiêu Xác thực người dùng để truy cập đúng quyền; kết thúc phiên làm việc khi đăng xuất.
   Tác nhân chính Khách hàng, Seller, Admin
   Yêu cầu liên quan FR-01, FR-16
   Kích hoạt Người dùng chọn đăng nhập, đăng xuất hoặc quên mật khẩu.
   Tiền điều kiện Đăng nhập: tài khoản tồn tại và đang được bật.
   Hậu điều kiện Đăng nhập thành công: có phiên xác thực hợp lệ. Đăng xuất: phiên bị xóa khỏi trình duyệt.

Luồng chính: đăng nhập

1. Người dùng mở trang đăng nhập.
2. Người dùng nhập email và mật khẩu rồi gửi.
3. Hệ thống tìm tài khoản theo email và so khớp mật khẩu với giá trị băm.
4. Nếu hợp lệ, hệ thống cấp access token và refresh token dạng JWT, lưu trong cookie httpOnly và trả về thông tin cơ bản của người dùng.
5. Giao diện chuyển người dùng đến khu vực phù hợp với vai trò: khách hàng, Seller hoặc Admin.
   Luồng chính: đăng xuất
6. Người dùng chọn đăng xuất.
7. Hệ thống xóa cookie chứa access token và refresh token.
8. Giao diện chuyển người dùng về trang chủ.
   Luồng thay thế: quên mật khẩu
9. Người dùng chọn quên mật khẩu và nhập email.
10. Hệ thống kiểm tra email có tồn tại và tài khoản đang được bật, rồi gửi mã xác nhận qua email. Mã có hiệu lực trong 120 giây; có thể gửi lại sau 60 giây.
11. Người dùng nhập mã xác nhận và mật khẩu mới (tối thiểu 6 ký tự).
12. Hệ thống kiểm tra mã; nếu đúng, cập nhật mật khẩu mới dưới dạng băm.
    Luồng thay thế và ngoại lệ
    • Sai email hoặc mật khẩu: hệ thống báo đăng nhập không hợp lệ.
    • Tài khoản đã bị vô hiệu hóa: hệ thống từ chối đăng nhập và báo tài khoản bị khóa.
    • Access token hết hạn: hệ thống dùng refresh token để cấp lại phiên; nếu refresh token cũng hết hạn hoặc đã bị thu hồi, người dùng phải đăng nhập lại.
    • Không đủ quyền quản trị hoặc quyền Seller: hệ thống từ chối truy cập chức năng tương ứng.
    • Quên mật khẩu với email không tồn tại: hệ thống báo email không tồn tại trong hệ thống.
    Quy tắc nghiệp vụ
    • Không trả mật khẩu hoặc giá trị băm trong phản hồi.
    • Các API cần đăng nhập chỉ xác định người dùng qua JWT trong cookie.
    • Quyền được kiểm tra trước mọi thao tác quản trị và bán hàng.
13. Đặc tả UC-03: Xem thông tin tài khoản
    Bảng PL.3. Đặc tả use case UC-03: Xem thông tin tài khoản
    Thành phần Nội dung
    Mã use case UC-03
    Tên use case Xem thông tin tài khoản
    Mục tiêu Cho người dùng xem thông tin tài khoản đang đăng nhập theo vai trò.
    Tác nhân chính Khách hàng, Seller, Admin
    Yêu cầu liên quan FR-02
    Kích hoạt Người dùng đã đăng nhập mở thông tin tài khoản.
    Tiền điều kiện Đã đăng nhập và phiên xác thực còn hiệu lực.
    Hậu điều kiện Thông tin tài khoản được hiển thị. Không có dữ liệu nào bị thay đổi.

Luồng chính

1. Người dùng mở trang thông tin tài khoản.
2. Hệ thống xác thực phiên và xác định tài khoản đang đăng nhập.
3. Hệ thống trả về thông tin theo vai trò: họ tên, email và số điện thoại (khách hàng); tên shop và vai trò nhân viên (Seller).
4. Giao diện hiển thị thông tin cho người dùng.
   Luồng thay thế và ngoại lệ
   • Phiên không hợp lệ hoặc đã hết hạn: hệ thống từ chối và yêu cầu đăng nhập lại.
   Quy tắc nghiệp vụ
   • Người dùng xem được thông tin của chính tài khoản đang đăng nhập.
