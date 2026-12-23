> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file này bằng chế độ xem trước Markdown (Ctrl+Shift+V trong Cursor), rồi bôi đen từ tiêu đề "3.4. Đặc tả use case" đến hết mục 3.4.2.7 và copy. Khi dán vào Word, chọn "Giữ định dạng nguồn" (Keep Source Formatting) để giữ bảng và in đậm.
>
> Đánh số bảng trong mục này là Bảng 3.6 đến Bảng 3.17. Các mục 3.5 đến 3.8 đã đánh số tiếp nối (Bảng 3.18 đến 3.31), không cần đánh số lại.

---

## 3.4. Đặc tả use case

Mục này đặc tả các use case của hệ thống theo hai mức. Năm use case có luồng xử lý đơn giản, ít ràng buộc nghiệp vụ được trình bày tóm tắt ở mục 3.4.1. Bảy use case có nghiệp vụ phức tạp, ảnh hưởng nhiều dữ liệu, có tương tác với dịch vụ thanh toán SePay hoặc là thành phần cốt lõi của hệ thống gợi ý được đặc tả đầy đủ ở mục 3.4.2. Các đặc tả này là cơ sở để xây dựng sơ đồ tuần tự ở mục 3.7, thiết kế dữ liệu ở mục 3.8 và kiểm thử.

### 3.4.1. Các use case chính (đặc tả tóm tắt)

Năm use case dưới đây là các chức năng nền tảng của website. Mỗi use case được trình bày ngắn gọn theo các thành phần chính của đặc tả.

**Bảng 3.6.** Đặc tả tóm tắt use case UC-04: Duyệt và xem sản phẩm

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-04 |
| Tên use case | Duyệt và xem sản phẩm |
| Tác nhân chính | Khách hàng |
| Yêu cầu liên quan | FR-03 |
| Mục tiêu | Cho phép khách hàng tìm và xem thông tin chi tiết của sản phẩm để cân nhắc trước khi mua. |
| Tiền điều kiện | Khách truy cập được website. Use case không yêu cầu đăng nhập. |
| Hậu điều kiện | Thông tin sản phẩm được hiển thị. Use case không làm thay đổi dữ liệu nghiệp vụ. |
| Luồng chính | Khách chọn danh mục, nhập từ khóa hoặc chọn bộ lọc. Hệ thống hiển thị danh sách sản phẩm phù hợp. Khách chọn một sản phẩm. Hệ thống hiển thị trang chi tiết gồm thông số kỹ thuật, biến thể, giá, hình ảnh, đánh giá và các khối gợi ý. |
| Luồng thay thế | Không có sản phẩm phù hợp: hệ thống hiển thị thông báo trống. Sản phẩm không tồn tại hoặc đã ẩn: hệ thống hiển thị thông báo không tìm thấy. Lỗi tải dữ liệu: hệ thống hiển thị thông báo và cho phép tải lại. |
| Quy tắc nghiệp vụ | Chỉ hiển thị sản phẩm đang ở trạng thái hiển thị công khai (ACTIVE). Khi khách mở trang chi tiết, sản phẩm được ghi vào lịch sử xem trên trình duyệt (UC-09). |

**Bảng 3.7.** Đặc tả tóm tắt use case UC-05: Quản lý giỏ hàng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-05 |
| Tên use case | Quản lý giỏ hàng |
| Tác nhân chính | Khách hàng |
| Yêu cầu liên quan | FR-04 |
| Mục tiêu | Cho phép khách hàng gom các sản phẩm dự định mua, sửa số lượng và xem tạm tính trước khi đặt hàng. |
| Tiền điều kiện | Không yêu cầu đăng nhập. Giỏ hàng được lưu trên trình duyệt của khách. |
| Hậu điều kiện | Giỏ hàng phản ánh đúng các thay đổi của khách và tạm tính được cập nhật. |
| Luồng chính | Khách chọn biến thể (dung lượng, màu sắc) và số lượng rồi thêm vào giỏ. Hệ thống kiểm tra số lượng và tồn kho. Hệ thống cập nhật giỏ hàng và tính tạm tính. Khách có thể sửa số lượng, xóa dòng hoặc chuyển sang đặt hàng (UC-06). |
| Luồng thay thế | Số lượng không hợp lệ hoặc vượt tồn kho: hệ thống báo lỗi. Biến thể đã ngừng bán: hệ thống không cho thêm vào giỏ hoặc yêu cầu khách tải lại giỏ hàng. |
| Quy tắc nghiệp vụ | Mỗi dòng trong giỏ gắn với một biến thể sản phẩm. Tạm tính dựa trên giá hiển thị tại thời điểm xem; giá được kiểm tra lại khi đặt hàng. |

