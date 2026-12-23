# CHƯƠNG 3 – BẢN SỬA (copy từ dòng "BẮT ĐẦU CHƯƠNG 3" trở xuống vào Word)

> Phần này là ghi chú nội bộ, KHÔNG copy vào báo cáo.

## A. Đã sửa theo yêu cầu của cô

| # | Yêu cầu của cô | Cách xử lý trong bản sửa |
|---|---|---|
| 3 | Chuyển Kiến trúc tổng thể sang Chương 3 | Là mục 3.1 (Hình 3.1, Bảng 3.1). Mục "3.1 Kiến trúc" cũ trong file của bạn thực ra là đoạn mở đầu phân tích yêu cầu nên đã tách lại đúng chỗ (3.2). |
| 4 | Không trình bày tất cả use case, ít quan trọng đưa xuống phụ lục | UC-01, UC-02, UC-03 và sơ đồ tuần tự UC-08 chuyển sang **Phụ lục A**. |
| 5 | Use case chính (ngắn gọn) | UC-04, UC-05, UC-08, UC-12, UC-15 gộp vào **một bảng tóm tắt** (Bảng 3.6) thay vì năm bảng đặc tả dài. |
| 6 | Use case giữ đầy đủ | UC-06, 07, 09, 10, 11, 13, 14 đặc tả đầy đủ (Bảng 3.7 – 3.13). UC-11 được viết lại đủ luồng/quy tắc (bản cũ quá sơ sài). |
| 7 | Biểu đồ trạng thái đơn hàng | Mục 3.5 mới: phân loại đơn, bảng trạng thái, **3 sơ đồ** (SHIP / STORE / POS) kèm mã PlantUML ở cuối file. |
| 9 | Hệ thống gợi ý: dữ liệu đầu vào, thuật toán, công thức, quy trình, dự phòng, ví dụ | Mục 3.6 mới (gồm 3.6.1 – 3.6.8). Gộp luôn Bảng 3.25 cũ ("hai kiểu gợi ý") vào đây. |
| 8 | Font mục lục | Làm ở bước cuối (Word: Styles → Heading/TOC). |

## B. Sửa cho khớp với code (những chỗ bản cũ nói sai)

1. **Đặt hàng không bắt buộc đăng nhập.** `POST /api/orders` là API công khai; đơn được gắn theo **số điện thoại**, không theo tài khoản. Bản cũ ghi "Đã đăng nhập" và "Đơn thuộc về tài khoản" → đã sửa (UC-06, NFR-02).
2. **UC-14**: bản cũ ghi "đơn chưa thanh toán → từ chối". Code không kiểm tra điều đó (quy tắc cho phép chuyển từ PENDING sang bước giao/chờ nhận) → đã bỏ dòng này ở UC-14 và ở lời dẫn Hình 3.12.
3. **UC-07**: bản cũ ghi "backend tạo giao dịch với SePay" và "xác minh chữ ký". Thực tế: tạo ảnh QR VietQR theo số tiền + mã đơn; xác nhận bằng **tra cứu giao dịch SePay** và **webhook kèm khóa bí mật**; hết hạn 300 giây thì hủy và hoàn tồn → đã viết lại cho đúng.
4. **UC-11 (Đánh giá)**: bổ sung quy tắc thật trong code (đơn COMPLETED, trong 7 ngày, 1–5 sao, mỗi tài khoản một đánh giá/sản phẩm, Seller phản hồi, Admin ẩn/hiện).
5. **Bỏ "kiểu 1 / kiểu 2"** trong toàn chương; dùng tên "đã xem gần đây", "thường mua cùng", "phụ kiện tương thích", "sản phẩm tương tự".
6. Bỏ "siêu thị", "TechStore" (nếu còn). Sửa lỗi gõ: `Đặt hang`, `đơn hang`, `inventorstock_log`, `inventory_stock_og`, `ko`, khoảng trắng trước dấu phẩy, `(QR/SePay)hoặc`, `Product_variant`, `Product_review`.

## C. Việc bạn cần làm trong Word / cần xác nhận

- [ ] **Hình 3.1 (kiến trúc)**: sửa nhãn theo ghi chú ở `04-chuong-2-ban-sua.md` (bỏ TechStore, bỏ "kiểu 1/2", thêm SePay, phụ kiện).
- [ ] **Hình 3.2, 3.3 (use case)**: vẽ lại theo mã PlantUML ở cuối file (khách hàng chỉ còn UC-04…UC-11, gộp 2 sơ đồ cũ thành 1).
- [ ] **Hình 3.4 – 3.6 (trạng thái đơn)**: render PlantUML ở cuối file.
- [ ] **Hình 3.7 (quy trình gợi ý)**: render PlantUML ở cuối file.
- [ ] **Hình 3.8 – 3.12 (tuần tự)**: dùng lại ảnh cũ nhưng **chỉnh Hình 3.9 (UC-07)** (bỏ "tạo giao dịch SePay", "xác minh chữ ký" → "kiểm tra khóa bí mật / tra cứu giao dịch") và **Hình 3.11 (UC-10)** (thêm nhánh dự phòng). **Hình 3.12 (UC-14)**: bỏ nhánh "chưa thanh toán → từ chối" nếu có.
- [ ] Sơ đồ tuần tự UC-08 cũ (Hình 3.6 cũ) → đặt vào Phụ lục A.
- [ ] Mục 3.6.6 là **ví dụ minh họa với số liệu giả định** (đã ghi rõ trong văn bản). Nếu muốn dùng số liệu thật, chạy truy vấn ở 3.6.3 trên CSDL demo rồi thay số.
- [ ] Đánh số lại tên bảng/hình theo bản mới (xem danh sách cuối file).

## D. Quan sát về code (không sửa code, chỉ để bạn biết khi bảo vệ)

- Khi Seller/Admin **hủy đơn thủ công**, code chỉ hoàn điểm đã dùng; **hoàn tồn kho chỉ có ở nhánh hết hạn QR** (`PAYMENT_TIMEOUT`). Vì vậy báo cáo chỉ khẳng định "hết hạn → hoàn tồn".
- Quy tắc khớp "phụ kiện tương thích" cho phép khóa dài chứa khóa ngắn (từ 8 ký tự), nên `iphone-16` có thể khớp `iphone-16-pro`. Đã ghi vào mục "Hạn chế" 3.6.8.

---

# ===== BẮT ĐẦU CHƯƠNG 3 =====

# CHƯƠNG 3: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

Chương này trình bày kiến trúc tổng thể của hệ thống, kết quả phân tích yêu cầu và use case, mô hình trạng thái đơn hàng, thiết kế hệ thống gợi ý sản phẩm, thiết kế xử lý nghiệp vụ và thiết kế cơ sở dữ liệu. Các use case ít quan trọng được trình bày ở Phụ lục A.

## 3.1. Kiến trúc tổng thể của hệ thống

Hệ thống được xây dựng theo mô hình client – server gồm ba lớp: giao diện web (frontend), máy chủ ứng dụng (backend) và cơ sở dữ liệu. Frontend giao tiếp với backend qua các API REST; backend xử lý nghiệp vụ, truy cập cơ sở dữ liệu và làm việc với các dịch vụ bên ngoài như SePay. Kiến trúc tổng thể được thể hiện trong Hình 3.1.

*[Chèn ảnh kiến trúc đã sửa nhãn]*

**Hình 3.1.** Sơ đồ kiến trúc tổng thể của hệ thống

**Bảng 3.1.** Các thành phần của kiến trúc tổng thể

| Thành phần | Công nghệ / vị trí | Vai trò |
|---|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS | Hiển thị giao diện cho khách hàng, Seller và Admin; gọi API của backend; lưu lịch sử xem gần đây trên trình duyệt. |
| Backend API | Spring Boot (Java), Spring Web | Tiếp nhận yêu cầu HTTP, gọi use case nghiệp vụ và trả kết quả dưới dạng JSON. Mã nguồn tổ chức theo phân hệ và hướng hexagonal. |
| Truy cập dữ liệu | Spring Data JPA | Ánh xạ thực thể lưu trữ với bảng trong cơ sở dữ liệu; nằm ở lớp persistence adapter. |
| Cơ sở dữ liệu | PostgreSQL | Lưu tài khoản, catalog, tồn kho, đơn hàng, khuyến mãi và đánh giá. |
| Xác thực và phân quyền | Spring Security, JWT, bcrypt | Xác thực người dùng bằng access/refresh token trong cookie httpOnly; phân quyền theo vai trò; mật khẩu lưu dạng băm. |
| Gợi ý đã xem gần đây | Frontend (localStorage) | Ghi nhận danh sách sản phẩm khách vừa xem trên từng trình duyệt, không cần lưu trên máy chủ. |
| Gợi ý thường mua cùng | Backend + PostgreSQL | Thống kê các sản phẩm cùng xuất hiện trong đơn hàng đã hoàn tất. |
| Gợi ý phụ kiện tương thích | Backend + PostgreSQL | Đối chiếu thông số sản phẩm đang xem với thông số phụ kiện để tìm phụ kiện dùng được cho thiết bị đó. |
| Gợi ý sản phẩm tương tự | Backend + PostgreSQL | Lấy các sản phẩm cùng danh mục với sản phẩm đang xem. |
| Thanh toán QR | SePay, VietQR | Hiển thị mã QR chuyển khoản; xác nhận giao dịch tự động qua SePay (tra cứu giao dịch và webhook). |

## 3.2. Phân tích yêu cầu

Phân tích yêu cầu là bước xác định các chức năng hệ thống cần cung cấp, các tác nhân tương tác với hệ thống và các tiêu chí chất lượng cần đáp ứng. Nội dung phân tích dựa trên mục tiêu, phạm vi của đề tài và nghiệp vụ thực tế của một cửa hàng kinh doanh thiết bị công nghệ.

Hệ thống có ba nhóm người dùng chính:

- **Khách hàng (Customer):** duyệt sản phẩm, sử dụng giỏ hàng, đặt hàng, theo dõi đơn và xem gợi ý sản phẩm. Khách hàng có thể mua hàng khi chưa đăng nhập.
- **Seller:** quản lý sản phẩm, biến thể thuộc phạm vi được cấp, theo dõi tồn kho, xử lý đơn hàng và bán hàng tại quầy.
- **Admin:** quản trị toàn hệ thống gồm tài khoản, danh mục, sản phẩm, kho, đơn hàng, khuyến mãi và cấu hình vận hành.

Các yêu cầu được chia thành hai nhóm: yêu cầu chức năng, mô tả các nghiệp vụ hệ thống phải thực hiện; và yêu cầu phi chức năng, mô tả các tiêu chí về bảo mật, tính đúng đắn, khả năng sử dụng và bảo trì.

### 3.2.1. Yêu cầu chức năng

**Bảng 3.2.** Các yêu cầu chức năng chính của hệ thống

| Mã | Yêu cầu chức năng | Tác nhân |
|---|---|---|
| FR-01 | Hệ thống cho phép người dùng đăng ký tài khoản, đăng nhập, đăng xuất và lấy lại mật khẩu khi quên. | Khách hàng, Seller, Admin |
| FR-02 | Hệ thống cho phép người dùng xem và cập nhật thông tin hồ sơ cá nhân theo vai trò. | Khách hàng, Seller, Admin |
| FR-03 | Hệ thống cho phép khách hàng duyệt danh mục, tìm kiếm, lọc sản phẩm và xem trang chi tiết sản phẩm (thông số, biến thể, hình ảnh). | Khách hàng |
| FR-04 | Hệ thống cho phép khách hàng thêm, sửa, xóa sản phẩm trong giỏ hàng và xem tạm tính trước khi đặt hàng. | Khách hàng |
| FR-05 | Hệ thống cho phép khách hàng tạo đơn hàng với hình thức giao tận nơi hoặc nhận tại cửa hàng, và thanh toán bằng QR chuyển khoản (xác nhận tự động qua SePay) hoặc tiền mặt khi nhận tại cửa hàng. | Khách hàng |
| FR-06 | Hệ thống cho phép khách hàng xem danh sách đơn hàng của mình và theo dõi trạng thái đơn. | Khách hàng |
| FR-07 | Hệ thống ghi nhận lịch sử sản phẩm đã xem trên trình duyệt và hiển thị danh sách "đã xem gần đây". | Khách hàng |
| FR-08 | Hệ thống gợi ý cho khách hàng đang xem một sản phẩm: các sản phẩm thường mua cùng (dựa trên dữ liệu đơn hàng đã hoàn tất), phụ kiện tương thích và sản phẩm tương tự, hiển thị trên trang chi tiết sản phẩm. | Khách hàng |
| FR-09 | Hệ thống cho phép Seller quản lý sản phẩm, biến thể trong phạm vi được phân quyền và theo dõi tồn kho liên quan. | Seller |
| FR-10 | Hệ thống cho phép Admin quản lý danh mục, thương hiệu, sản phẩm, biến thể và nội dung catalog. | Admin |
| FR-11 | Hệ thống cho phép Admin/Seller xem tồn kho, điều chỉnh tồn khi được phép và ghi nhận nhật ký thay đổi tồn. | Admin, Seller |
| FR-12 | Hệ thống cho phép Admin/Seller xem và cập nhật trạng thái đơn hàng theo quy trình của từng hình thức bán. | Admin, Seller |
| FR-13 | Hệ thống phân biệt các hình thức bán hàng gồm giao tận nơi, nhận tại cửa hàng và bán tại quầy (POS), đồng thời phân biệt kênh bán trực tuyến và tại quầy. | Admin, Seller |
| FR-14 | Hệ thống cho phép Admin quản lý và khách hàng áp dụng các chương trình khuyến mãi (voucher, flash sale, phiếu mua hàng, điểm tích lũy) khi đủ điều kiện. | Admin, Khách hàng |
| FR-15 | Hệ thống cho phép khách hàng xem và gửi đánh giá sản phẩm theo quy tắc đã thiết kế. | Khách hàng |
| FR-16 | Hệ thống kiểm tra quyền truy cập trước khi cho phép thực hiện các chức năng yêu cầu đăng nhập hoặc quyền Admin/Seller. | Khách hàng, Seller, Admin |

