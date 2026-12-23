> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file bằng chế độ xem trước Markdown (Ctrl+Shift+V), bôi đen từ tiêu đề "3.7. Thiết kế xử lý nghiệp vụ" đến hết mục 3.7.5 rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn". Năm sơ đồ tuần tự (Hình 3.8 đến 3.12) vẽ theo mã PlantUML ở cuối file.
>
> Mục này không có bảng mới. Sơ đồ tuần tự UC-08 đã chuyển sang Phụ lục A (Hình PL.1).

---

## 3.7. Thiết kế xử lý nghiệp vụ

Trên cơ sở các use case đã đặc tả ở mục 3.4, mục này trình bày các sơ đồ tuần tự mô tả trình tự trao đổi giữa khách hàng, giao diện web, máy chủ (backend), cơ sở dữ liệu và dịch vụ SePay. Các sơ đồ tập trung vào luồng xử lý, kiểm tra dữ liệu, cập nhật trạng thái và kết quả trả về cho người dùng. Năm use case được mô hình hóa gồm UC-06 Đặt hàng, UC-07 Thanh toán đơn hàng, UC-09 Gợi ý đã xem gần đây, UC-10 Gợi ý thường mua cùng và UC-14 Quản lý đơn hàng.

### 3.7.1. Sơ đồ tuần tự UC-06: Đặt hàng

Sau khi khách hàng xác nhận đặt hàng, giao diện gửi toàn bộ thông tin đơn đến máy chủ. Máy chủ thực hiện các bước kiểm tra theo thứ tự sau: kiểm tra số điện thoại không còn đơn thanh toán QR đang chờ; kiểm tra đơn giá của từng dòng so với giá hiện hành, kể cả giá flash sale; kiểm tra và trừ tồn kho của từng biến thể; tính voucher và điểm tích lũy được dùng. Nếu tất cả hợp lệ, máy chủ tạo đơn và các dòng đơn, rồi trả mã đơn về cho giao diện. Trình tự được thể hiện trong Hình 3.8.

**Hình 3.8.** Sơ đồ tuần tự UC-06: Đặt hàng

Việc tạo đơn và trừ tồn kho được thực hiện trong cùng một giao dịch xử lý. Nếu một bước thất bại, toàn bộ thay đổi được hoàn lại và đơn không được tạo. Với đơn thanh toán QR, đơn được tạo ở trạng thái PENDING và tồn kho đã được trừ. Với đơn thanh toán tiền mặt tại cửa hàng, đơn được tạo ở trạng thái PROCESSING.

### 3.7.2. Sơ đồ tuần tự UC-07: Thanh toán đơn hàng

Với thanh toán QR, giao diện hiển thị mã VietQR có sẵn số tiền và nội dung chuyển khoản là mã đơn. Trong lúc khách chuyển khoản, giao diện định kỳ gọi API lấy trạng thái thanh toán của đơn. Mỗi lần gọi, máy chủ tra cứu giao dịch đến từ SePay theo ngày tạo đơn và so khớp số tiền, nội dung. Nếu tìm thấy giao dịch khớp, máy chủ ghi nhận đã thanh toán và chuyển đơn sang PROCESSING.

Ngoài cơ chế tra cứu, SePay còn gửi thông báo (webhook) đến máy chủ khi có giao dịch mới. Máy chủ chỉ xử lý thông báo có khóa bí mật đúng, sau đó đối soát mã đơn và số tiền như trên. Trình tự được thể hiện trong Hình 3.9.

**Hình 3.9.** Sơ đồ tuần tự UC-07: Thanh toán đơn hàng

Hai nhánh trên bổ sung cho nhau: tra cứu chủ động giúp đơn được cập nhật khi giao diện đang mở, còn webhook giúp đơn được cập nhật ngay cả khi khách đã đóng trang. Cả hai đều dùng chung một quy trình đối soát và đều được bỏ qua nếu đơn đã được ghi nhận thanh toán, nên một giao dịch không bao giờ được ghi nhận hai lần.

Khi đơn QR quá 300 giây kể từ lúc tạo mà chưa khớp giao dịch nào, máy chủ hủy đơn, hoàn lại tồn kho và ghi nhật ký kho với loại thay đổi PAYMENT_TIMEOUT. Điểm tích lũy đã tạm trừ cho đơn, nếu có, cũng được hoàn lại.

### 3.7.3. Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây

Thành phần này không gọi máy chủ. Khi khách mở trang chi tiết sản phẩm, giao diện đọc danh sách lịch sử từ trình duyệt, đưa sản phẩm đang xem lên đầu, loại trùng và cắt còn tối đa 12 mục. Mỗi mục lưu sẵn tên, giá và ảnh của sản phẩm nên khi hiển thị không cần truy vấn thêm. Trình tự được thể hiện trong Hình 3.10.