**Bảng 3.8.** Đặc tả tóm tắt use case UC-08: Theo dõi đơn hàng của tôi

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-08 |
| Tên use case | Theo dõi đơn hàng của tôi |
| Tác nhân chính | Khách hàng đã đăng nhập |
| Yêu cầu liên quan | FR-06, FR-16 |
| Mục tiêu | Cho phép khách hàng xem danh sách đơn hàng của mình và trạng thái từng đơn. |
| Tiền điều kiện | Khách đã đăng nhập và hồ sơ khách hàng có số điện thoại. |
| Hậu điều kiện | Danh sách đơn được hiển thị. Use case không làm thay đổi trạng thái đơn. |
| Luồng chính | Khách mở mục đơn hàng của tôi. Hệ thống lấy số điện thoại trong hồ sơ và truy vấn các đơn gắn với số điện thoại đó. Khách chọn một đơn để xem sản phẩm, hình thức nhận hàng, phương thức thanh toán và trạng thái. |
| Luồng thay thế | Chưa có đơn nào: hệ thống hiển thị danh sách trống. Hồ sơ chưa có số điện thoại: hệ thống không hiển thị đơn nào. |
| Quy tắc nghiệp vụ | Danh sách đơn chỉ gồm các đơn gắn với số điện thoại trong hồ sơ của khách đã đăng nhập. Trạng thái đơn tuân theo mô hình trạng thái ở mục 3.5. |

**Bảng 3.9.** Đặc tả tóm tắt use case UC-12: Quản lý danh mục sản phẩm

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-12 |
| Tên use case | Quản lý danh mục sản phẩm |
| Tác nhân chính | Admin; Seller (trong phạm vi được cấp) |
| Yêu cầu liên quan | FR-09, FR-10, FR-16 |
| Mục tiêu | Duy trì danh mục, thương hiệu, sản phẩm và biến thể bán hàng. |
| Tiền điều kiện | Người dùng đã đăng nhập với quyền Admin hoặc Seller. |
| Hậu điều kiện | Dữ liệu danh mục, sản phẩm hoặc biến thể được thêm, cập nhật hoặc xóa. |
| Luồng chính | Người dùng mở khu vực quản lý sản phẩm. Hệ thống kiểm tra quyền. Người dùng chọn nhóm cần quản lý: danh mục và thương hiệu, sản phẩm hoặc biến thể. Người dùng thêm, sửa hoặc xóa dữ liệu. Hệ thống kiểm tra dữ liệu và các liên kết rồi lưu kết quả. |
| Luồng thay thế | Không đủ quyền: hệ thống từ chối thao tác. Thiếu trường bắt buộc hoặc liên kết không hợp lệ: hệ thống không lưu và thông báo lỗi. |
| Quy tắc nghiệp vụ | Seller chỉ thao tác trên sản phẩm của shop mình. Biến thể phải thuộc một sản phẩm hợp lệ. Thông số "Mã model" và "Tương thích" của sản phẩm là dữ liệu đầu vào cho gợi ý phụ kiện tương thích (mục 3.6). |