Các yêu cầu chức năng là cơ sở để xây dựng danh mục use case ở các mục tiếp theo. Mỗi use case được liên kết với một hoặc nhiều yêu cầu chức năng, bảo đảm tính truy vết giữa yêu cầu, thiết kế và hiện thực. Trong đó FR-07 và FR-08 là các yêu cầu cốt lõi của chức năng gợi ý sản phẩm, được thiết kế chi tiết ở mục 3.6.

### 3.2.2. Yêu cầu phi chức năng

Yêu cầu phi chức năng mô tả các tiêu chí chất lượng mà hệ thống cần đáp ứng khi vận hành. Các yêu cầu này không mô tả một chức năng riêng lẻ nhưng ảnh hưởng đến tính an toàn, tính đúng đắn, khả năng sử dụng và khả năng bảo trì.

**Bảng 3.3.** Các yêu cầu phi chức năng chính

| Mã | Nhóm yêu cầu | Nội dung yêu cầu |
|---|---|---|
| NFR-01 | Bảo mật mật khẩu | Hệ thống không lưu mật khẩu gốc; mật khẩu được băm bằng bcrypt trước khi lưu vào cơ sở dữ liệu. |
| NFR-02 | Xác thực | Các chức năng về hồ sơ, danh sách đơn hàng của tôi, gửi đánh giá, quản lý kho, quản lý đơn và khu vực quản trị yêu cầu người dùng đăng nhập hợp lệ (JWT). Việc xem sản phẩm, xem gợi ý và đặt hàng không bắt buộc đăng nhập. |
| NFR-03 | Phân quyền | Chức năng quản trị chỉ dành cho Admin; chức năng Seller chỉ thực hiện trong phạm vi được cấp; khách hàng không truy cập được API quản trị. |
| NFR-04 | Bảo vệ dữ liệu | Người dùng chỉ được xem, sửa dữ liệu thuộc quyền sở hữu hoặc phạm vi vai trò của mình (ví dụ khách hàng chỉ xem danh sách đơn của mình). |
| NFR-05 | Kiểm tra dữ liệu đầu vào | Dữ liệu gửi đến backend được kiểm tra về kiểu dữ liệu, trường bắt buộc và phạm vi giá trị trước khi xử lý. |
| NFR-06 | Tính toàn vẹn dữ liệu | Khi tạo đơn, trừ tồn kho hoặc cập nhật trạng thái đơn, dữ liệu liên quan được lưu nhất quán. |
| NFR-07 | Khả năng sử dụng | Giao diện hiển thị trạng thái tải dữ liệu, thông báo lỗi và kết quả xử lý (thêm giỏ hàng, đặt hàng, thao tác quản trị). |
| NFR-08 | Tương thích | Hệ thống hoạt động trên các trình duyệt web hiện đại, trên máy tính và thiết bị di động. |
| NFR-09 | Khả năng bảo trì | Mã nguồn backend tổ chức theo phân hệ nghiệp vụ và hướng hexagonal; frontend tách theo trang và thành phần giao diện rõ ràng. |
| NFR-10 | Khả năng mở rộng | Catalog và đơn hàng có cấu trúc đủ để mở rộng thuộc tính sản phẩm, kênh bán và thuật toán gợi ý trong các giai đoạn tiếp theo. |
| NFR-11 | Gợi ý đã xem gần đây | Lịch sử xem được lưu trên trình duyệt; thao tác ghi, đọc không làm gián đoạn việc xem sản phẩm; người dùng có thể xóa lịch sử trên giao diện. |
| NFR-12 | Gợi ý thường mua cùng và cơ chế dự phòng | Kết quả "thường mua cùng" chỉ dựa trên đơn hàng đã hoàn tất; khi chưa đủ dữ liệu, hệ thống vẫn hiển thị phụ kiện tương thích hoặc sản phẩm tương tự và không làm lỗi trang. |
| NFR-13 | Bảo vệ khóa truy cập | Thông tin kết nối cơ sở dữ liệu, bí mật JWT và khóa SePay được quản lý phía máy chủ, không hiển thị ở client. |
| NFR-14 | Hiệu năng | Các thao tác thông thường (xem catalog, thêm giỏ, truy vấn đơn, hiển thị gợi ý) có thời gian phản hồi phù hợp trong điều kiện mạng thông thường. Đánh giá định lượng trình bày ở phần kiểm thử. |
| NFR-15 | Khả năng theo dõi | Hệ thống lưu đơn hàng, dòng đơn và nhật ký kho phục vụ vận hành, đối soát và làm nguồn dữ liệu cho gợi ý "thường mua cùng". |

Các yêu cầu phi chức năng là tiêu chí đối chiếu trong quá trình thiết kế, hiện thực hóa và kiểm thử hệ thống.

## 3.3. Phân tích use case

Use case là kỹ thuật mô tả sự tương tác giữa tác nhân bên ngoài và hệ thống nhằm đạt được một mục tiêu nghiệp vụ. Mỗi use case tập trung vào giá trị hệ thống mang lại cho tác nhân, không mô tả cách cài đặt, cấu trúc API hay cơ sở dữ liệu. Mỗi use case được gán mã dạng UC-xx và liên kết với các yêu cầu chức năng FR-xx.

Để báo cáo tập trung vào nghiệp vụ cốt lõi, chương này chỉ đặc tả đầy đủ các use case có nghiệp vụ phức tạp hoặc liên quan trực tiếp đến gợi ý sản phẩm; các use case còn lại được trình bày ngắn gọn (mục 3.4.1). Các use case hỗ trợ ít quan trọng (đăng ký, đăng nhập/đăng xuất, hồ sơ cá nhân) được trình bày ở Phụ lục A.

### 3.3.1. Xác định tác nhân

**Bảng 3.4.** Các tác nhân trong hệ thống

| Mã | Tác nhân | Mô tả |
|---|---|---|
| ACT-01 | Khách hàng | Người mua sắm trên website: duyệt sản phẩm, dùng giỏ hàng, đặt hàng, theo dõi đơn và xem gợi ý sản phẩm. |
| ACT-02 | Seller | Người bán được phân quyền quản lý sản phẩm, biến thể, tồn kho, đơn hàng và bán hàng tại quầy trong phạm vi được cấp. |
| ACT-03 | Admin | Người quản trị hệ thống: quản lý danh mục, sản phẩm, kho, đơn hàng, khuyến mãi và cấu hình vận hành. |
| ACT-04 | SePay | Dịch vụ bên ngoài đối soát giao dịch ngân hàng; hệ thống truy vấn giao dịch từ SePay và nhận thông báo (webhook) để xác nhận thanh toán QR. |

Khách hàng, Seller và Admin là các tác nhân chính; SePay là tác nhân phụ vì nằm ngoài hệ thống nhưng tham gia vào use case thanh toán QR. Các xử lý nội bộ như trừ tồn kho, cập nhật trạng thái đơn, ghi nhật ký kho hoặc tính điểm gợi ý không được xem là tác nhân; chúng là trách nhiệm của hệ thống và được mô tả trong luồng sự kiện hoặc sơ đồ tuần tự.

### 3.3.2. Danh mục use case

**Bảng 3.5.** Danh mục các use case chính của hệ thống

| Mã UC | Tên use case | Tác nhân chính | Yêu cầu liên quan | Mức trình bày |
|---|---|---|---|---|
| UC-04 | Duyệt và xem sản phẩm | Khách hàng | FR-03 | Tóm tắt (Bảng 3.6) |
| UC-05 | Quản lý giỏ hàng | Khách hàng | FR-04 | Tóm tắt (Bảng 3.6) |
| UC-06 | Đặt hàng | Khách hàng | FR-05, FR-13 | Đầy đủ (Bảng 3.7) |
| UC-07 | Thanh toán đơn hàng | Khách hàng, Seller/Admin (POS); SePay là tác nhân phụ | FR-05 | Đầy đủ (Bảng 3.8) |
| UC-08 | Theo dõi đơn hàng của tôi | Khách hàng | FR-06 | Tóm tắt (Bảng 3.6) |
| UC-09 | Xem gợi ý sản phẩm đã xem gần đây | Khách hàng | FR-07 | Đầy đủ (Bảng 3.9) |
| UC-10 | Xem gợi ý sản phẩm thường mua cùng | Khách hàng | FR-08 | Đầy đủ (Bảng 3.10) |
| UC-11 | Đánh giá sản phẩm | Khách hàng | FR-15 | Đầy đủ (Bảng 3.11) |
| UC-12 | Quản lý danh mục sản phẩm | Admin; Seller (phạm vi hạn chế) | FR-09, FR-10 | Tóm tắt (Bảng 3.6) |
| UC-13 | Quản lý kho | Admin, Seller | FR-11 | Đầy đủ (Bảng 3.12) |
| UC-14 | Quản lý đơn hàng | Admin, Seller | FR-12, FR-13 | Đầy đủ (Bảng 3.13) |
| UC-15 | Quản lý khuyến mãi | Admin; Khách hàng (áp dụng) | FR-14 | Tóm tắt (Bảng 3.6) |

Ba use case UC-01 (Đăng ký tài khoản), UC-02 (Đăng nhập và đăng xuất) và UC-03 (Quản lý hồ sơ cá nhân) được trình bày ở Phụ lục A. Yêu cầu FR-16 về xác thực và phân quyền là yêu cầu dùng chung, được áp dụng cho mọi use case cần đăng nhập hoặc cần quyền Admin/Seller nên không mô hình hóa thành use case riêng.

Để sơ đồ rõ ràng, các use case được biểu diễn bằng hai sơ đồ: một cho khách hàng (UC-04 đến UC-11) và một cho Admin/Seller (UC-12 đến UC-15).

### 3.3.3. Sơ đồ use case của khách hàng

Sơ đồ trong Hình 3.2 mô tả các tương tác của khách hàng với hệ thống: duyệt sản phẩm, quản lý giỏ hàng, đặt hàng, thanh toán, theo dõi đơn, xem gợi ý và đánh giá sản phẩm.

- UC-09 (đã xem gần đây) được xử lý chủ yếu trên trình duyệt; UC-10 (thường mua cùng) được tính trên máy chủ từ dữ liệu đơn hàng. Hai use case gợi ý được tách riêng vì khác nguồn dữ liệu và nơi xử lý.
- SePay là tác nhân phụ của UC-07 (thanh toán QR).
- Các nghiệp vụ nội bộ như trừ tồn kho, cập nhật trạng thái đơn không được vẽ thành use case độc lập mà được mô tả trong đặc tả và sơ đồ tuần tự.

*[Chèn Hình 3.2 – xem mã PlantUML ở cuối file]*

**Hình 3.2.** Sơ đồ use case của khách hàng

### 3.3.4. Sơ đồ use case của Admin và Seller

Admin và Seller chịu trách nhiệm vận hành danh mục sản phẩm, kho, đơn hàng và khuyến mãi (UC-12 đến UC-15). Các use case lớn được phân rã thành chức năng cụ thể trong Hình 3.3; mọi chức năng đều yêu cầu đăng nhập và đúng quyền.

- UC-12.1, UC-12.2, UC-12.3 thuộc UC-12 (danh mục/thương hiệu, sản phẩm, biến thể).
- UC-13.1, UC-13.2 thuộc UC-13 (xem tồn kho, điều chỉnh tồn kho).
- UC-14.1, UC-14.2 thuộc UC-14 (xem đơn hàng, cập nhật trạng thái đơn); bán hàng tại quầy (POS) được xử lý trong cùng nhóm đơn hàng.
- UC-15.1, UC-15.2 thuộc UC-15 (cấu hình khuyến mãi; khách hàng chỉ áp dụng khi đủ điều kiện).
- Các thao tác thêm, xem, sửa, xóa không tách thành use case độc lập để tránh sơ đồ quá phức tạp.

*[Chèn Hình 3.3 – xem mã PlantUML ở cuối file]*

**Hình 3.3.** Sơ đồ use case của Admin và Seller

## 3.4. Đặc tả use case

### 3.4.1. Các use case chính (trình bày tóm tắt)

Năm use case dưới đây có luồng xử lý rõ ràng, ít ràng buộc nghiệp vụ phức tạp nên được trình bày ngắn gọn.

**Bảng 3.6.** Đặc tả tóm tắt các use case UC-04, UC-05, UC-08, UC-12 và UC-15

