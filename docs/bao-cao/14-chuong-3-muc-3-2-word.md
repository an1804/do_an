> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file bằng chế độ xem trước Markdown, bôi đen từ tiêu đề "3.2. Phân tích yêu cầu" đến hết mục 3.2.2 rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn". Mục này có hai bảng: Bảng 3.2 (yêu cầu chức năng) và Bảng 3.3 (yêu cầu phi chức năng). Số bảng khớp với mục 3.3 trở đi (Bảng 3.4 là tác nhân, Bảng 3.5 là danh mục use case).

---

## 3.2. Phân tích yêu cầu

Phân tích yêu cầu xác định các chức năng hệ thống cần cung cấp, các tác nhân tương tác với hệ thống và các tiêu chí chất lượng cần đáp ứng. Nội dung phân tích dựa trên mục tiêu, phạm vi của đề tài và nghiệp vụ thực tế của một cửa hàng kinh doanh thiết bị công nghệ.

Hệ thống có ba nhóm người dùng chính:

- **Khách hàng (Customer):** duyệt sản phẩm, sử dụng giỏ hàng, đặt hàng, theo dõi đơn, đánh giá sản phẩm đã mua và xem gợi ý sản phẩm. Khách hàng có thể đặt hàng khi chưa đăng nhập.
- **Seller:** xem sản phẩm và tồn kho của shop mình, cập nhật tồn kho trong phạm vi được cấp, xử lý đơn hàng, bán hàng tại quầy và trả lời đánh giá. Seller không tạo hoặc sửa sản phẩm, vì việc quản lý catalog thuộc Admin.
- **Admin:** quản trị toàn hệ thống gồm tài khoản, danh mục, sản phẩm, kho, đơn hàng, khuyến mãi, cửa hàng và cấu hình vận hành.

Các yêu cầu được chia thành hai nhóm: yêu cầu chức năng, mô tả các nghiệp vụ hệ thống phải thực hiện; và yêu cầu phi chức năng, mô tả các tiêu chí về bảo mật, tính đúng đắn, khả năng sử dụng và bảo trì.

### 3.2.1. Yêu cầu chức năng

**Bảng 3.2.** Các yêu cầu chức năng chính của hệ thống

| Mã | Yêu cầu chức năng | Tác nhân |
|---|---|---|
| FR-01 | Hệ thống cho phép người dùng đăng ký tài khoản có xác thực bằng mã OTP gửi qua email, đăng nhập, đăng xuất và lấy lại mật khẩu bằng mã OTP gửi qua email. | Khách hàng, Seller, Admin |
| FR-02 | Hệ thống cho phép người dùng xem thông tin tài khoản đang đăng nhập theo vai trò (họ tên, email, số điện thoại; với Seller là tên shop và vai trò nhân viên). | Khách hàng, Seller, Admin |
| FR-03 | Hệ thống cho phép khách hàng duyệt danh mục, tìm kiếm theo từ khóa, lọc theo danh mục và thông số, rồi xem trang chi tiết sản phẩm (thông số, biến thể, hình ảnh, đánh giá). | Khách hàng |
| FR-04 | Hệ thống cho phép khách hàng thêm, sửa số lượng, xóa sản phẩm trong giỏ hàng và xem tạm tính trước khi đặt hàng. | Khách hàng |
| FR-05 | Hệ thống cho phép khách hàng tạo đơn hàng với hình thức giao tận nơi hoặc nhận tại cửa hàng. Đơn giao tận nơi thanh toán bằng QR chuyển khoản, xác nhận tự động qua SePay. Đơn nhận tại cửa hàng thanh toán bằng QR hoặc tiền mặt. | Khách hàng |
| FR-06 | Hệ thống cho phép khách hàng xem danh sách đơn hàng của mình và theo dõi trạng thái từng đơn. | Khách hàng |
| FR-07 | Hệ thống ghi nhận lịch sử sản phẩm đã xem trên trình duyệt và hiển thị danh sách "đã xem gần đây". | Khách hàng |
| FR-08 | Hệ thống gợi ý cho khách hàng đang xem một sản phẩm: các sản phẩm thường mua cùng (dựa trên dữ liệu đơn hàng đã hoàn tất), phụ kiện tương thích và sản phẩm tương tự, hiển thị trên trang chi tiết sản phẩm. | Khách hàng |
| FR-09 | Hệ thống cho phép Seller xem danh sách sản phẩm của shop, theo dõi tồn kho theo biến thể và cập nhật tồn kho trong phạm vi được phân quyền. | Seller |
| FR-10 | Hệ thống cho phép Admin quản lý danh mục, sản phẩm, biến thể, thông số kỹ thuật (trong đó có thông số thương hiệu) và nội dung catalog. | Admin |
| FR-11 | Hệ thống cho phép Admin và Seller xem tồn kho, điều chỉnh tồn khi được phép và ghi nhận nhật ký thay đổi tồn. | Admin, Seller |
| FR-12 | Hệ thống cho phép Admin và Seller xem và cập nhật trạng thái đơn hàng theo quy trình của từng hình thức bán. | Admin, Seller |
| FR-13 | Hệ thống phân biệt các hình thức bán hàng gồm giao tận nơi, nhận tại cửa hàng và bán tại quầy (POS), đồng thời phân biệt kênh bán trực tuyến và kênh tại quầy. | Admin, Seller |
| FR-14 | Hệ thống cho phép Admin cấu hình các chương trình khuyến mãi (voucher, flash sale, phiếu mua hàng, điểm tích lũy) và cho phép khách hàng áp dụng khi đủ điều kiện. | Admin, Khách hàng |
| FR-15 | Hệ thống cho phép khách hàng xem và gửi đánh giá sản phẩm đã mua, trong thời hạn 7 ngày kể từ khi đơn hoàn tất. | Khách hàng |
| FR-16 | Hệ thống kiểm tra quyền truy cập trước khi cho phép thực hiện các chức năng yêu cầu đăng nhập hoặc quyền Admin/Seller. | Khách hàng, Seller, Admin |