**Bảng 3.10.** Đặc tả tóm tắt use case UC-15: Quản lý khuyến mãi

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-15 |
| Tên use case | Quản lý khuyến mãi |
| Tác nhân chính | Admin (cấu hình); Khách hàng (áp dụng) |
| Yêu cầu liên quan | FR-14, FR-16 |
| Mục tiêu | Admin cấu hình các chương trình khuyến mãi; khách hàng áp dụng khi đặt hàng nếu đủ điều kiện. |
| Tiền điều kiện | Admin đã đăng nhập đúng quyền. Khách hàng có giỏ hàng hợp lệ khi áp dụng. |
| Hậu điều kiện | Cấu hình khuyến mãi được lưu. Khi áp dụng hợp lệ, số tiền giảm được ghi vào đơn hàng. |
| Luồng chính | Admin tạo hoặc cập nhật voucher, flash sale hoặc phiếu mua hàng. Khi đặt hàng, khách nhập mã voucher hoặc chọn dùng điểm tích lũy nếu có. Hệ thống kiểm tra điều kiện (thời hạn, số lượt còn lại, giá trị đơn tối thiểu, sản phẩm thuộc flash sale) và tính số tiền giảm. |
| Luồng thay thế | Mã hết hạn, hết lượt hoặc không đủ điều kiện: hệ thống không áp dụng và thông báo lý do. Giá flash sale đã thay đổi: hệ thống yêu cầu khách tải lại giỏ hàng. |
| Quy tắc nghiệp vụ | Số tiền giảm được chốt vào đơn tại thời điểm đặt hàng, không thay đổi khi cấu hình khuyến mãi thay đổi sau đó. Chỉ Admin được cấu hình khuyến mãi. |

### 3.4.2. Các use case cốt lõi (đặc tả đầy đủ)

Các use case dưới đây được đặc tả đầy đủ gồm mục tiêu, tiền điều kiện, hậu điều kiện, luồng chính, luồng thay thế và quy tắc nghiệp vụ.

#### 3.4.2.1. Đặc tả UC-06: Đặt hàng

**Bảng 3.11.** Đặc tả use case UC-06: Đặt hàng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-06 |
| Tên use case | Đặt hàng |
| Tác nhân chính | Khách hàng |
| Tác nhân phụ | Không có |
| Yêu cầu liên quan | FR-05, FR-13 |
| Mục tiêu | Cho phép khách hàng tạo đơn từ giỏ hàng với hình thức nhận hàng và phương thức thanh toán phù hợp. |
| Kích hoạt | Khách hàng chọn đặt hàng từ giỏ hàng. |
| Tiền điều kiện | Giỏ hàng có ít nhất một dòng hợp lệ. Khách hàng không bắt buộc đăng nhập. |
| Hậu điều kiện | Đơn hàng và các dòng đơn được tạo. Tồn kho của các biến thể trong đơn được trừ và được ghi vào nhật ký kho. Khách hàng được chuyển sang bước thanh toán QR (UC-07) hoặc trang xác nhận đơn. |

**Luồng chính**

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

**Luồng thay thế / ngoại lệ**

- A1: Giỏ hàng trống. Hệ thống không tạo đơn.
- A2: Biến thể hết hàng hoặc không đủ số lượng. Hệ thống thông báo và yêu cầu khách hàng chỉnh lại giỏ hàng.
- A3: Đơn giá trong giỏ khác giá hiện hành, ví dụ flash sale đã kết thúc. Hệ thống từ chối và yêu cầu khách hàng tải lại giỏ hàng.
- A4: Phương thức thanh toán không phù hợp với hình thức nhận hàng. Hệ thống từ chối đơn.
- A5: Số điện thoại đang có một đơn thanh toán QR chưa thanh toán và chưa hết hạn. Hệ thống từ chối đơn mới và yêu cầu khách thanh toán đơn cũ hoặc chờ đơn cũ hết hạn.
- A6: Lỗi khi lưu đơn hoặc cập nhật tồn kho. Hệ thống không xác nhận đơn thành công và không để lại dữ liệu nửa vời.