| Mã | Tên và tác nhân | Luồng chính | Ngoại lệ | Quy tắc chính |
|---|---|---|---|---|
| UC-04 | **Duyệt và xem sản phẩm** – Khách hàng (không cần đăng nhập). FR-03 | Khách chọn danh mục, tìm kiếm hoặc lọc → hệ thống hiển thị danh sách sản phẩm phù hợp → khách chọn một sản phẩm → hệ thống hiển thị chi tiết (thông số, biến thể, giá, hình ảnh, đánh giá, gợi ý). | Không có sản phẩm khớp bộ lọc: thông báo trống. Sản phẩm không tồn tại hoặc đã ẩn: thông báo không tìm thấy. Lỗi tải: thông báo và cho thử lại. | Chỉ hiển thị sản phẩm đang được phép bán. Khi xem chi tiết, sản phẩm được ghi vào lịch sử xem (UC-09). |
| UC-05 | **Quản lý giỏ hàng** – Khách hàng. FR-04 | Khách chọn biến thể và số lượng, thêm vào giỏ → hệ thống kiểm tra dữ liệu và cập nhật tạm tính → khách sửa số lượng, xóa dòng hoặc chuyển sang đặt hàng (UC-06). | Số lượng không hợp lệ hoặc vượt tồn: thông báo lỗi. Biến thể không còn bán: không cho thêm hoặc yêu cầu cập nhật giỏ. | Mỗi dòng giỏ gắn một biến thể sản phẩm. Tạm tính khớp số lượng và đơn giá áp dụng tại thời điểm xem. |
| UC-08 | **Theo dõi đơn hàng của tôi** – Khách hàng đã đăng nhập. FR-06, FR-16 | Khách mở danh sách đơn → hệ thống truy vấn các đơn gắn với số điện thoại trong hồ sơ của khách → khách chọn một đơn để xem chi tiết (sản phẩm, thanh toán, trạng thái). | Chưa có đơn: danh sách trống. Không tìm thấy đơn: thông báo không tìm thấy. | Khách chỉ xem danh sách đơn của mình. Chỉ xem, không làm đổi trạng thái đơn. Trạng thái đơn theo mục 3.5. |
| UC-12 | **Quản lý danh mục sản phẩm** – Admin; Seller (phạm vi hạn chế). FR-09, FR-10, FR-16 | Người dùng vào khu vực quản lý → hệ thống kiểm tra quyền → chọn nhóm (danh mục/thương hiệu, sản phẩm, biến thể) → thêm, xem, sửa hoặc xóa → hệ thống kiểm tra dữ liệu và lưu. | Không đủ quyền: từ chối. Thiếu trường bắt buộc hoặc liên kết không hợp lệ: không lưu. | Seller chỉ thao tác trong phạm vi được cấp. Biến thể phải thuộc sản phẩm hợp lệ. Thông số "Mã model" và "Tương thích" của sản phẩm là dữ liệu đầu vào của gợi ý phụ kiện (mục 3.6). |
| UC-15 | **Quản lý khuyến mãi** – Admin; Khách hàng (áp dụng). FR-14, FR-16 | Admin tạo hoặc cập nhật voucher, flash sale, phiếu mua hàng → khi đặt hàng, khách chọn khuyến mãi (nếu có) → hệ thống kiểm tra điều kiện và áp dụng giảm giá hợp lệ. | Mã hết hạn, hết lượt hoặc chưa đạt giá trị tối thiểu: không áp dụng. Giá flash sale đã đổi: yêu cầu tải lại giỏ hàng. | Giá trị giảm được chốt vào đơn tại thời điểm đặt hàng. Chỉ Admin được cấu hình khuyến mãi. |

### 3.4.2. Các use case cốt lõi (đặc tả đầy đủ)

Các use case dưới đây có nghiệp vụ phức tạp, ảnh hưởng nhiều dữ liệu, có tương tác với dịch vụ ngoài (SePay) hoặc là phần chính của hệ thống gợi ý, nên được đặc tả đầy đủ làm cơ sở cho sơ đồ tuần tự, thiết kế dữ liệu và kiểm thử.

#### 3.4.2.1. Đặc tả UC-06: Đặt hàng

**Bảng 3.7.** Đặc tả UC-06: Đặt hàng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-06 |
| Tên use case | Đặt hàng |
| Mục tiêu | Cho phép khách tạo đơn từ giỏ hàng với hình thức nhận hàng và thông tin hợp lệ. |
| Tác nhân chính | Khách hàng |
| Yêu cầu liên quan | FR-05, FR-13 |
| Kích hoạt | Khách chọn đặt hàng từ giỏ. |
| Tiền điều kiện | Giỏ có ít nhất một dòng hợp lệ. Khách không bắt buộc phải đăng nhập. |
| Hậu điều kiện | Đơn hàng được tạo và tồn kho được trừ theo biến thể; khách chuyển sang thanh toán (UC-07) hoặc trang xác nhận. |

**Luồng chính**

1. Khách mở giỏ và chọn đặt hàng.
2. Hệ thống hiển thị biểu mẫu thông tin nhận hàng (giao tận nơi hoặc nhận tại cửa hàng) và các phương thức thanh toán được phép.
3. Khách nhập họ tên, số điện thoại, địa chỉ hoặc cửa hàng nhận, chọn phương thức thanh toán và khuyến mãi (nếu có).
4. Khách xác nhận đặt hàng.
5. Hệ thống kiểm tra dữ liệu, giá hiện hành của từng sản phẩm (kể cả giá flash sale), tồn kho và ràng buộc giữa hình thức nhận hàng với phương thức thanh toán.
6. Hệ thống tạo đơn và các dòng đơn, ghi nhận kênh bán (trực tuyến) và trạng thái ban đầu của đơn (xem mục 3.5.2).
7. Hệ thống trừ tồn kho của các biến thể trong đơn và ghi nhật ký kho.
8. Hệ thống trả mã đơn; giao diện chuyển khách sang bước thanh toán QR hoặc trang xác nhận đơn.

**Luồng thay thế / ngoại lệ**

- A1: Giỏ trống → không tạo đơn.
- A2: Biến thể hết hàng hoặc không đủ số lượng → thông báo, yêu cầu chỉnh lại giỏ.
- A3: Giá trong giỏ khác giá hiện hành (ví dụ flash sale đã kết thúc) → từ chối và yêu cầu tải lại giỏ hàng.
- A4: Phương thức thanh toán không hợp lệ với hình thức nhận hàng → từ chối.
- A5: Số điện thoại đó còn một đơn thanh toán QR chưa thanh toán và chưa hết hạn → từ chối, yêu cầu thanh toán hoặc chờ đơn cũ hết hạn trước khi đặt đơn mới.
- A6: Lỗi lưu đơn hoặc tồn kho → thông báo chưa hoàn tất, không xác nhận đơn thành công.

**Quy tắc nghiệp vụ**

- BR-UC06-01: Mỗi dòng đơn gắn một biến thể và số lượng lớn hơn 0.
- BR-UC06-02: Không tạo đơn nếu tồn kho không đủ.
- BR-UC06-03: Giao tận nơi (SHIP) chỉ được thanh toán bằng QR chuyển khoản; nhận tại cửa hàng (STORE) được chọn QR chuyển khoản hoặc tiền mặt tại cửa hàng.
- BR-UC06-04: Đơn thanh toán QR có trạng thái ban đầu PENDING (chờ thanh toán); đơn thanh toán tiền mặt tại cửa hàng có trạng thái ban đầu PROCESSING (đang xử lý).
- BR-UC06-05: Đơn được định danh bằng mã đơn và số điện thoại khách cung cấp; khách đã đăng nhập xem lại đơn theo số điện thoại trong hồ sơ.

#### 3.4.2.2. Đặc tả UC-07: Thanh toán đơn hàng

**Bảng 3.8.** Đặc tả UC-07: Thanh toán đơn hàng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-07 |
| Tên use case | Thanh toán đơn hàng |
| Mục tiêu | Hoàn tất thanh toán đơn: QR chuyển khoản được xác nhận tự động qua SePay; tại quầy có thể thanh toán tiền mặt hoặc QR. |
| Tác nhân chính | Khách hàng (trực tuyến); Seller/Admin (bán tại quầy) |
| Tác nhân phụ | SePay |
| Yêu cầu liên quan | FR-05 |
| Kích hoạt | Sau khi tạo đơn thanh toán QR, hoặc khi nhân viên thu tiền tại quầy. |
| Tiền điều kiện | Đơn đã tồn tại và đang chờ thanh toán (PENDING), chưa hết hạn thanh toán. |
| Hậu điều kiện | Đơn được ghi nhận đã thanh toán và chuyển sang trạng thái đang xử lý (PROCESSING); hoặc bị hủy khi hết hạn. |

**Luồng chính – QR chuyển khoản (trực tuyến)**

1. Hệ thống hiển thị mã QR theo chuẩn VietQR với số tiền của đơn và nội dung chuyển khoản là mã đơn.
2. Khách quét mã và chuyển khoản.
3. Hệ thống xác nhận giao dịch theo hai cách bổ sung cho nhau: (a) khi giao diện kiểm tra trạng thái thanh toán, backend tra cứu danh sách giao dịch từ SePay; (b) SePay gửi thông báo (webhook) kèm khóa bí mật để backend xác thực.
4. Hệ thống đối soát nội dung chuyển khoản (mã đơn) và số tiền với đơn.
5. Nếu khớp, hệ thống ghi nhận thời điểm thanh toán và chuyển đơn từ PENDING sang PROCESSING.
6. Hệ thống hiển thị kết quả cho khách.

**Luồng chính – tiền mặt tại cửa hàng / tại quầy**

1. Nhân viên xác nhận khách trả tiền mặt (STORE_CASH).
2. Hệ thống ghi nhận phương thức thanh toán và xử lý đơn theo quy trình của hình thức bán tương ứng (mục 3.5).

**Luồng thay thế / ngoại lệ**

- A1: Quá 300 giây (5 phút) kể từ lúc tạo đơn mà chưa nhận được tiền → hệ thống hủy đơn (CANCELLED), hoàn lại tồn kho và ghi nhật ký kho với loại thay đổi `PAYMENT_TIMEOUT`.
- A2: Webhook thiếu hoặc sai khóa bí mật, hoặc sai số tiền/nội dung chuyển khoản → không ghi nhận đã thanh toán.
- A3: SePay không khả dụng → thông báo lỗi; đơn chưa được xác nhận thanh toán và vẫn còn thời hạn chờ.
- A4: Nhận thông báo trùng cho cùng một đơn → bỏ qua, không ghi nhận hai lần.

**Quy tắc nghiệp vụ**

- BR-UC07-01: Khóa và bí mật SePay chỉ lưu phía máy chủ.
- BR-UC07-02: Chỉ ghi nhận "đã thanh toán" khi đối soát nội dung và số tiền thành công.
- BR-UC07-03: Một đơn không được ghi nhận thanh toán thành công hai lần.
- BR-UC07-04: Phương thức thanh toán phải phù hợp hình thức nhận hàng và kênh bán (BR-UC06-03).

#### 3.4.2.3. Đặc tả UC-09: Gợi ý sản phẩm đã xem gần đây

**Bảng 3.9.** Đặc tả UC-09: Gợi ý sản phẩm đã xem gần đây

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-09 |
| Tên use case | Gợi ý sản phẩm đã xem gần đây |
| Mục tiêu | Ghi nhận sản phẩm khách vừa xem và hiển thị danh sách các sản phẩm đã xem gần đây. |
| Tác nhân chính | Khách hàng |
| Yêu cầu liên quan | FR-07 |
| Kích hoạt | Khách mở trang chi tiết sản phẩm hoặc khu vực "đã xem gần đây". |
| Tiền điều kiện | Trình duyệt cho phép lưu trữ cục bộ (localStorage). Khách không bắt buộc đăng nhập. |
| Hậu điều kiện | Lịch sử xem được cập nhật và danh sách được hiển thị. |

**Luồng chính**

1. Khách xem trang chi tiết một sản phẩm.
2. Frontend ghi sản phẩm đó lên đầu danh sách lịch sử xem trên trình duyệt.
3. Frontend đọc danh sách đã xem (tối đa 12 sản phẩm), loại trừ sản phẩm đang xem.
4. Giao diện hiển thị danh sách "đã xem gần đây".
5. Khách có thể xóa một mục hoặc xóa toàn bộ lịch sử.

**Luồng thay thế / ngoại lệ**

- A1: Không dùng được localStorage → không ghi lịch sử, trang sản phẩm vẫn hoạt động bình thường.
- A2: Lịch sử rỗng → ẩn khu vực hiển thị hoặc hiển thị trạng thái trống.

**Quy tắc nghiệp vụ**

- BR-UC09-01: Lịch sử xem lưu trên trình duyệt, không lưu trên máy chủ; mỗi người xem (khách vãng lai hoặc tài khoản đăng nhập) có danh sách riêng.
- BR-UC09-02: Danh sách giới hạn 12 sản phẩm gần nhất; sản phẩm xem lại được đưa lên đầu danh sách và không bị lặp.
- BR-UC09-03: Khác với UC-10: UC-09 theo hành vi của từng người xem, UC-10 theo hành vi mua của cộng đồng khách hàng.

#### 3.4.2.4. Đặc tả UC-10: Gợi ý sản phẩm thường mua cùng

**Bảng 3.10.** Đặc tả UC-10: Gợi ý sản phẩm thường mua cùng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-10 |
| Tên use case | Gợi ý sản phẩm thường mua cùng |
| Mục tiêu | Gợi ý các sản phẩm thường xuất hiện cùng nhau trong đơn hàng khi khách xem một sản phẩm; bổ sung phụ kiện tương thích và sản phẩm tương tự khi cần. |
| Tác nhân chính | Khách hàng |
| Yêu cầu liên quan | FR-08 |
| Kích hoạt | Khách mở trang chi tiết sản phẩm. |
| Tiền điều kiện | Sản phẩm đang xem tồn tại và đang được bán. Khách không bắt buộc đăng nhập. |
| Hậu điều kiện | Trang chi tiết hiển thị các khối gợi ý có dữ liệu; khối không có dữ liệu được ẩn. |