**Hình 3.10.** Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây

Vì không có tương tác với máy chủ, thành phần này hoạt động được cả khi khách chưa đăng nhập. Đây là điểm khác biệt chính với UC-10, vốn cần dữ liệu đơn hàng từ cơ sở dữ liệu.

### 3.7.4. Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng

Khi khách mở trang chi tiết sản phẩm A, trang gửi yêu cầu lấy danh sách sản phẩm cùng danh mục. Sau đó giao diện gọi hai API gợi ý riêng: thường mua cùng và phụ kiện tương thích. Máy chủ thống kê số đơn hoàn tất chứa đồng thời A và từng sản phẩm khác, lọc sản phẩm đang bán rồi trả về theo điểm. Giao diện loại các sản phẩm trùng giữa các khối rồi hiển thị theo thứ tự ưu tiên. Trình tự được thể hiện trong Hình 3.11.

**Hình 3.11.** Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng

Mỗi khối được xử lý độc lập. Nếu một khối trả về rỗng hoặc lỗi, khối đó bị ẩn và các khối còn lại vẫn hiển thị. Danh sách rỗng ở khối "thường mua cùng" không phải là lỗi nghiệp vụ; nó cho biết chưa có đủ đơn hoàn tất để thống kê cho sản phẩm đang xem.

### 3.7.5. Sơ đồ tuần tự UC-14: Quản lý đơn hàng

Admin hoặc Seller mở danh sách đơn và chọn trạng thái mới cho một đơn. Giao diện gửi yêu cầu cập nhật trạng thái đến máy chủ kèm thông tin xác thực. Máy chủ kiểm tra quyền, kiểm tra đơn có thuộc phạm vi shop của Seller hay không, sau đó kiểm tra chuyển trạng thái có hợp lệ theo mô hình ở mục 3.5 không. Nếu hợp lệ, máy chủ lưu trạng thái mới. Khi đơn chuyển sang hoàn tất, máy chủ cộng điểm tích lũy, cập nhật hạng thành viên và phát phiếu quà nếu đủ điều kiện. Khi đơn bị hủy, máy chủ hoàn lại điểm đã dùng cho đơn. Trình tự được thể hiện trong Hình 3.12.

**Hình 3.12.** Sơ đồ tuần tự UC-14: Quản lý đơn hàng

Nếu chuyển trạng thái không hợp lệ hoặc đơn nằm ngoài phạm vi của Seller, máy chủ từ chối và giữ nguyên trạng thái hiện tại.

---

# MÃ PLANTUML (không copy vào báo cáo; dán vào plantuml.com hoặc extension PlantUML rồi xuất PNG)

## Hình 3.8: Sơ đồ tuần tự UC-06 Đặt hàng

```plantuml
@startuml
skinparam shadowing false
title Sơ đồ tuần tự UC-06: Đặt hàng
actor "Khách hàng" as KH
participant "Giao diện web" as FE
participant "Backend" as BE
database "PostgreSQL" as DB

KH -> FE : Xác nhận đặt hàng
FE -> BE : POST /api/orders (thông tin nhận hàng, dòng hàng, đơn giá, voucher, điểm)
BE -> DB : Kiểm tra số điện thoại có đơn QR chờ thanh toán
alt Có đơn QR chờ chưa hết hạn
  BE --> FE : Từ chối, yêu cầu thanh toán đơn cũ
else Không có
  BE -> DB : Lấy sản phẩm và giá hiện hành (kể cả flash sale)
  alt Đơn giá không khớp hoặc tồn kho không đủ
    BE --> FE : Từ chối, yêu cầu tải lại giỏ hàng
  else Hợp lệ
    BE -> DB : Trừ tồn kho từng biến thể, ghi nhật ký (ONLINE_SALE)
    BE -> DB : Tính voucher và điểm, ghi đơn và dòng đơn
    BE --> FE : Trả mã đơn và trạng thái
    FE --> KH : QR thanh toán (đơn QR) hoặc trang xác nhận (tiền mặt)
  end
end
@enduml
```

## Hình 3.9: Sơ đồ tuần tự UC-07 Thanh toán đơn hàng