**Quy tắc nghiệp vụ**

- BR-UC06-01: Mỗi dòng đơn gắn với một biến thể và có số lượng lớn hơn 0.
- BR-UC06-02: Không tạo đơn nếu tồn kho không đủ.
- BR-UC06-03: Giao tận nơi chỉ được thanh toán bằng QR chuyển khoản. Nhận tại cửa hàng được chọn QR chuyển khoản hoặc tiền mặt tại cửa hàng.
- BR-UC06-04: Đơn thanh toán QR có trạng thái ban đầu là PENDING (chờ thanh toán). Đơn thanh toán tiền mặt tại cửa hàng có trạng thái ban đầu là PROCESSING (đang xử lý).
- BR-UC06-05: Đơn được định danh bằng mã đơn và số điện thoại khách cung cấp. Khách đã đăng nhập xem lại đơn của mình theo số điện thoại trong hồ sơ (UC-08).

#### 3.4.2.2. Đặc tả UC-07: Thanh toán đơn hàng

**Bảng 3.12.** Đặc tả use case UC-07: Thanh toán đơn hàng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-07 |
| Tên use case | Thanh toán đơn hàng |
| Tác nhân chính | Khách hàng (thanh toán trực tuyến); Seller hoặc Admin (thanh toán tại quầy) |
| Tác nhân phụ | Dịch vụ thanh toán SePay |
| Yêu cầu liên quan | FR-05, FR-16 |
| Mục tiêu | Ghi nhận thanh toán cho đơn hàng: chuyển khoản QR được xác nhận tự động qua SePay; tại quầy có thể thanh toán bằng tiền mặt hoặc QR. |
| Kích hoạt | Sau khi tạo đơn thanh toán QR, hoặc khi nhân viên thu tiền tại quầy. |
| Tiền điều kiện | Đơn tồn tại ở trạng thái PENDING và chưa hết thời hạn thanh toán. |
| Hậu điều kiện | Đơn được ghi nhận đã thanh toán và chuyển sang PROCESSING; hoặc đơn bị hủy khi hết thời hạn và tồn kho được hoàn lại. |

**Luồng chính – thanh toán QR chuyển khoản (trực tuyến)**

1. Hệ thống hiển thị mã QR theo chuẩn VietQR với số tiền của đơn và nội dung chuyển khoản là mã đơn.
2. Khách hàng quét mã QR và chuyển khoản bằng ứng dụng ngân hàng.
3. Hệ thống xác nhận giao dịch theo hai cách bổ sung cho nhau. Thứ nhất, khi khách hàng đang chờ, giao diện định kỳ yêu cầu backend tra cứu danh sách giao dịch mới từ SePay. Thứ hai, SePay gửi thông báo (webhook) đến backend kèm khóa bí mật để xác thực nguồn gửi.
4. Hệ thống đối soát nội dung chuyển khoản (mã đơn) và số tiền với đơn hàng.
5. Nếu khớp, hệ thống ghi nhận thời điểm thanh toán, chuyển đơn sang PROCESSING và ghi nhận điểm tích lũy đã dùng cho đơn (nếu có).
6. Hệ thống hiển thị kết quả thanh toán thành công cho khách hàng.

**Luồng chính – tiền mặt tại cửa hàng và bán tại quầy**

1. Nhân viên xác nhận khách hàng trả bằng tiền mặt.
2. Hệ thống ghi nhận phương thức thanh toán là tiền mặt tại quầy (STORE_CASH) và xử lý đơn theo quy trình của hình thức bán tương ứng (mục 3.5).

**Luồng thay thế / ngoại lệ**