**Luồng chính**

1. Khách mở trang chi tiết sản phẩm A.
2. Frontend gọi API gợi ý "thường mua cùng" với sản phẩm A.
3. Backend thống kê, trong các đơn hàng đã hoàn tất có chứa A, số đơn chứa đồng thời từng sản phẩm B khác (mục 3.6.3).
4. Backend loại các sản phẩm không được phép bán, sắp xếp theo số đơn giảm dần và trả danh sách.
5. Frontend gọi tiếp API phụ kiện tương thích và API sản phẩm tương tự, loại các sản phẩm đã xuất hiện ở khối trước.
6. Giao diện hiển thị ba khối theo thứ tự: thường mua cùng, phụ kiện tương thích, sản phẩm tương tự.

**Luồng thay thế / ngoại lệ**

- A1: Chưa có đơn hoàn tất nào chứa sản phẩm A cùng sản phẩm khác → khối "thường mua cùng" ẩn; hệ thống vẫn hiển thị phụ kiện tương thích và sản phẩm tương tự nếu có (cơ chế dự phòng, mục 3.6.5).
- A2: Sản phẩm không tồn tại → không gợi ý.
- A3: Một khối gợi ý lỗi truy vấn → khối đó bị ẩn; trang sản phẩm và các khối khác vẫn hoạt động.

**Quy tắc nghiệp vụ**

- BR-UC10-01: Nguồn dữ liệu "thường mua cùng" là các đơn hàng đã hoàn tất (COMPLETED); đơn đã hủy hoặc chưa hoàn tất không được tính.
- BR-UC10-02: Không gợi ý chính sản phẩm đang xem.
- BR-UC10-03: Chỉ gợi ý sản phẩm đang được phép hiển thị và bán.
- BR-UC10-04: Sắp xếp theo số đơn chứa đồng thời hai sản phẩm giảm dần; bằng nhau thì theo mã sản phẩm tăng dần để kết quả ổn định.
- BR-UC10-05: Một sản phẩm chỉ xuất hiện ở một khối; khối ưu tiên cao hơn được giữ.

#### 3.4.2.5. Đặc tả UC-11: Đánh giá sản phẩm

**Bảng 3.11.** Đặc tả UC-11: Đánh giá sản phẩm

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-11 |
| Tên use case | Đánh giá sản phẩm |
| Mục tiêu | Cho phép khách xem đánh giá của sản phẩm và gửi đánh giá sau khi đã mua. |
| Tác nhân chính | Khách hàng |
| Tác nhân liên quan | Seller (phản hồi đánh giá), Admin (ẩn/hiện đánh giá) |
| Yêu cầu liên quan | FR-15, FR-16 |
| Kích hoạt | Khách mở phần đánh giá trên trang sản phẩm hoặc gửi đánh giá. |
| Tiền điều kiện | Xem đánh giá: không cần đăng nhập. Gửi đánh giá: đã đăng nhập và đủ điều kiện (BR-UC11-02). |
| Hậu điều kiện | Đánh giá được lưu và hiển thị trên trang sản phẩm; điểm đánh giá trung bình được cập nhật. |

**Luồng chính**

1. Khách xem danh sách đánh giá và điểm trung bình của sản phẩm.
2. Khách đã đăng nhập chọn số sao (1 đến 5), nhập nhận xét và gửi.
3. Hệ thống kiểm tra khách đã mua sản phẩm trong đơn hàng hoàn tất, còn trong thời hạn đánh giá và chưa đánh giá sản phẩm này.
4. Hệ thống lưu đánh giá và hiển thị lại danh sách.
5. Seller có thể phản hồi đánh giá; Admin có thể ẩn hoặc hiện lại đánh giá không phù hợp.

**Luồng thay thế / ngoại lệ**

- A1: Chưa đăng nhập → yêu cầu đăng nhập để gửi đánh giá.
- A2: Chưa mua sản phẩm (không có đơn COMPLETED chứa sản phẩm) hoặc quá thời hạn đánh giá → từ chối.
- A3: Đã đánh giá sản phẩm này → từ chối.
- A4: Số sao ngoài khoảng 1–5 hoặc nội dung không hợp lệ → thông báo lỗi.

**Quy tắc nghiệp vụ**

- BR-UC11-01: Điểm đánh giá là số nguyên từ 1 đến 5.
- BR-UC11-02: Chỉ khách có sản phẩm trong đơn hàng ở trạng thái COMPLETED mới được đánh giá, trong vòng 7 ngày kể từ khi đơn hoàn tất.
- BR-UC11-03: Mỗi tài khoản chỉ có một đánh giá cho mỗi sản phẩm.
- BR-UC11-04: Đánh giá bị ẩn không hiển thị công khai và không tính vào điểm trung bình hiển thị.

#### 3.4.2.6. Đặc tả UC-13: Quản lý kho

**Bảng 3.12.** Đặc tả UC-13: Quản lý kho

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-13 |
| Tên use case | Quản lý kho |
| Mục tiêu | Cho phép xem tồn kho và điều chỉnh tồn có kiểm soát, kèm nhật ký. |
| Tác nhân chính | Admin, Seller |
| Yêu cầu liên quan | FR-11, FR-16 |
| Kích hoạt | Vào khu vực tồn kho hoặc thực hiện điều chỉnh. |
| Tiền điều kiện | Đã đăng nhập đúng quyền. |
| Hậu điều kiện | Tồn kho và nhật ký thay đổi được cập nhật nhất quán. |

**Luồng chính**

1. Người dùng xem danh sách tồn kho theo biến thể, có thể lọc các biến thể sắp hết hàng (còn từ 1 đến 5 sản phẩm).
2. Người dùng chọn một biến thể và nhập số lượng tồn mới (điều chỉnh tồn).
3. Hệ thống kiểm tra quyền, dữ liệu và ràng buộc số lượng.
4. Hệ thống cập nhật tồn và ghi một bản ghi vào nhật ký kho.
5. Hệ thống hiển thị kết quả mới.

**Luồng thay thế / ngoại lệ**

- A1: Không đủ quyền, số lượng không hợp lệ hoặc biến thể không tồn tại → từ chối.
- A2: Lỗi lưu → không xác nhận điều chỉnh thành công.

**Quy tắc nghiệp vụ**

- BR-UC13-01: Mọi thay đổi tồn đều có nhật ký với loại thay đổi: điều chỉnh thủ công (`ADJUST`), bán online (`SALE`), bán tại quầy (`POS_SALE`) và hoàn tồn do hết hạn thanh toán (`PAYMENT_TIMEOUT`).
- BR-UC13-02: Tồn kho không được âm.
- BR-UC13-03: Seller chỉ thao tác trong phạm vi được cấp.

#### 3.4.2.7. Đặc tả UC-14: Quản lý đơn hàng

**Bảng 3.13.** Đặc tả UC-14: Quản lý đơn hàng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-14 |
| Tên use case | Quản lý đơn hàng |
| Mục tiêu | Cho phép Admin/Seller xem đơn và cập nhật trạng thái theo quy trình của từng hình thức bán; hỗ trợ bán hàng tại quầy. |
| Tác nhân chính | Admin, Seller |
| Yêu cầu liên quan | FR-12, FR-13, FR-16 |
| Kích hoạt | Vào danh sách đơn hàng của khu vực quản trị hoặc Seller. |
| Tiền điều kiện | Đã đăng nhập đúng quyền. |
| Hậu điều kiện | Trạng thái đơn được cập nhật theo chuyển trạng thái hợp lệ. |

**Luồng chính**

1. Người dùng mở danh sách đơn, lọc theo trạng thái, hình thức nhận hàng hoặc từ khóa nếu cần.
2. Người dùng chọn một đơn để xem chi tiết.
3. Người dùng chọn trạng thái tiếp theo: bàn giao vận chuyển (SHIPPING), sẵn sàng nhận tại cửa hàng (READY_FOR_PICKUP), hoàn tất (COMPLETED) hoặc hủy đơn (CANCELLED).
4. Hệ thống kiểm tra chuyển trạng thái có hợp lệ theo mô hình trạng thái (mục 3.5) và lưu.
5. Nếu hoàn tất đơn, hệ thống cộng điểm tích lũy, cập nhật hạng thành viên và phát phiếu quà (nếu đủ điều kiện); nếu hủy đơn, hệ thống hoàn lại điểm đã dùng.
6. Hệ thống hiển thị trạng thái mới.

**Luồng thay thế / ngoại lệ**

- A1: Chuyển trạng thái không hợp lệ (ví dụ đơn đã COMPLETED hoặc CANCELLED, hoặc hủy đơn đang giao) → từ chối.
- A2: Đơn không tồn tại hoặc ngoài phạm vi của Seller → từ chối.

**Quy tắc nghiệp vụ**

- BR-UC14-01: Chỉ cho phép các chuyển trạng thái trong mô hình trạng thái đơn hàng (Bảng 3.16).
- BR-UC14-02: Đơn bán tại quầy (POS) được ghi nhận hoàn tất ngay khi tạo, không qua các bước trung gian.
- BR-UC14-03: Kênh bán (`sales_channel` gồm ONLINE, POS) dùng để phân tách doanh thu khi lọc và báo cáo.
- BR-UC14-04: Mọi thao tác quản lý đơn yêu cầu đúng quyền.

## 3.5. Mô hình trạng thái đơn hàng

Hệ thống hỗ trợ ba hình thức bán hàng: giao tận nơi, nhận tại cửa hàng và bán tại quầy. Mỗi hình thức có vòng đời đơn hàng khác nhau nên cần mô hình hóa riêng bằng sơ đồ trạng thái.

### 3.5.1. Phân loại đơn hàng

Mỗi đơn hàng được phân loại bởi ba thuộc tính: hình thức nhận hàng (`delivery_type`), phương thức thanh toán (`payment_method`) và kênh bán (`sales_channel`).

**Bảng 3.14.** Ba hình thức bán hàng và các thuộc tính của đơn

| Hình thức bán | `delivery_type` | `sales_channel` | Phương thức thanh toán được phép | Cách tạo đơn |
|---|---|---|---|---|
| Giao tận nơi | SHIP | ONLINE | QR chuyển khoản (`QR_TRANSFER`) | Khách đặt trên website |
| Nhận tại cửa hàng | STORE | ONLINE | QR chuyển khoản hoặc tiền mặt tại cửa hàng (`STORE_CASH`) | Khách đặt trên website, đến cửa hàng nhận |
| Bán tại quầy (POS) | STORE | POS | QR chuyển khoản hoặc tiền mặt (`STORE_CASH`) | Nhân viên lập đơn tại quầy |

### 3.5.2. Các trạng thái của đơn hàng

**Bảng 3.15.** Các trạng thái của đơn hàng

| Trạng thái | Ý nghĩa | Áp dụng cho |
|---|---|---|
| PENDING | Chờ thanh toán: đơn QR đã tạo nhưng chưa nhận được tiền. | SHIP, STORE (QR) |
| PROCESSING | Đang xử lý: đã thanh toán (QR) hoặc chọn tiền mặt tại cửa hàng; cửa hàng đang chuẩn bị hàng. | SHIP, STORE |
| SHIPPING | Đang giao: đã bàn giao cho đơn vị vận chuyển. | SHIP |
| READY_FOR_PICKUP | Sẵn sàng nhận: hàng đã chuẩn bị xong, chờ khách đến cửa hàng. | STORE |
| COMPLETED | Hoàn tất: khách đã nhận hàng; đơn được tính vào doanh thu, điểm tích lũy, đánh giá và gợi ý "thường mua cùng". | SHIP, STORE, POS |
| CANCELLED | Đã hủy: đơn bị hủy hoặc hết hạn thanh toán. | SHIP, STORE |

Trạng thái ban đầu của đơn khi tạo: đơn thanh toán QR bắt đầu ở PENDING; đơn thanh toán tiền mặt tại cửa hàng bắt đầu ở PROCESSING; đơn bán tại quầy được tạo ở trạng thái COMPLETED.

### 3.5.3. Sơ đồ trạng thái của đơn giao tận nơi (SHIP)

Đơn giao tận nơi chỉ thanh toán bằng QR nên luôn bắt đầu ở PENDING. Khi SePay xác nhận đã nhận tiền, đơn chuyển sang PROCESSING; cửa hàng bàn giao cho đơn vị vận chuyển (SHIPPING) và đơn hoàn tất khi giao thành công. Nếu quá 5 phút chưa thanh toán, đơn tự động bị hủy và hoàn tồn kho. Người bán cũng có thể hủy đơn khi đơn còn ở PENDING hoặc PROCESSING.

*[Chèn Hình 3.4 – xem mã PlantUML ở cuối file]*

**Hình 3.4.** Sơ đồ trạng thái đơn giao tận nơi (SHIP)

### 3.5.4. Sơ đồ trạng thái của đơn nhận tại cửa hàng (STORE)

Đơn nhận tại cửa hàng có hai cách bắt đầu: thanh toán QR (PENDING, sau khi thanh toán chuyển sang PROCESSING) hoặc chọn tiền mặt tại cửa hàng (vào thẳng PROCESSING). Khi hàng đã chuẩn bị xong, đơn chuyển sang READY_FOR_PICKUP; đơn hoàn tất khi khách đến nhận hàng và thanh toán (nếu chọn tiền mặt).