```plantuml
@startuml
skinparam shadowing false
title Sơ đồ tuần tự UC-07: Thanh toán đơn hàng (QR SePay)
actor "Khách hàng" as KH
participant "Giao diện web" as FE
participant "Backend" as BE
database "PostgreSQL" as DB
participant "SePay" as SP

FE -> KH : Hiển thị mã VietQR (số tiền, nội dung là mã đơn)
KH -> SP : Chuyển khoản qua ngân hàng
loop Định kỳ khi đang chờ
  FE -> BE : GET /api/orders/{code}/payment
  BE -> DB : Đọc đơn
  alt Đơn chờ và chưa hết hạn
    BE -> SP : Tra cứu giao dịch đến (ngày tạo đơn, số tiền, nội dung)
    alt Có giao dịch khớp số tiền và mã đơn
      BE -> DB : Ghi nhận đã thanh toán, chuyển PROCESSING
    end
  else Quá 300 giây
    BE -> DB : Hủy đơn (CANCELLED), hoàn tồn kho (PAYMENT_TIMEOUT), hoàn điểm
  end
  BE --> FE : Trạng thái thanh toán
end

SP -> BE : Webhook kèm khóa bí mật
alt Khóa bí mật sai
  BE --> SP : Từ chối thông báo
else Khóa đúng
  BE -> DB : Đối soát mã đơn và số tiền
  alt Đã thanh toán trước đó
    BE --> SP : Bỏ qua (không ghi nhận lần hai)
  else Khớp và còn hạn
    BE -> DB : Ghi nhận đã thanh toán, chuyển PROCESSING
  end
end
@enduml
```

## Hình 3.10: Sơ đồ tuần tự UC-09 Gợi ý sản phẩm đã xem gần đây

```plantuml
@startuml
skinparam shadowing false
title Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây
actor "Khách hàng" as KH
participant "Giao diện web" as FE
database "Bộ nhớ trình duyệt" as LS

KH -> FE : Mở trang chi tiết sản phẩm A
FE -> LS : Ghi A lên đầu danh sách, bỏ bản trùng, cắt còn tối đa 12
FE -> LS : Đọc danh sách đã xem
FE -> FE : Loại sản phẩm A khỏi danh sách hiển thị
FE --> KH : Hiển thị "đã xem gần đây"
KH -> FE : Xóa một mục hoặc xóa toàn bộ
FE -> LS : Cập nhật lịch sử
@enduml
```

## Hình 3.11: Sơ đồ tuần tự UC-10 Gợi ý sản phẩm thường mua cùng

```plantuml
@startuml
skinparam shadowing false
title Sơ đồ tuần tự UC-10: Gợi ý thường mua cùng và các khối liên quan
actor "Khách hàng" as KH
participant "Giao diện web" as FE
participant "Backend" as BE
database "PostgreSQL" as DB

KH -> FE : Mở trang chi tiết sản phẩm A
FE -> BE : GET /api/products?category=... (sản phẩm cùng danh mục)
FE -> BE : GET /api/products/A/frequently-bought-together
BE -> DB : Đếm đơn hoàn tất chứa đồng thời A và từng sản phẩm B
BE -> DB : Lọc sản phẩm đang bán, loại sản phẩm A
BE --> FE : Danh sách thường mua cùng (theo điểm)
FE -> BE : GET /api/products/A/compatible-accessories
BE -> DB : Đọc thông số Mã model và Tương thích
BE --> FE : Danh sách phụ kiện khớp
FE -> FE : Loại trùng giữa các khối, giới hạn 8 sản phẩm mỗi khối
alt Có khối có kết quả
  FE --> KH : Hiển thị các khối không rỗng theo thứ tự ưu tiên
else Tất cả rỗng
  FE --> KH : Ẩn khu vực gợi ý
end
@enduml
```

## Hình 3.12: Sơ đồ tuần tự UC-14 Quản lý đơn hàng

```plantuml
@startuml
skinparam shadowing false
title Sơ đồ tuần tự UC-14: Cập nhật trạng thái đơn hàng
actor "Admin hoặc Seller" as QL
participant "Giao diện quản trị" as FE
participant "Backend" as BE
database "PostgreSQL" as DB

QL -> FE : Chọn đơn và trạng thái mới
FE -> BE : PUT /api/seller/orders/{code}/status (hoặc /api/admin/orders/{code}/status)
BE -> BE : Kiểm tra xác thực và quyền
alt Không đủ quyền hoặc đơn ngoài phạm vi shop
  BE --> FE : Từ chối
else Hợp lệ
  BE -> BE : Kiểm tra chuyển trạng thái theo mô hình mục 3.5
  alt Chuyển không hợp lệ
    BE --> FE : Từ chối, giữ nguyên trạng thái
  else Hợp lệ
    BE -> DB : Lưu trạng thái mới
    alt Trạng thái mới là COMPLETED
      BE -> DB : Cộng điểm tích lũy, cập nhật hạng, phát phiếu quà (nếu đủ điều kiện)
    else Trạng thái mới là CANCELLED
      BE -> DB : Hoàn lại điểm đã dùng cho đơn
    end
    BE --> FE : Trạng thái mới
    FE --> QL : Hiển thị trạng thái mới
  end
end
@enduml
```