- A1: Quá 300 giây kể từ khi tạo đơn mà chưa nhận được tiền. Hệ thống hủy đơn (CANCELLED), hoàn lại tồn kho và ghi nhật ký kho với loại thay đổi PAYMENT_TIMEOUT.
- A2: Thông báo webhook thiếu hoặc sai khóa bí mật, hoặc số tiền và nội dung chuyển khoản không khớp với đơn. Hệ thống không ghi nhận đơn đã thanh toán.
- A3: Dịch vụ SePay không khả dụng. Hệ thống thông báo lỗi; đơn vẫn ở trạng thái chờ thanh toán và còn thời hạn.
- A4: Nhận nhiều thông báo cho cùng một giao dịch. Hệ thống chỉ xử lý lần đầu và bỏ qua các lần sau.

**Quy tắc nghiệp vụ**

- BR-UC07-01: Khóa và bí mật tích hợp SePay chỉ được lưu ở phía máy chủ.
- BR-UC07-02: Chỉ ghi nhận đã thanh toán khi đối soát nội dung chuyển khoản và số tiền thành công.
- BR-UC07-03: Một đơn không được ghi nhận thanh toán thành công hai lần.
- BR-UC07-04: Phương thức thanh toán phải phù hợp với hình thức nhận hàng và kênh bán (BR-UC06-03).

#### 3.4.2.3. Đặc tả UC-09: Gợi ý sản phẩm đã xem gần đây

**Bảng 3.13.** Đặc tả use case UC-09: Gợi ý sản phẩm đã xem gần đây

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-09 |
| Tên use case | Gợi ý sản phẩm đã xem gần đây |
| Tác nhân chính | Khách hàng (đã đăng nhập hoặc khách vãng lai) |
| Tác nhân phụ | Không có |
| Yêu cầu liên quan | FR-07 |
| Mục tiêu | Ghi nhận các sản phẩm khách vừa xem và hiển thị lại để khách tiện so sánh hoặc xem tiếp. |
| Kích hoạt | Khách hàng mở trang chi tiết sản phẩm. |
| Tiền điều kiện | Trình duyệt cho phép lưu dữ liệu cục bộ (localStorage). |
| Hậu điều kiện | Lịch sử xem được cập nhật và danh sách "đã xem gần đây" được hiển thị. |

**Luồng chính**

1. Khách hàng mở trang chi tiết một sản phẩm.
2. Giao diện đưa mã sản phẩm lên đầu danh sách lịch sử xem trên trình duyệt. Nếu sản phẩm đã có trong danh sách thì chuyển lên đầu, không xuất hiện hai lần.
3. Giao diện cắt danh sách còn tối đa 12 sản phẩm gần nhất.
4. Khi hiển thị, giao diện loại sản phẩm đang xem khỏi danh sách.
5. Khách hàng có thể xóa từng sản phẩm hoặc xóa toàn bộ lịch sử.

**Luồng thay thế / ngoại lệ**

- A1: Trình duyệt không cho phép lưu cục bộ. Hệ thống không ghi lịch sử nhưng trang chi tiết sản phẩm vẫn hoạt động bình thường.
- A2: Lịch sử rỗng. Hệ thống ẩn khu vực hiển thị hoặc hiển thị trạng thái trống.

**Quy tắc nghiệp vụ**

- BR-UC09-01: Lịch sử xem được lưu trên trình duyệt, không lưu trên máy chủ. Mỗi người xem có một danh sách riêng, khách vãng lai và từng tài khoản đăng nhập được tách biệt.
- BR-UC09-02: Danh sách giữ tối đa 12 sản phẩm gần nhất.
- BR-UC09-03: UC-09 khác UC-10. UC-09 phản ánh hành vi xem của chính người dùng trên trình duyệt; UC-10 phản ánh hành vi mua của cộng đồng khách hàng.

#### 3.4.2.4. Đặc tả UC-10: Gợi ý sản phẩm thường mua cùng