*[Chèn Hình 3.5 – xem mã PlantUML ở cuối file]*

**Hình 3.5.** Sơ đồ trạng thái đơn nhận tại cửa hàng (STORE)

### 3.5.5. Sơ đồ trạng thái của đơn bán tại quầy (POS)

Khách mua trực tiếp tại cửa hàng và thanh toán ngay, nên đơn bán tại quầy không có các bước chờ thanh toán, chuẩn bị hay giao hàng. Đơn được tạo ở trạng thái hoàn tất; tồn kho được trừ cùng lúc và nhật ký kho ghi loại thay đổi `POS_SALE`.

*[Chèn Hình 3.6 – xem mã PlantUML ở cuối file]*

**Hình 3.6.** Sơ đồ trạng thái đơn bán tại quầy (POS)

### 3.5.6. Quy tắc chuyển trạng thái

**Bảng 3.16.** Các chuyển trạng thái hợp lệ của đơn hàng

| Từ trạng thái | Sang trạng thái | Hình thức | Do ai / điều kiện |
|---|---|---|---|
| PENDING | PROCESSING | SHIP, STORE (QR) | Hệ thống, khi SePay xác nhận đã nhận đủ tiền |
| PENDING | CANCELLED | SHIP, STORE (QR) | Hệ thống khi quá 5 phút chưa thanh toán (hoàn tồn kho); hoặc người bán hủy |
| PROCESSING | SHIPPING | SHIP | Seller/Admin bàn giao vận chuyển |
| PROCESSING | READY_FOR_PICKUP | STORE | Seller/Admin báo hàng đã sẵn sàng |
| PROCESSING | CANCELLED | SHIP, STORE | Seller/Admin hủy đơn |
| SHIPPING | COMPLETED | SHIP | Seller/Admin xác nhận giao thành công |
| READY_FOR_PICKUP | COMPLETED | STORE | Seller/Admin xác nhận khách đã nhận hàng |

Hai trạng thái COMPLETED và CANCELLED là trạng thái cuối, không thể chuyển tiếp. Chỉ có thể hủy đơn khi đơn còn ở PENDING hoặc PROCESSING; đơn đang giao hoặc sẵn sàng nhận không được hủy. Quy tắc kiểm tra chuyển trạng thái được đặt trong lớp domain của phân hệ đơn hàng nên áp dụng thống nhất cho mọi thao tác cập nhật trạng thái.

## 3.6. Thiết kế hệ thống gợi ý sản phẩm

Gợi ý sản phẩm là chức năng cốt lõi của đề tài. Mục này trình bày dữ liệu đầu vào, công thức tính điểm, quy trình xử lý, cơ chế dự phòng và một ví dụ minh họa của từng thành phần gợi ý. Cơ sở lý thuyết của các phương pháp được trình bày ở mục 2.2.

### 3.6.1. Tổng quan các thành phần gợi ý

Hệ thống kết hợp bốn thành phần gợi ý. Mỗi thành phần trả lời một câu hỏi khác nhau của khách hàng và dùng một nguồn dữ liệu riêng.

**Bảng 3.17.** Bốn thành phần gợi ý của hệ thống

| Thành phần | Câu hỏi trả lời | Nguồn dữ liệu | Nơi xử lý | Cách xếp hạng |
|---|---|---|---|---|
| Đã xem gần đây | "Mình vừa xem những gì?" | Lịch sử xem trên trình duyệt | Frontend | Theo thời gian xem, mới nhất trước |
| Thường mua cùng | "Người khác mua sản phẩm này thường mua thêm gì?" | Đơn hàng đã hoàn tất | Backend, PostgreSQL | Theo số đơn chứa đồng thời hai sản phẩm |
| Phụ kiện tương thích | "Phụ kiện nào dùng được cho thiết bị này?" | Thông số sản phẩm (Mã model, Tương thích) | Backend | Khớp hoặc không khớp, không chấm điểm |
| Sản phẩm tương tự | "Còn sản phẩm nào cùng loại?" | Danh mục sản phẩm | Backend | Cùng danh mục |

Trên trang chi tiết sản phẩm, ba thành phần dựa trên sản phẩm đang xem hiển thị thành ba khối riêng theo thứ tự ưu tiên: thường mua cùng, phụ kiện tương thích, sản phẩm tương tự. Thành phần "đã xem gần đây" hiển thị riêng vì phụ thuộc vào người xem chứ không phụ thuộc vào sản phẩm đang xem.

### 3.6.2. Dữ liệu đầu vào

**Bảng 3.18.** Dữ liệu đầu vào của các thành phần gợi ý

| Thành phần | Dữ liệu đầu vào | Điều kiện lấy dữ liệu |
|---|---|---|
| Đã xem gần đây | Danh sách mã sản phẩm đã xem, lưu trong localStorage theo khóa `tgcn-recently-viewed:<người xem>` | Tối đa 12 sản phẩm gần nhất |
| Thường mua cùng | Bảng đơn hàng `shop_order` và dòng đơn `shop_order_item` (cột `order_id`, `product_id`); sản phẩm đang xem A | Chỉ đơn có `status = COMPLETED` |
| Phụ kiện tương thích | Thông số "Mã model" của sản phẩm đang xem; thông số "Tương thích" của các phụ kiện; slug và tên sản phẩm | Sản phẩm đang xem thuộc nhóm thiết bị (điện thoại, máy tính bảng, laptop, đồng hồ thông minh); chỉ xét sản phẩm phụ kiện đang được bán |
| Sản phẩm tương tự | Danh mục của sản phẩm đang xem | Sản phẩm cùng danh mục, đang được bán |

Dữ liệu "thường mua cùng" chỉ lấy từ đơn hàng đã hoàn tất vì đây là các giao dịch thật sự thành công; đơn bị hủy hoặc chưa nhận hàng không phản ánh nhu cầu mua cùng. Đây là hành vi mua thật (phản hồi ngầm), khác với đánh giá sao là phản hồi tường minh.

### 3.6.3. Gợi ý thường mua cùng

**Ý tưởng.** Nếu nhiều khách hàng đã mua sản phẩm A cùng với sản phẩm B trong cùng một đơn thì khi khách khác xem A, B là sản phẩm đáng gợi ý.

**Công thức tính điểm.** Với sản phẩm đang xem A và một sản phẩm ứng viên B, điểm của B được tính như sau:

```
Điểm(A, B) = số đơn hàng đã hoàn tất chứa đồng thời cả A và B
```

Trong truy vấn SQL, điểm này là `COUNT(DISTINCT order_id)` của các đơn chứa cả hai sản phẩm. Dùng `DISTINCT` để một đơn mua nhiều sản phẩm A hoặc B vẫn chỉ được tính một lần.

**Cách xếp hạng.** Các sản phẩm B được sắp xếp theo điểm giảm dần; nếu bằng điểm thì xếp theo mã sản phẩm tăng dần để kết quả ổn định giữa các lần gọi.

**Lý do chọn công thức đếm số đơn.** Với một sản phẩm A cố định, tổng số đơn chứa A là hằng số nên mọi cách chuẩn hóa theo A (ví dụ độ tin cậy – tỷ lệ đơn chứa A mà có cả B) đều cho thứ tự giống hệt việc đếm trực tiếp số đơn chứa cả A và B. Vì vậy hệ thống dùng số đếm để đơn giản mà vẫn đúng thứ tự xếp hạng.

**Quy trình xử lý.**

1. Nhận mã sản phẩm A và số lượng gợi ý tối đa `limit` (mặc định 8, tối đa 24).
2. Lấy các đơn hàng đã hoàn tất có chứa A.
3. Với mỗi sản phẩm B khác A xuất hiện trong các đơn đó, đếm số đơn chứa cả A và B.
4. Sắp xếp theo điểm giảm dần, hòa điểm thì theo mã sản phẩm tăng dần.
5. Lấy dư số ứng viên (tối đa 3 lần `limit`, không quá 72) để bù cho những sản phẩm sẽ bị loại ở bước sau.
6. Loại sản phẩm không còn được phép bán hoặc đang bị ẩn.
7. Giữ lại tối đa `limit` sản phẩm đầu tiên và trả kết quả.

### 3.6.4. Gợi ý phụ kiện tương thích

**Ý tưởng.** Phụ kiện như ốp lưng, kính cường lực, cáp sạc chỉ có ý nghĩa khi dùng được cho đúng thiết bị khách đang xem. Cách này không cần dữ liệu mua hàng nên gợi ý được ngay cả với sản phẩm mới chưa có đơn nào.

**Dữ liệu so khớp.** Mỗi sản phẩm được quy về một tập "khóa nhận dạng" dạng chữ thường, không dấu, nối bằng dấu gạch ngang:

- Khóa của thiết bị đang xem A: giá trị thông số "Mã model", slug sản phẩm và tên sản phẩm (cả bản gốc lẫn bản đã bỏ hậu tố dung lượng như `256gb`).
- Khóa của phụ kiện P: các giá trị trong thông số "Tương thích" (tách bằng dấu phẩy, chấm phẩy, gạch chéo hoặc gạch đứng).

**Quy tắc khớp.** Phụ kiện P được xem là tương thích với A khi tồn tại một khóa của A và một khóa của P thỏa mãn một trong hai điều kiện:

```
(1) hai khóa giống hệt nhau, hoặc
(2) khóa ngắn hơn có độ dài từ 8 ký tự trở lên và nằm trọn trong khóa dài hơn.
```

Điều kiện (2) cho phép khớp khi tên có hậu tố khác nhau, ví dụ phụ kiện ghi "iPhone 16 Pro" khớp với thiết bị tên "iPhone 16 Pro 256GB". Ngưỡng 8 ký tự tránh khớp nhầm các khóa quá ngắn.

**Không dùng điểm số.** Mối quan hệ "dùng được cho thiết bị này" chỉ có hai giá trị: khớp hoặc không khớp, nên thành phần này không xếp hạng theo điểm; các phụ kiện khớp được lấy theo thứ tự trong danh mục.

**Quy trình xử lý.**

1. Nhận sản phẩm A; nếu A không thuộc nhóm thiết bị (điện thoại, máy tính bảng, laptop, đồng hồ thông minh) thì trả danh sách rỗng.
2. Tạo tập khóa của A.
3. Duyệt các sản phẩm phụ kiện đang được bán, tạo tập khóa từ thông số "Tương thích" của từng phụ kiện.
4. Giữ các phụ kiện khớp với A theo quy tắc trên.
5. Cắt theo `limit` và trả kết quả.

### 3.6.5. Gợi ý sản phẩm tương tự và cơ chế dự phòng

**Sản phẩm tương tự.** Hệ thống lấy các sản phẩm cùng danh mục với sản phẩm đang xem, loại chính sản phẩm đó và các sản phẩm không được bán. Đây là lớp gợi ý đơn giản nhất nhưng luôn có kết quả nếu danh mục còn sản phẩm khác.

**Cơ chế dự phòng.** Mỗi thành phần chỉ hiệu quả khi có đủ dữ liệu của riêng nó:

- "Thường mua cùng" cần có đơn hàng hoàn tất; khi cửa hàng mới vận hành hoặc sản phẩm mới ra mắt thì chưa có dữ liệu (vấn đề khởi đầu lạnh).
- "Phụ kiện tương thích" cần thông số "Mã model"/"Tương thích" được khai báo đúng.
- "Sản phẩm tương tự" chỉ cần cùng danh mục.

Vì vậy hệ thống xếp ba thành phần thành ba khối độc lập theo thứ tự ưu tiên và áp dụng các quy tắc:

1. Hiển thị lần lượt: thường mua cùng → phụ kiện tương thích → sản phẩm tương tự.
2. Khối nào không có kết quả thì được ẩn; các khối còn lại vẫn hiển thị. Nhờ đó khi thiếu dữ liệu mua hàng, khách vẫn thấy phụ kiện tương thích và sản phẩm tương tự.
3. Sản phẩm đã xuất hiện ở khối trước không được lặp lại ở khối sau (loại trùng theo mã sản phẩm); mỗi khối tối đa 8 sản phẩm.
4. Lỗi hoặc thiếu dữ liệu của một khối không làm lỗi trang chi tiết sản phẩm; nếu cả ba khối rỗng thì không hiển thị khu vực gợi ý.

*[Chèn Hình 3.7 – xem mã PlantUML ở cuối file]*

**Hình 3.7.** Quy trình hiển thị gợi ý trên trang chi tiết sản phẩm

### 3.6.6. Ví dụ minh họa kết quả gợi ý

Ví dụ dưới đây dùng **số liệu giả định** để minh họa cách hệ thống tính và hiển thị gợi ý. Khách hàng đang xem sản phẩm A là "iPhone 16 Pro 256GB".

**Bước 1 – Thường mua cùng.** Giả sử trong các đơn hàng đã hoàn tất, số đơn chứa A cùng sản phẩm khác như sau:

**Bảng 3.19.** Ví dụ thống kê số đơn chứa đồng thời A và từng sản phẩm khác (số liệu minh họa)

| Sản phẩm B | Số đơn chứa cả A và B (điểm) | Xếp hạng |
|---|---|---|
| Ốp lưng MagSafe iPhone 16 Pro | 12 | 1 |
| Cáp sạc USB-C 1 m | 9 | 2 |
| Kính cường lực iPhone 16 Pro | 9 | 3 (hòa điểm với cáp sạc, xếp sau vì mã sản phẩm lớn hơn) |
| Tai nghe AirPods Pro | 4 | 4 |
| iPad Air | 1 | 5 |