Các yêu cầu chức năng là cơ sở để xây dựng danh mục use case ở mục 3.3. Mỗi use case được liên kết với một hoặc nhiều yêu cầu chức năng, bảo đảm tính truy vết giữa yêu cầu, thiết kế và hiện thực. Trong đó FR-07 và FR-08 là các yêu cầu cốt lõi của chức năng gợi ý sản phẩm, được thiết kế chi tiết ở mục 3.6.

### 3.2.2. Yêu cầu phi chức năng

Yêu cầu phi chức năng mô tả các tiêu chí chất lượng mà hệ thống cần đáp ứng khi vận hành. Các yêu cầu này không mô tả một chức năng riêng lẻ nhưng ảnh hưởng đến tính an toàn, tính đúng đắn, khả năng sử dụng và khả năng bảo trì.

**Bảng 3.3.** Các yêu cầu phi chức năng chính

| Mã | Nhóm yêu cầu | Nội dung yêu cầu |
|---|---|---|
| NFR-01 | Bảo mật mật khẩu | Hệ thống không lưu mật khẩu gốc; mật khẩu được băm bằng bcrypt trước khi lưu vào cơ sở dữ liệu. Mã OTP cũng được lưu dưới dạng băm. |
| NFR-02 | Xác thực | Các chức năng xem hồ sơ, danh sách đơn hàng của tôi, gửi đánh giá, quản lý kho, quản lý đơn và khu vực quản trị yêu cầu người dùng đăng nhập hợp lệ bằng JWT. Việc xem sản phẩm, xem gợi ý và đặt hàng không bắt buộc đăng nhập. |
| NFR-03 | Phân quyền | Chức năng quản trị chỉ dành cho Admin; chức năng Seller chỉ thực hiện trong phạm vi shop được cấp; khách hàng không truy cập được API quản trị hoặc API của Seller. |
| NFR-04 | Bảo vệ dữ liệu | Người dùng chỉ xem và sửa dữ liệu thuộc quyền sở hữu hoặc phạm vi vai trò của mình. Ví dụ, khách hàng chỉ xem được danh sách đơn gắn với số điện thoại trong hồ sơ của mình. |
| NFR-05 | Kiểm tra dữ liệu đầu vào | Dữ liệu gửi đến backend được kiểm tra về kiểu dữ liệu, trường bắt buộc và phạm vi giá trị trước khi xử lý. |
| NFR-06 | Tính toàn vẹn dữ liệu | Khi tạo đơn, trừ tồn kho hoặc cập nhật trạng thái đơn, dữ liệu liên quan được ghi nhất quán. Tồn kho không bị âm khi nhiều yêu cầu đồng thời trừ kho. |
| NFR-07 | Khả năng sử dụng | Giao diện hiển thị trạng thái đang tải dữ liệu, thông báo lỗi và kết quả xử lý (thêm giỏ hàng, đặt hàng, thao tác quản trị). |
| NFR-08 | Tương thích | Giao diện được thiết kế co giãn theo kích thước màn hình, dùng được trên máy tính và điện thoại. Việc kiểm thử trên nhiều trình duyệt và thiết bị còn hạn chế. |
| NFR-09 | Khả năng bảo trì | Mã nguồn backend tổ chức theo phân hệ nghiệp vụ và hướng hexagonal; frontend tách theo trang và thành phần giao diện. |
| NFR-10 | Khả năng mở rộng | Catalog và đơn hàng có cấu trúc đủ để mở rộng thuộc tính sản phẩm, kênh bán và thuật toán gợi ý trong các giai đoạn tiếp theo. |
| NFR-11 | Gợi ý đã xem gần đây | Lịch sử xem được lưu trên trình duyệt, tối đa 12 sản phẩm gần nhất; thao tác ghi và đọc không làm gián đoạn việc xem sản phẩm; người dùng có thể xóa từng mục hoặc xóa toàn bộ lịch sử trên giao diện. |
| NFR-12 | Gợi ý thường mua cùng và cơ chế dự phòng | Kết quả "thường mua cùng" chỉ dựa trên đơn hàng đã hoàn tất. Khi chưa đủ dữ liệu, hệ thống hiển thị phụ kiện tương thích hoặc sản phẩm tương tự; khối nào không có dữ liệu thì bị ẩn và không làm lỗi trang. |
| NFR-13 | Bảo vệ khóa truy cập | Thông tin kết nối cơ sở dữ liệu, bí mật JWT, khóa API và khóa webhook của SePay được quản lý phía máy chủ, không hiển thị ở client. |
| NFR-14 | Hiệu năng | Các thao tác thông thường (xem catalog, thêm giỏ, truy vấn đơn, hiển thị gợi ý) được thiết kế để phản hồi nhanh trong điều kiện mạng thông thường. Hệ thống chưa được kiểm thử tải, nên đánh giá hiệu năng ở mức định tính. |
| NFR-15 | Khả năng theo dõi | Hệ thống lưu đơn hàng, dòng đơn và nhật ký kho phục vụ vận hành, đối soát và làm nguồn dữ liệu cho gợi ý "thường mua cùng". |

Các yêu cầu phi chức năng là tiêu chí đối chiếu trong quá trình thiết kế, hiện thực hóa và kiểm thử hệ thống.