**Bảng 3.14.** Đặc tả use case UC-10: Gợi ý sản phẩm thường mua cùng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-10 |
| Tên use case | Gợi ý sản phẩm thường mua cùng |
| Tác nhân chính | Khách hàng |
| Tác nhân phụ | Không có |
| Yêu cầu liên quan | FR-08 |
| Mục tiêu | Gợi ý các sản phẩm thường xuất hiện cùng sản phẩm đang xem trong các đơn hàng đã hoàn tất. |
| Kích hoạt | Khách hàng mở trang chi tiết sản phẩm. |
| Tiền điều kiện | Sản phẩm đang xem tồn tại và đang được bán. Khách hàng không bắt buộc đăng nhập. |
| Hậu điều kiện | Khối "thường mua cùng" được hiển thị nếu có kết quả; nếu không có kết quả thì khối được ẩn. |

**Luồng chính**

1. Khách hàng mở trang chi tiết sản phẩm A.
2. Giao diện gọi API gợi ý "thường mua cùng" với mã sản phẩm A.
3. Backend lấy các đơn hàng đã hoàn tất (COMPLETED) có chứa A. Với mỗi sản phẩm B khác A xuất hiện trong các đơn đó, backend đếm số đơn chứa đồng thời A và B (mục 3.6.3).
4. Backend sắp xếp các sản phẩm B theo số đơn giảm dần; nếu bằng nhau thì theo mã sản phẩm tăng dần.
5. Backend loại các sản phẩm không còn được phép hiển thị hoặc đang ẩn, rồi trả về tối đa 8 sản phẩm mặc định (tối đa 24 nếu yêu cầu).
6. Giao diện hiển thị khối "thường mua cùng" và chuyển sang hiển thị các khối gợi ý còn lại theo thứ tự ưu tiên (mục 3.6.5).

**Luồng thay thế / ngoại lệ**

- A1: Chưa có đơn hoàn tất nào chứa cả A và sản phẩm khác. Backend trả về danh sách rỗng, khối "thường mua cùng" được ẩn; trang chi tiết vẫn hiển thị các khối gợi ý khác nếu có dữ liệu.
- A2: Sản phẩm A không tồn tại hoặc không được công khai. Hệ thống không gợi ý.
- A3: Lỗi truy vấn. Khối gợi ý đó được ẩn; trang chi tiết sản phẩm vẫn hoạt động bình thường.

**Quy tắc nghiệp vụ**

- BR-UC10-01: Dữ liệu nguồn là các đơn hàng đã hoàn tất (COMPLETED). Đơn đã hủy hoặc chưa hoàn tất không được tính.
- BR-UC10-02: Không gợi ý chính sản phẩm đang xem.
- BR-UC10-03: Chỉ gợi ý sản phẩm đang được phép hiển thị và bán.
- BR-UC10-04: Điểm gợi ý là số đơn hoàn tất chứa đồng thời hai sản phẩm. Hòa điểm thì xếp theo mã sản phẩm tăng dần để kết quả ổn định.

#### 3.4.2.5. Đặc tả UC-11: Đánh giá sản phẩm

**Bảng 3.15.** Đặc tả use case UC-11: Đánh giá sản phẩm

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-11 |
| Tên use case | Đánh giá sản phẩm |
| Tác nhân chính | Khách hàng đã đăng nhập |
| Tác nhân liên quan | Seller (phản hồi đánh giá); Admin (ẩn hoặc hiện đánh giá) |
| Yêu cầu liên quan | FR-15, FR-16 |
| Mục tiêu | Cho phép khách hàng đã mua sản phẩm gửi đánh giá, giúp khách khác tham khảo trước khi mua. |
| Kích hoạt | Khách hàng mở phần đánh giá của sản phẩm và chọn gửi đánh giá. |
| Tiền điều kiện | Xem đánh giá không yêu cầu đăng nhập. Gửi đánh giá yêu cầu đăng nhập và khách đủ điều kiện (BR-UC11-02). |
| Hậu điều kiện | Đánh giá được lưu và hiển thị trên trang sản phẩm; điểm trung bình của sản phẩm được cập nhật. |

**Luồng chính**