Kết quả khối "Thường mua cùng" gồm năm sản phẩm theo thứ tự trên (giả sử đều đang được bán).

**Bước 2 – Phụ kiện tương thích.** Khóa của A gồm `iphone-16-pro-256gb` và `iphone-16-pro`. Hệ thống so với thông số "Tương thích" của các phụ kiện:

**Bảng 3.20.** Ví dụ so khớp phụ kiện tương thích (số liệu minh họa)

| Phụ kiện | Thông số "Tương thích" | Khóa phụ kiện | Kết quả khớp | Hiển thị ở khối 2 |
|---|---|---|---|---|
| Ốp lưng MagSafe iPhone 16 Pro | iPhone 16 Pro | `iphone-16-pro` | Khớp (giống hệt khóa `iphone-16-pro` của A) | Không (đã ở khối 1, bị loại trùng) |
| Sạc không dây MagSafe 25 W | iPhone 16 Pro, iPhone 16 | `iphone-16-pro`, `iphone-16` | Khớp | Có |
| Ốp lưng Galaxy S25 | Galaxy S25 | `galaxy-s25` | Không khớp | Không |

**Bước 3 – Sản phẩm tương tự.** Hệ thống lấy các điện thoại khác cùng danh mục, ví dụ "iPhone 16 Plus", "Samsung Galaxy S25 Ultra" và "Xiaomi 15", loại các sản phẩm đã hiển thị ở các khối trước.

**Kết quả hiển thị trên trang chi tiết.**

**Bảng 3.21.** Kết quả hiển thị cuối cùng của ví dụ minh họa

| Khối | Sản phẩm hiển thị |
|---|---|
| Thường mua cùng | Ốp lưng MagSafe iPhone 16 Pro; Cáp sạc USB-C 1 m; Kính cường lực iPhone 16 Pro; Tai nghe AirPods Pro; iPad Air |
| Phụ kiện tương thích | Sạc không dây MagSafe 25 W |
| Sản phẩm tương tự | iPhone 16 Plus; Samsung Galaxy S25 Ultra; Xiaomi 15 |

**Trường hợp thiếu dữ liệu.** Nếu A là sản phẩm mới chưa có đơn hàng hoàn tất nào thì khối "Thường mua cùng" bị ẩn; trang vẫn hiển thị khối phụ kiện tương thích và khối sản phẩm tương tự như trên, không bị trống và không báo lỗi.

### 3.6.7. Gợi ý đã xem gần đây

Thành phần này chạy hoàn toàn trên trình duyệt:

1. Khi khách mở trang chi tiết một sản phẩm, mã sản phẩm được đưa lên đầu danh sách lịch sử.
2. Nếu sản phẩm đã có trong danh sách thì được chuyển lên đầu, không bị lặp.
3. Danh sách chỉ giữ 12 sản phẩm mới nhất; các sản phẩm cũ hơn bị loại.
4. Khi hiển thị, sản phẩm đang xem được loại ra khỏi danh sách.
5. Khách có thể xóa từng mục hoặc xóa toàn bộ.

Danh sách được lưu theo từng người xem nên khách vãng lai và từng tài khoản có lịch sử riêng; thành phần này không dùng bảng nào trong PostgreSQL.

### 3.6.8. Hạn chế

- **Dữ liệu ít.** Công thức "thường mua cùng" chỉ đếm số đơn nên khi dữ liệu còn ít, một cặp sản phẩm chỉ xuất hiện trong một đơn vẫn có điểm và có thể là ngẫu nhiên. Hệ thống chưa đặt ngưỡng tối thiểu và chưa tính độ phổ biến của sản phẩm (ví dụ chỉ số lift).
- **Phụ thuộc dữ liệu khai báo.** Gợi ý phụ kiện phụ thuộc vào việc nhập đúng thông số "Mã model" và "Tương thích". Vì quy tắc cho phép khóa dài chứa khóa ngắn nên phụ kiện ghi "iPhone 16" có thể bị khớp với "iPhone 16 Pro"; cần khai báo thông số chính xác.
- **Chưa cá nhân hóa theo tài khoản.** Gợi ý "thường mua cùng" giống nhau cho mọi khách; lịch sử xem chỉ giữ ở từng trình duyệt, không đồng bộ giữa các thiết bị.
- **Chưa dùng đánh giá sao.** Điểm đánh giá của khách chưa được đưa vào việc xếp hạng gợi ý.

Các hạn chế này là hướng phát triển ở Chương 5.

## 3.7. Thiết kế xử lý nghiệp vụ

Trên cơ sở các use case cốt lõi, mục này trình bày các sơ đồ tuần tự mô tả trình tự tương tác giữa người dùng, giao diện web, backend, cơ sở dữ liệu và các dịch vụ bên ngoài. Các sơ đồ tập trung làm rõ luồng xử lý, kiểm tra dữ liệu, cập nhật trạng thái và kết quả trả về. Các nghiệp vụ được mô hình hóa gồm UC-06 Đặt hàng, UC-07 Thanh toán đơn hàng, UC-09 Gợi ý đã xem gần đây, UC-10 Gợi ý thường mua cùng và UC-14 Quản lý đơn hàng.

### 3.7.1. Sơ đồ tuần tự UC-06: Đặt hàng

Sau khi khách xác nhận thông tin nhận hàng và phương thức thanh toán, hệ thống kiểm tra tính hợp lệ của giỏ hàng (giá, biến thể), tồn kho, ràng buộc thanh toán theo hình thức nhận hàng và việc số điện thoại không còn đơn QR chưa thanh toán. Nếu hợp lệ, backend tạo đơn cùng các dòng đơn, trừ tồn kho, ghi nhận kênh bán, rồi trả mã đơn và trạng thái để giao diện chuyển sang thanh toán (UC-07) hoặc trang xác nhận. Trình tự được thể hiện trong Hình 3.8.

*[Chèn ảnh sơ đồ tuần tự UC-06]*

**Hình 3.8.** Sơ đồ tuần tự UC-06: Đặt hàng

Đơn chỉ được tạo sau khi các kiểm tra đầu vào và tồn kho thành công; việc trừ tồn gắn với tạo đơn trong cùng một giao dịch xử lý. Phương thức thanh toán được ghi trên đơn, còn xác nhận đã thanh toán QR thuộc UC-07.

### 3.7.2. Sơ đồ tuần tự UC-07: Thanh toán đơn hàng

Với thanh toán QR trực tuyến, hệ thống hiển thị mã VietQR theo số tiền và mã đơn; khách chuyển khoản; backend xác nhận giao dịch bằng cách tra cứu giao dịch từ SePay hoặc nhận webhook kèm khóa bí mật, đối soát mã đơn và số tiền rồi cập nhật trạng thái đơn. Nếu quá 5 phút chưa thanh toán, đơn bị hủy và tồn kho được hoàn lại. Trình tự được thể hiện trong Hình 3.9.

*[Chèn ảnh sơ đồ tuần tự UC-07 đã chỉnh]*

**Hình 3.9.** Sơ đồ tuần tự UC-07: Thanh toán đơn hàng

Việc cập nhật "đã thanh toán" chỉ xảy ra sau khi đối soát thành công; thông báo trùng được bỏ qua để không ghi nhận hai lần.

### 3.7.3. Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây

Phần lớn xử lý của UC-09 nằm ở frontend: lịch sử xem được lưu trên trình duyệt (localStorage), giới hạn 12 sản phẩm và cho phép xóa từng mục hoặc toàn bộ. UC-09 thực hiện được khi chưa đăng nhập. Trình tự được thể hiện trong Hình 3.10.

*[Chèn ảnh sơ đồ tuần tự UC-09]*

**Hình 3.10.** Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây

Backend chủ yếu phục vụ việc tải thông tin sản phẩm để hiển thị; việc ghi, đọc lịch sử xem không lưu vào PostgreSQL. Đây là điểm khác biệt với UC-10.

### 3.7.4. Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng

Khi khách xem sản phẩm A, frontend gọi API "thường mua cùng"; backend thống kê số đơn hoàn tất chứa đồng thời A và từng sản phẩm khác, lọc sản phẩm còn bán, sắp xếp theo điểm rồi trả về. Song song, frontend gọi API phụ kiện tương thích và sản phẩm tương tự, loại trùng và hiển thị theo thứ tự ưu tiên. Trình tự được thể hiện trong Hình 3.11.

*[Chèn ảnh sơ đồ tuần tự UC-10 đã thêm nhánh dự phòng]*

**Hình 3.11.** Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng

Danh sách rỗng ở một khối không phải lỗi nghiệp vụ; nó cho biết chưa có đủ dữ liệu cho khối đó và hệ thống chuyển sang các khối dự phòng (mục 3.6.5).

### 3.7.5. Sơ đồ tuần tự UC-14: Quản lý đơn hàng

Admin/Seller xem danh sách đơn, mở chi tiết và cập nhật trạng thái theo mô hình trạng thái ở mục 3.5. Hệ thống kiểm tra JWT, phân quyền và chỉ cho phép các chuyển trạng thái hợp lệ; khi hoàn tất đơn, hệ thống cộng điểm tích lũy và phát phiếu quà (nếu đủ điều kiện), khi hủy đơn hệ thống hoàn lại điểm đã dùng. Trình tự được thể hiện trong Hình 3.12.

*[Chèn ảnh sơ đồ tuần tự UC-14]*

**Hình 3.12.** Sơ đồ tuần tự UC-14: Quản lý đơn hàng

Nếu chuyển trạng thái không hợp lệ hoặc đơn không thuộc phạm vi của Seller, hệ thống từ chối và không cập nhật trạng thái.

## 3.8. Thiết kế cơ sở dữ liệu

Cơ sở dữ liệu sử dụng mô hình quan hệ trên PostgreSQL, gồm các nhóm dữ liệu: tài khoản và hồ sơ theo vai trò, catalog sản phẩm, tồn kho, đơn hàng và thanh toán, khuyến mãi và đánh giá. Backend dùng Spring Data JPA để ánh xạ thực thể lưu trữ với bảng (trong kiến trúc hexagonal, JPA entity nằm ở persistence adapter).

Về hệ thống gợi ý: thành phần "đã xem gần đây" không cần bảng riêng vì lưu ở trình duyệt; các thành phần còn lại tận dụng bảng đã có (`shop_order`, `shop_order_item`, `product`, `product_spec`, `category`). Nguồn dữ liệu của từng thành phần được nêu ở Bảng 3.18.

### 3.8.1. Nguyên tắc thiết kế cơ sở dữ liệu

- Mỗi thực thể có một khóa chính định danh duy nhất; quan hệ giữa các thực thể được ràng buộc bằng khóa ngoại khi phù hợp.
- Dữ liệu gắn người dùng (hồ sơ, đánh giá) truy vết được về `account` để kiểm tra quyền sở hữu; đơn hàng gắn với khách qua số điện thoại.
- Tồn kho gắn với biến thể bán được (`product_variant`), không gắn ở mức sản phẩm chung.
- Ràng buộc duy nhất áp dụng cho dữ liệu không được trùng (ví dụ `account.email`, `product.slug`, `shop_order.code`, cặp biến thể theo sản phẩm – dung lượng – màu).
- Các bảng nghiệp vụ có trường thời gian như `created_at`, `completed_at` (khi có) để theo dõi lịch sử và báo cáo.
- Chỉ mục được tạo cho các truy vấn thường dùng (ví dụ nhật ký kho theo biến thể và thời gian, đánh giá theo sản phẩm và thời gian).
- Trạng thái đơn, hình thức nhận hàng, phương thức thanh toán và kênh bán được lưu bằng giá trị liệt kê có kiểm soát (`status`, `delivery_type`, `payment_method`, `sales_channel`).

Thiết kế này bảo đảm dữ liệu bán hàng nhất quán, đồng thời hỗ trợ mở rộng catalog, kênh bán và các thuật toán gợi ý dựa trên lịch sử đơn hàng.

### 3.8.2. Thiết kế dữ liệu tài khoản và hồ sơ theo vai trò

Nhóm dữ liệu này quản lý danh tính đăng nhập và hồ sơ gắn với từng vai trò. Mọi thao tác cần xác thực dựa trên `account`; mật khẩu chỉ lưu dạng băm.

**Bảng 3.22.** Thiết kế dữ liệu tài khoản và hồ sơ theo vai trò

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| `account` | id, email, password_hash, full_name, role, enabled, created_at | Tài khoản đăng nhập (ADMIN / SELLER / CUSTOMER). `email` là duy nhất. |
| `customer` | id, account_id, phone | Hồ sơ khách hàng, quan hệ 1–1 với `account`. |
| `seller` | id, account_id, shop_name | Hồ sơ shop/Seller, quan hệ 1–1 với tài khoản chủ shop. |
| `seller_staff` | id, seller_id, account_id, staff_role, employee_code | Nhân viên thuộc một shop; cặp shop – tài khoản là duy nhất. |
| `register_otp` | email, phone, full_name, password_hash, code_hash, expires_at, attempt_count | Lưu thách thức OTP khi đăng ký hoặc xác minh tài khoản. |

Vai trò (`role`) quyết định phạm vi API được phép gọi. Seller và Admin không dùng chung hồ sơ với Customer; việc tách bảng hồ sơ giúp mở rộng thuộc tính theo vai trò mà không làm phình bảng `account`.

### 3.8.3. Thiết kế dữ liệu catalog sản phẩm

Nhóm dữ liệu này lưu danh mục, sản phẩm, thông số kỹ thuật và biến thể bán hàng. Đây là nguồn dữ liệu chính của UC-04 (duyệt sản phẩm), UC-12 (quản lý danh mục sản phẩm) và của gợi ý phụ kiện tương thích, sản phẩm tương tự.

**Bảng 3.23.** Mô tả các thực thể dữ liệu catalog

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| `category` | id, slug, label | Danh mục sản phẩm; `slug` duy nhất. |
| `product` | id, slug, name, category_id, seller_id, price, original_price, image, short_description, status, created_at | Sản phẩm thuộc một danh mục và một shop; `status` gồm ACTIVE / HIDDEN. |
| `product_spec` | id, product_id, label, value, sort_order | Các dòng thông số kỹ thuật của sản phẩm, trong đó có "Mã model" và "Tương thích" dùng cho gợi ý phụ kiện; xóa sản phẩm có thể cascade xóa thông số. |
| `product_variant` | id, product_id, storage, color, color_name, stock, unit_price | Biến thể bán được (dung lượng, màu…); tồn kho nằm ở biến thể. Cặp (product_id, storage, color) là duy nhất. |
| `product_review` | id, product_id, account_id, author_name, rating, comment, created_at | Đánh giá sản phẩm; mỗi tài khoản chỉ một đánh giá cho một sản phẩm. |

Quan hệ `product` – `product_variant` là một – nhiều: một sản phẩm có nhiều biến thể, mỗi biến thể thuộc một sản phẩm. Gợi ý "thường mua cùng" thống kê theo sản phẩm (`product_id`) xuất hiện cùng nhau trong đơn.

### 3.8.4. Thiết kế dữ liệu tồn kho và nhật ký điều chỉnh

Nhóm dữ liệu này phục vụ UC-13: theo dõi tồn theo biến thể và ghi nhận mọi thay đổi tồn có kiểm soát.

**Bảng 3.24.** Mô tả các thực thể dữ liệu tồn kho

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| `product_variant` | stock, unit_price, … | Nguồn sự thật về số lượng tồn hiện tại. |
| `inventory_stock_log` | variant_id, seller_id, actor_email, change_type, quantity_delta, stock_before, stock_after, reference_code, note, created_at | Nhật ký thay đổi tồn; có chỉ mục theo `variant_id`, `created_at`. |

Mỗi lần điều chỉnh thủ công, bán hàng (trực tuyến hoặc tại quầy) hoặc hoàn tồn do hết hạn thanh toán đều được phản ánh nhất quán giữa `product_variant.stock` và bản ghi `inventory_stock_log`. Trường `reference_code` thường gắn mã đơn để truy vết. Ngưỡng "sắp hết hàng" phục vụ cảnh báo trên giao diện được quy ước ở tầng nghiệp vụ là tồn từ 1 đến 5.

### 3.8.5. Thiết kế dữ liệu đơn hàng và thanh toán

Nhóm dữ liệu đơn hàng là trung tâm của UC-06, UC-07, UC-08 và UC-14, đồng thời là nguồn dữ liệu của gợi ý "thường mua cùng". Thanh toán QR được tích hợp với SePay; phương thức thanh toán và trạng thái đơn được lưu trên bảng đơn.

**Bảng 3.25.** Mô tả các thực thể dữ liệu đơn hàng và thanh toán

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| `shop_order` | id, code, status, delivery_type, payment_method, sales_channel, thông tin khách và địa chỉ, voucher_code, subtotal, voucher_discount, points_discount, total, created_at, completed_at, sold_by_email | Một đơn hàng trực tuyến hoặc bán tại quầy. `code` duy nhất. |
| `shop_order_item` | id, order_id, product_id, product_slug, product_name, product_image, storage, color, quantity, unit_price, line_total | Dòng hàng của đơn; cascade theo đơn. |

Các giá trị quan trọng:

- `delivery_type`: SHIP (giao tận nơi), STORE (nhận tại cửa hàng).
- `payment_method`: `QR_TRANSFER` (QR chuyển khoản, xác nhận qua SePay) hoặc `STORE_CASH` (tiền mặt tại cửa hàng/quầy).
- `sales_channel`: ONLINE hoặc POS, dùng để phân kênh doanh thu; không dùng `sold_by_email` để phân kênh.
- Quan hệ `shop_order` – `shop_order_item` là một – nhiều. Để tính gợi ý "thường mua cùng", hệ thống tìm các đơn COMPLETED có chứa sản phẩm A, đếm các `product_id` khác cùng xuất hiện trong các đơn đó (mục 3.6.3).

Về SePay: thông tin bí mật tích hợp (API key, webhook secret…) được quản lý ở cấu hình phía máy chủ, không lộ trên frontend. Kết quả thanh toán QR được đối soát để cập nhật trạng thái đơn theo UC-07; client không ghi trực tiếp vào cơ sở dữ liệu.

### 3.8.6. Thiết kế dữ liệu khuyến mãi và chương trình liên quan

Nhóm dữ liệu này hỗ trợ UC-15 và các nghiệp vụ giảm giá, điểm thưởng khi đặt hàng.

**Bảng 3.26.** Mô tả các thực thể khuyến mãi và chương trình liên quan

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| `voucher` | code, title, discount_type, discount_value, max_discount, min_order_amount, total_quantity, remaining_quantity, starts_at, ends_at, active | Mã giảm giá; `code` duy nhất. |
| `flash_sale_slot` / `flash_sale_item` | khung giờ và sản phẩm flash sale | Quản lý đợt bán nhanh. |
| `gift_voucher_campaign` / `customer_gift_voucher` | chiến dịch và phiếu tặng khách | Phát phiếu quà theo chiến dịch. |
| `membership_tier` / `loyalty_settings` | hạng thành viên, cấu hình điểm | Phục vụ điểm thưởng và hạng khi đủ điều kiện. |
| `store` | thông tin cửa hàng nhận hàng | Hỗ trợ nhận tại cửa hàng và vận hành chi nhánh. |

Khi tạo đơn, các trường `voucher_code`, `voucher_discount`, `points_discount` trên `shop_order` lưu giá trị đã áp dụng tại thời điểm đặt, giúp bảo toàn lịch sử dù cấu hình voucher thay đổi sau này.

### 3.8.7. Sơ đồ thực thể – liên kết

Do số lượng thực thể lớn, sơ đồ thực thể – liên kết được tách thành các hình theo từng nhóm nghiệp vụ. Trong các sơ đồ, PK là khóa chính, FK là khóa ngoại và UQ là ràng buộc duy nhất.

#### 3.8.7.1. Nhóm tài khoản và hồ sơ theo vai trò

*[Chèn ảnh ERD]*

**Hình 3.13.** Sơ đồ thực thể – liên kết nhóm tài khoản và hồ sơ theo vai trò

Một `account` liên kết 1–1 với `customer` hoặc `seller` tùy vai trò. Một `seller` có thể có nhiều `seller_staff`. `register_otp` lưu thách thức xác minh khi đăng ký, không thay thế bảng tài khoản chính.

#### 3.8.7.2. Nhóm catalog sản phẩm

*[Chèn ảnh ERD]*

**Hình 3.14.** Sơ đồ thực thể – liên kết nhóm catalog sản phẩm

Một `category` có nhiều `product`. Mỗi `product` thuộc một seller (shop), có nhiều `product_spec` và nhiều `product_variant`. Tồn kho nằm ở biến thể, không nằm ở sản phẩm tổng. `product_review` liên kết sản phẩm với tài khoản; cặp (product_id, account_id) là duy nhất.

#### 3.8.7.3. Nhóm tồn kho và nhật ký điều chỉnh

*[Chèn ảnh ERD]*

**Hình 3.15.** Sơ đồ thực thể – liên kết nhóm tồn kho và nhật ký điều chỉnh

`product_variant.stock` là số tồn hiện tại. Mỗi thay đổi tồn (điều chỉnh tay, bán online, bán tại quầy, hoàn tồn do hết hạn thanh toán) được ghi vào `inventory_stock_log` với `stock_before`, `stock_after`, `change_type` và có thể kèm `reference_code` (ví dụ mã đơn).

#### 3.8.7.4. Nhóm đơn hàng và thanh toán

*[Chèn ảnh ERD]*

**Hình 3.16.** Sơ đồ thực thể – liên kết nhóm đơn hàng và thanh toán

Một `shop_order` có nhiều `shop_order_item`. Đơn lưu `payment_method`, `delivery_type`, `sales_channel` và các khoản tiền đã chốt tại thời điểm đặt. Dòng đơn lưu bản sao tên, ảnh, giá sản phẩm để bảo toàn lịch sử. Gợi ý "thường mua cùng" được suy ra từ các cặp sản phẩm xuất hiện cùng trong một `shop_order` thông qua `shop_order_item.product_id`; gợi ý "đã xem gần đây" không xuất hiện trên sơ đồ vì lưu ở trình duyệt.

#### 3.8.7.5. Nhóm khuyến mãi và chương trình liên quan

*[Chèn ảnh ERD]*

**Hình 3.17.** Sơ đồ thực thể – liên kết nhóm khuyến mãi và chương trình liên quan

`voucher` quản lý mã giảm giá theo số lượng và thời hạn. `flash_sale_slot` / `flash_sale_item` quản lý khung giờ và sản phẩm flash sale. `gift_voucher_campaign` / `customer_gift_voucher` quản lý chiến dịch phiếu tặng. Khi đặt hàng, giá trị đã áp dụng được ghi vào các trường giảm giá trên `shop_order`.

### 3.8.8. Ràng buộc toàn vẹn và bảo mật dữ liệu

Bên cạnh khóa chính và khóa ngoại, hệ thống áp dụng các ràng buộc để tránh trùng lặp, duy trì tính nhất quán và bảo vệ dữ liệu người dùng.

**Bảng 3.27.** Danh mục các ràng buộc toàn vẹn và bảo mật dữ liệu

| Nhóm ràng buộc | Cách áp dụng |
|---|---|
| Tài khoản | `account.email` là duy nhất; mật khẩu chỉ lưu `password_hash` (bcrypt). |
| Hồ sơ vai trò | `customer.account_id`, `seller.account_id` là duy nhất (1–1 với `account`). |
| Catalog | `category.slug`, `product.slug` duy nhất; biến thể UQ(product_id, storage, color). |
| Đánh giá | UQ(product_id, account_id): mỗi tài khoản một đánh giá cho một sản phẩm; `rating` trong khoảng 1–5. |
| Đơn hàng | `shop_order.code` duy nhất; tổng tiền và các khoản giảm giá được chốt khi tạo đơn. |
| Thanh toán | SHIP chỉ nhận `QR_TRANSFER`; STORE và POS cho phép `QR_TRANSFER` hoặc `STORE_CASH`; kiểm tra ở tầng nghiệp vụ. |
| Kênh bán | `sales_channel` thuộc {ONLINE, POS}; không dùng `sold_by_email` để phân kênh doanh thu. |
| Tồn kho | Mọi thay đổi tồn có nhật ký; không để tồn âm (kiểm tra ở tầng nghiệp vụ). |
| Quyền sở hữu | Khách chỉ xem dữ liệu thuộc mình; Seller thao tác trong phạm vi shop; Admin có quyền quản trị. |
| Dữ liệu quản trị | Tạo, sửa, xóa catalog, kho, đơn, khuyến mãi yêu cầu JWT hợp lệ và đúng vai trò. |
| Gợi ý đã xem gần đây | Lịch sử lưu ở trình duyệt, không lưu máy chủ (mục 3.6.7). |
| Gợi ý thường mua cùng | Chỉ dùng đơn hàng COMPLETED; không trả sản phẩm đang xem; lọc sản phẩm đang bán (mục 3.6.3). |
| Bí mật tích hợp | Khóa cơ sở dữ liệu, JWT secret, cấu hình SePay chỉ lưu phía máy chủ. |

Một số quy tắc liên quan nhiều bảng hoặc phụ thuộc ngữ cảnh được kiểm tra ở tầng use case thay vì chỉ dựa vào cơ sở dữ liệu. Ví dụ: chuyển trạng thái đơn phải đúng mô hình trạng thái theo `delivery_type`; webhook SePay phải xác thực khóa bí mật và đối soát số tiền, mã đơn trước khi ghi nhận "đã thanh toán"; tạo đơn chỉ thành công khi tồn kho biến thể đủ số lượng.

Dữ liệu cá nhân và danh sách đơn của khách chỉ được truy xuất sau khi xác thực (trừ các API catalog và gợi ý công khai). Frontend không truy cập trực tiếp PostgreSQL; mọi thao tác đi qua backend.

# ===== KẾT THÚC CHƯƠNG 3 =====

---

# PHỤ LỤC A – CÁC USE CASE HỖ TRỢ (copy sang phần Phụ lục của Word)

## A.1. Đặc tả UC-01: Đăng ký tài khoản

**Bảng PL.1.** Đặc tả use case UC-01: Đăng ký tài khoản

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-01 |
| Tên use case | Đăng ký tài khoản |
| Mục tiêu | Cho phép khách tạo tài khoản mới để sử dụng hệ thống. |
| Tác nhân chính | Khách hàng |
| Yêu cầu liên quan | FR-01 |
| Kích hoạt | Khách chọn chức năng đăng ký tài khoản. |
| Tiền điều kiện | Khách chưa đăng nhập và có kết nối đến hệ thống. |
| Hậu điều kiện | Tài khoản mới được tạo sau khi xác minh theo quy trình của hệ thống; người dùng có thể đăng nhập. |