1. Khách hàng xem danh sách đánh giá và điểm trung bình của sản phẩm.
2. Khách hàng đã đăng nhập chọn số sao từ 1 đến 5, nhập nhận xét và gửi.
3. Hệ thống kiểm tra khách hàng đã mua sản phẩm trong đơn hoàn tất, còn trong thời hạn đánh giá và chưa đánh giá sản phẩm này.
4. Hệ thống lưu đánh giá và hiển thị lại danh sách đánh giá.
5. Seller có thể phản hồi đánh giá thuộc sản phẩm của shop mình. Admin có thể ẩn hoặc hiện lại đánh giá không phù hợp.

**Luồng thay thế / ngoại lệ**

- A1: Khách hàng chưa đăng nhập. Hệ thống yêu cầu đăng nhập trước khi gửi đánh giá.
- A2: Khách hàng chưa mua sản phẩm trong đơn hoàn tất hoặc đã quá thời hạn đánh giá. Hệ thống từ chối.
- A3: Khách hàng đã đánh giá sản phẩm này trước đó. Hệ thống từ chối.
- A4: Số sao ngoài khoảng 1 đến 5 hoặc nội dung không hợp lệ. Hệ thống thông báo lỗi.

**Quy tắc nghiệp vụ**

- BR-UC11-01: Điểm đánh giá là số nguyên từ 1 đến 5.
- BR-UC11-02: Chỉ khách hàng có sản phẩm trong đơn ở trạng thái COMPLETED mới được đánh giá, trong vòng 7 ngày kể từ thời điểm đơn được hoàn tất.
- BR-UC11-03: Mỗi tài khoản chỉ có một đánh giá cho mỗi sản phẩm.
- BR-UC11-04: Đánh giá bị ẩn không hiển thị công khai và không được tính vào điểm trung bình hiển thị.

#### 3.4.2.6. Đặc tả UC-13: Quản lý kho

**Bảng 3.16.** Đặc tả use case UC-13: Quản lý kho

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-13 |
| Tên use case | Quản lý kho |
| Tác nhân chính | Admin; Seller (trong phạm vi được cấp) |
| Tác nhân phụ | Không có |
| Yêu cầu liên quan | FR-11, FR-16 |
| Mục tiêu | Cho phép xem tồn kho và điều chỉnh tồn kho có kiểm soát, mọi thay đổi đều được ghi nhật ký. |
| Kích hoạt | Người dùng mở khu vực quản lý tồn kho hoặc thực hiện điều chỉnh tồn. |
| Tiền điều kiện | Người dùng đã đăng nhập với quyền phù hợp. |
| Hậu điều kiện | Tồn kho của biến thể được cập nhật và một bản ghi nhật ký được tạo. |

**Luồng chính**

1. Người dùng xem danh sách tồn kho theo biến thể. Người dùng có thể lọc các biến thể sắp hết hàng, tức là có tồn từ 1 đến 5.
2. Người dùng chọn một biến thể và nhập số lượng điều chỉnh (tăng hoặc giảm) kèm ghi chú.
3. Hệ thống kiểm tra quyền, sự tồn tại của biến thể và tính hợp lệ của số lượng.
4. Hệ thống cập nhật tồn kho và ghi một bản ghi nhật ký gồm tồn trước, tồn sau, người thực hiện và thời điểm thực hiện.
5. Hệ thống hiển thị số tồn mới.

**Luồng thay thế / ngoại lệ**

- A1: Không đủ quyền, biến thể không tồn tại hoặc số lượng không hợp lệ. Hệ thống từ chối thao tác.
- A2: Điều chỉnh làm tồn kho âm. Hệ thống từ chối thao tác.
- A3: Lỗi khi lưu. Hệ thống không xác nhận điều chỉnh thành công.

**Quy tắc nghiệp vụ**

- BR-UC13-01: Mọi thay đổi tồn kho đều được ghi nhật ký với một trong bốn loại: điều chỉnh thủ công (ADJUST), bán trực tuyến (ONLINE_SALE), bán tại quầy (POS_SALE) và hoàn tồn do hết hạn thanh toán (PAYMENT_TIMEOUT).
- BR-UC13-02: Tồn kho không được âm.
- BR-UC13-03: Seller chỉ thao tác trên biến thể thuộc shop của mình.

#### 3.4.2.7. Đặc tả UC-14: Quản lý đơn hàng

**Bảng 3.17.** Đặc tả use case UC-14: Quản lý đơn hàng

| Thành phần | Nội dung |
|---|---|
| Mã use case | UC-14 |
| Tên use case | Quản lý đơn hàng |
| Tác nhân chính | Admin; Seller (trong phạm vi shop) |
| Tác nhân phụ | Không có |
| Yêu cầu liên quan | FR-12, FR-13, FR-16 |
| Mục tiêu | Cho phép Admin và Seller xem đơn hàng và cập nhật trạng thái theo quy trình của từng hình thức bán. |
| Kích hoạt | Người dùng mở danh sách đơn hàng trong khu vực quản trị hoặc khu vực Seller. |
| Tiền điều kiện | Người dùng đã đăng nhập với quyền phù hợp. |
| Hậu điều kiện | Trạng thái đơn được cập nhật theo một chuyển trạng thái hợp lệ. |

**Luồng chính**

1. Người dùng mở danh sách đơn hàng và lọc theo trạng thái, hình thức nhận hàng hoặc từ khóa nếu cần.
2. Người dùng chọn một đơn để xem chi tiết.
3. Người dùng chọn trạng thái tiếp theo, gồm bàn giao vận chuyển (SHIPPING), sẵn sàng nhận tại cửa hàng (READY_FOR_PICKUP), hoàn tất (COMPLETED) hoặc hủy đơn (CANCELLED).
4. Hệ thống kiểm tra chuyển trạng thái có hợp lệ theo mô hình trạng thái ở mục 3.5 hay không rồi lưu.
5. Khi đơn được hoàn tất, hệ thống ghi nhận điểm tích lũy, cập nhật hạng thành viên và phát phiếu quà nếu khách đủ điều kiện. Khi đơn bị hủy, hệ thống hoàn lại điểm đã dùng cho đơn.
6. Hệ thống hiển thị trạng thái mới của đơn.

**Luồng phụ – lập đơn bán tại quầy (UC-14.3)**

1. Nhân viên mở chức năng bán hàng tại quầy (POS) và chọn các biến thể cùng số lượng cho khách.
2. Nhân viên chọn phương thức thanh toán: tiền mặt tại quầy (STORE_CASH) hoặc QR chuyển khoản.
3. Hệ thống kiểm tra tồn kho của từng biến thể và tạo đơn với kênh bán POS.
4. Hệ thống trừ tồn kho và ghi nhật ký kho với loại thay đổi POS_SALE.
5. Đơn được tạo ở trạng thái hoàn tất (COMPLETED) ngay, không qua các bước trung gian (mục 3.5).

**Luồng thay thế / ngoại lệ**

- A1: Chuyển trạng thái không hợp lệ, ví dụ đơn đã hoàn tất hoặc đã hủy, hoặc yêu cầu hủy đơn đang giao. Hệ thống từ chối.
- A2: Đơn không tồn tại hoặc nằm ngoài phạm vi shop của Seller. Hệ thống từ chối.

**Quy tắc nghiệp vụ**

- BR-UC14-01: Chỉ cho phép các chuyển trạng thái được quy định trong mô hình trạng thái đơn hàng ở mục 3.5.
- BR-UC14-02: Đơn bán tại quầy (POS) được tạo ở trạng thái hoàn tất ngay, không đi qua các bước trung gian.
- BR-UC14-03: Kênh bán (ONLINE hoặc POS) dùng để phân tách doanh thu khi lọc và báo cáo.
- BR-UC14-04: Mọi thao tác quản lý đơn yêu cầu đúng quyền.

---

*Hết mục 3.4. Mục tiếp theo là 3.5. Mô hình trạng thái đơn hàng.*