**Luồng chính**

1. Khách truy cập trang đăng ký.
2. Hệ thống hiển thị biểu mẫu đăng ký.
3. Khách nhập thông tin (họ tên, email, số điện thoại, mật khẩu).
4. Khách gửi biểu mẫu.
5. Hệ thống kiểm tra dữ liệu đầu vào.
6. Hệ thống kiểm tra email đã tồn tại hay chưa.
7. Hệ thống gửi mã OTP xác minh; khách nhập mã để hoàn tất.
8. Hệ thống tạo tài khoản, lưu mật khẩu dạng băm (bcrypt) và gán vai trò khách hàng.
9. Hệ thống cho phép khách đăng nhập.

**Luồng thay thế / ngoại lệ**

- Trường bắt buộc không hợp lệ → thông báo lỗi, yêu cầu nhập lại.
- Email đã tồn tại → không tạo tài khoản mới.
- Mã OTP sai hoặc hết hạn → không hoàn tất đăng ký.

**Quy tắc nghiệp vụ**

- Mỗi email chỉ gắn một tài khoản.
- Mật khẩu không lưu dạng văn bản gốc.

> Lưu ý: bước 7 (OTP) dựa trên bảng `register_otp` trong thiết kế dữ liệu. Nếu bản Word cũ của bạn không có OTP, hãy kiểm tra lại với màn hình đăng ký thực tế trước khi giữ bước này.

## A.2. Đặc tả UC-02: Đăng nhập và đăng xuất

**Bảng PL.2.** Đặc tả use case UC-02: Đăng nhập và đăng xuất

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-02 |
| Tên use case | Đăng nhập và đăng xuất |
| Mục tiêu | Xác thực người dùng để truy cập đúng quyền; kết thúc phiên khi đăng xuất. |
| Tác nhân chính | Khách hàng, Seller, Admin |
| Yêu cầu liên quan | FR-01, FR-16 |
| Kích hoạt | Chọn đăng nhập hoặc đăng xuất. |
| Tiền điều kiện | Đăng nhập: đã có tài khoản hợp lệ. |
| Hậu điều kiện | Đăng nhập thành công: có phiên xác thực hợp lệ. Đăng xuất: phiên bị xóa. |

**Luồng chính – đăng nhập**

1. Người dùng mở trang đăng nhập.
2. Nhập email, mật khẩu và gửi.
3. Hệ thống tìm tài khoản, so khớp mật khẩu với giá trị băm.
4. Nếu hợp lệ, hệ thống tạo access token và refresh token (JWT), lưu trong cookie httpOnly và trả thông tin công khai của người dùng.
5. Chuyển người dùng tới khu vực phù hợp (cửa hàng, Seller hoặc Admin).

**Luồng chính – đăng xuất**

1. Người dùng chọn đăng xuất.
2. Hệ thống xóa thông tin xác thực.
3. Chuyển về trang chủ hoặc trang đăng nhập.

**Luồng thay thế / ngoại lệ**

- Sai email hoặc mật khẩu → thông báo đăng nhập không hợp lệ.
- Token hết hạn hoặc không hợp lệ → yêu cầu đăng nhập lại.
- Không đủ quyền quản trị/Seller → từ chối truy cập chức năng tương ứng.
- Quên mật khẩu → xác minh bằng mã OTP gửi qua email rồi đặt lại mật khẩu.

**Quy tắc nghiệp vụ**

- Không trả mật khẩu hoặc giá trị băm trong phản hồi.
- JWT xác định người dùng cho các API cần đăng nhập.
- Phân quyền được kiểm tra trước thao tác quản trị và bán hàng.

## A.3. Đặc tả UC-03: Quản lý hồ sơ cá nhân

**Bảng PL.3.** Đặc tả use case UC-03: Quản lý hồ sơ cá nhân

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-03 |
| Tên use case | Quản lý hồ sơ cá nhân |
| Mục tiêu | Cho phép xem và cập nhật một số thông tin hồ sơ theo vai trò. |
| Tác nhân chính | Khách hàng, Seller, Admin |
| Yêu cầu liên quan | FR-02 |
| Kích hoạt | Truy cập trang hồ sơ hoặc gửi cập nhật hồ sơ. |
| Tiền điều kiện | Đã đăng nhập hợp lệ. |
| Hậu điều kiện | Thông tin hồ sơ được cập nhật và hiển thị lại. |

**Luồng chính**

1. Người dùng mở trang hồ sơ.
2. Hệ thống hiển thị thông tin hiện tại.
3. Người dùng chỉnh sửa các trường được phép và gửi.
4. Hệ thống kiểm tra dữ liệu và quyền sở hữu.
5. Hệ thống lưu và trả thông tin mới nhất.

**Luồng thay thế / ngoại lệ**

- Dữ liệu không hợp lệ → không cập nhật.
- Thao tác trên hồ sơ không thuộc tài khoản → từ chối.

**Quy tắc nghiệp vụ**

- Chỉ được sửa hồ sơ thuộc tài khoản của mình.

## A.4. Sơ đồ tuần tự UC-08: Theo dõi đơn hàng của tôi

Khách hàng đã đăng nhập mở danh sách đơn; hệ thống xác thực phiên, chỉ trả về các đơn gắn với số điện thoại trong hồ sơ của khách, kèm trạng thái và thông tin thanh toán, nhận hàng cần thiết. Thao tác chỉ xem, không làm thay đổi trạng thái đơn.

*[Chèn ảnh sơ đồ tuần tự UC-08 (Hình 3.6 cũ)]*

**Hình PL.1.** Sơ đồ tuần tự UC-08: Theo dõi đơn hàng của tôi

---

# MÃ PLANTUML ĐỂ VẼ HÌNH (không copy vào báo cáo; dán vào plantuml.com hoặc extension PlantUML rồi xuất PNG)

## Hình 3.2 – Use case khách hàng

```plantuml
@startuml
left to right direction
skinparam shadowing false
skinparam packageStyle rectangle
actor "Khách hàng" as KH
actor "SePay" as SP

rectangle "Hệ thống thương mại điện tử" {
  usecase "UC-04 Duyệt và xem sản phẩm" as UC04
  usecase "UC-05 Quản lý giỏ hàng" as UC05
  usecase "UC-06 Đặt hàng" as UC06
  usecase "UC-07 Thanh toán đơn hàng" as UC07
  usecase "UC-08 Theo dõi đơn hàng của tôi" as UC08
  usecase "UC-09 Xem gợi ý đã xem gần đây" as UC09
  usecase "UC-10 Xem gợi ý thường mua cùng" as UC10
  usecase "UC-11 Đánh giá sản phẩm" as UC11
}

KH --> UC04
KH --> UC05
KH --> UC06
KH --> UC07
KH --> UC08
KH --> UC09
KH --> UC10
KH --> UC11
UC06 ..> UC07 : <<include>>
UC07 --> SP
UC04 ..> UC09 : <<extend>>
UC04 ..> UC10 : <<extend>>
@enduml
```

## Hình 3.3 – Use case Admin và Seller

```plantuml
@startuml
left to right direction
skinparam shadowing false
skinparam packageStyle rectangle
actor "Admin" as AD
actor "Seller" as SL

rectangle "Hệ thống thương mại điện tử" {
  usecase "UC-12 Quản lý danh mục sản phẩm" as UC12
  usecase "UC-12.1 Quản lý danh mục/thương hiệu" as UC121
  usecase "UC-12.2 Quản lý sản phẩm" as UC122
  usecase "UC-12.3 Quản lý biến thể" as UC123
  usecase "UC-13 Quản lý kho" as UC13
  usecase "UC-13.1 Xem tồn kho" as UC131
  usecase "UC-13.2 Điều chỉnh tồn kho" as UC132
  usecase "UC-14 Quản lý đơn hàng" as UC14
  usecase "UC-14.1 Xem đơn hàng" as UC141
  usecase "UC-14.2 Cập nhật trạng thái đơn" as UC142
  usecase "UC-15 Quản lý khuyến mãi" as UC15
  usecase "UC-15.1 Cấu hình khuyến mãi" as UC151
  usecase "UC-15.2 Áp dụng khuyến mãi" as UC152
}

AD --> UC12
AD --> UC13
AD --> UC14
AD --> UC15
SL --> UC12
SL --> UC13
SL --> UC14
UC12 <|-- UC121
UC12 <|-- UC122
UC12 <|-- UC123
UC13 <|-- UC131
UC13 <|-- UC132
UC14 <|-- UC141
UC14 <|-- UC142
UC15 <|-- UC151
UC15 <|-- UC152
@enduml
```

## Hình 3.4 – Trạng thái đơn giao tận nơi (SHIP)

```plantuml
@startuml
skinparam shadowing false
hide empty description
title Trạng thái đơn giao tận nơi (SHIP)

[*] --> PENDING : Khách đặt hàng\n(thanh toán QR)
PENDING --> PROCESSING : SePay xác nhận\nđã nhận tiền
PENDING --> CANCELLED : Quá 5 phút chưa thanh toán\n(hoàn tồn kho) hoặc người bán hủy
PROCESSING --> SHIPPING : Bàn giao\nvận chuyển
PROCESSING --> CANCELLED : Người bán hủy đơn
SHIPPING --> COMPLETED : Giao thành công
COMPLETED --> [*]
CANCELLED --> [*]
@enduml
```

## Hình 3.5 – Trạng thái đơn nhận tại cửa hàng (STORE)

```plantuml
@startuml
skinparam shadowing false
hide empty description
title Trạng thái đơn nhận tại cửa hàng (STORE)

[*] --> PENDING : Đặt hàng,\nthanh toán QR
[*] --> PROCESSING : Đặt hàng,\ntiền mặt tại cửa hàng
PENDING --> PROCESSING : SePay xác nhận\nđã nhận tiền
PENDING --> CANCELLED : Quá 5 phút chưa thanh toán\n(hoàn tồn kho) hoặc người bán hủy
PROCESSING --> READY_FOR_PICKUP : Hàng đã chuẩn bị xong
PROCESSING --> CANCELLED : Người bán hủy đơn
READY_FOR_PICKUP --> COMPLETED : Khách đã nhận hàng
COMPLETED --> [*]
CANCELLED --> [*]
@enduml
```

## Hình 3.6 – Trạng thái đơn bán tại quầy (POS)

```plantuml
@startuml
skinparam shadowing false
hide empty description
title Trạng thái đơn bán tại quầy (POS)

[*] --> COMPLETED : Nhân viên lập đơn tại quầy,\nkhách thanh toán ngay,\ntrừ tồn kho (POS_SALE)
COMPLETED --> [*]
@enduml
```

## Hình 3.7 – Quy trình hiển thị gợi ý

```plantuml
@startuml
skinparam shadowing false
title Quy trình hiển thị gợi ý trên trang chi tiết sản phẩm
start
:Khách mở trang chi tiết sản phẩm A;
:Gọi API "Thường mua cùng"\n(đơn COMPLETED, điểm = số đơn chứa A và B);
:Khối 1 = kết quả (tối đa 8);
:Gọi API "Phụ kiện tương thích"\n(khớp khóa Mã model / Tương thích);
:Khối 2 = kết quả, loại sản phẩm đã ở khối 1;
:Gọi API "Sản phẩm tương tự"\n(cùng danh mục);
:Khối 3 = kết quả, loại sản phẩm đã ở khối 1, 2;
if (Có ít nhất một khối có sản phẩm?) then (có)
  :Hiển thị các khối không rỗng\ntheo thứ tự ưu tiên;
else (không)
  :Ẩn khu vực gợi ý;
endif
stop
@enduml
```

---

# DANH SÁCH BẢNG / HÌNH MỚI CỦA CHƯƠNG 3 (để cập nhật Danh mục bảng, hình)

**Hình:** 3.1 Kiến trúc; 3.2 UC khách hàng; 3.3 UC Admin/Seller; 3.4 Trạng thái SHIP; 3.5 Trạng thái STORE; 3.6 Trạng thái POS; 3.7 Quy trình hiển thị gợi ý; 3.8 Tuần tự UC-06; 3.9 UC-07; 3.10 UC-09; 3.11 UC-10; 3.12 UC-14; 3.13–3.17 ERD (5 nhóm). Phụ lục: PL.1 Tuần tự UC-08.

**Bảng:** 3.1 Thành phần kiến trúc; 3.2 FR; 3.3 NFR; 3.4 Tác nhân; 3.5 Danh mục UC; 3.6 Đặc tả tóm tắt UC-04/05/08/12/15; 3.7 UC-06; 3.8 UC-07; 3.9 UC-09; 3.10 UC-10; 3.11 UC-11; 3.12 UC-13; 3.13 UC-14; 3.14 Ba hình thức bán; 3.15 Trạng thái đơn; 3.16 Chuyển trạng thái; 3.17 Bốn thành phần gợi ý; 3.18 Dữ liệu đầu vào gợi ý; 3.19 Ví dụ thống kê; 3.20 Ví dụ khớp phụ kiện; 3.21 Kết quả hiển thị; 3.22 Tài khoản; 3.23 Catalog; 3.24 Tồn kho; 3.25 Đơn hàng; 3.26 Khuyến mãi; 3.27 Ràng buộc. Phụ lục: PL.1–PL.3 (UC-01, 02, 03).
