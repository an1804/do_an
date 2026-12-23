> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file bằng chế độ xem trước Markdown (Ctrl+Shift+V), bôi đen từ tiêu đề "3.3. Phân tích use case" đến hết mục 3.3.4 (trước dòng "MÃ PLANTUML") rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn".
>
> Mục này đã khớp số bảng với file `06-chuong-3-muc-3-4-word.md` (Bảng 3.6 đến 3.17). Hình 3.2 và Hình 3.3 phải vẽ lại theo mã PlantUML ở cuối file này, vì đã sửa hai chỗ so với mã trong file 05: quan hệ giữa các use case và việc bổ sung UC-14.3 (bán hàng tại quầy).

---

## 3.3. Phân tích use case

Use case là kỹ thuật mô tả sự tương tác giữa tác nhân bên ngoài và hệ thống nhằm đạt được một mục tiêu nghiệp vụ cụ thể. Mỗi use case tập trung vào giá trị mà hệ thống mang lại cho tác nhân, không mô tả cách cài đặt, cấu trúc API hay cơ sở dữ liệu. Trong đề tài, mỗi use case được gán mã định danh dạng UC-xx và liên kết với một hoặc nhiều yêu cầu chức năng FR-xx ở Bảng 3.2, bảo đảm tính truy vết từ yêu cầu đến thiết kế.

Để báo cáo tập trung vào các nghiệp vụ cốt lõi, chương này chỉ đặc tả đầy đủ những use case có nghiệp vụ phức tạp hoặc liên quan trực tiếp đến hệ thống gợi ý sản phẩm. Các use case nền tảng còn lại được đặc tả tóm tắt ở mục 3.4.1. Ba use case hỗ trợ ít quan trọng là đăng ký tài khoản, đăng nhập và đăng xuất, xem thông tin tài khoản được trình bày ở Phụ lục.

### 3.3.1. Xác định tác nhân

Tác nhân là người dùng hoặc hệ thống bên ngoài có tương tác trực tiếp với hệ thống. Trong đề tài, các tác nhân được xác định như sau.

**Bảng 3.4.** Các tác nhân trong hệ thống

| Mã | Tác nhân | Mô tả |
|---|---|---|
| ACT-01 | Khách hàng | Người mua sắm trên website. Khách hàng duyệt sản phẩm, dùng giỏ hàng, đặt hàng, theo dõi đơn, xem gợi ý và đánh giá sản phẩm. Khách hàng có thể xem và mua hàng khi chưa đăng nhập; các chức năng gắn với tài khoản như xem danh sách đơn của tôi hay gửi đánh giá yêu cầu đăng nhập. |
| ACT-02 | Seller | Người bán được phân quyền xem sản phẩm của shop, cập nhật tồn kho, xử lý đơn hàng và lập đơn bán hàng tại quầy trong phạm vi shop của mình. Seller bao gồm cả nhân viên của shop. |
| ACT-03 | Admin | Người quản trị toàn hệ thống: quản lý danh mục, sản phẩm, kho, đơn hàng, khuyến mãi, đánh giá và cấu hình vận hành. |
| ACT-04 | SePay | Dịch vụ bên ngoài đối soát giao dịch ngân hàng. Hệ thống truy vấn giao dịch từ SePay và nhận thông báo (webhook) từ SePay để xác nhận thanh toán chuyển khoản QR. |

Khách hàng, Seller và Admin là các tác nhân chính. SePay là tác nhân phụ vì nằm ngoài hệ thống nhưng tham gia vào use case thanh toán đơn hàng bằng QR.

Các xử lý nội bộ như trừ tồn kho, cập nhật trạng thái đơn, ghi nhật ký kho hoặc tính điểm gợi ý không được xem là tác nhân. Đây là trách nhiệm của chính hệ thống và được mô tả trong luồng sự kiện của từng use case hoặc trong các sơ đồ tuần tự ở mục 3.7.

### 3.3.2. Danh mục use case

Từ các yêu cầu chức năng ở mục 3.2.1, hệ thống được phân tích thành các use case trong Bảng 3.5. Cột "Mô tả ngắn" giúp người đọc nắm nhanh chức năng của từng use case. Cột "Vị trí đặc tả" chỉ ra nơi trình bày chi tiết; các luồng và quy tắc chi tiết không được lặp lại ở mục này.

**Bảng 3.5.** Danh mục các use case chính của hệ thống

| Mã UC | Tên use case | Tác nhân chính | Mô tả ngắn | Yêu cầu liên quan | Vị trí đặc tả |
|---|---|---|---|---|---|
| UC-01 | Đăng ký tài khoản | Khách hàng | Tạo tài khoản mới để sử dụng hệ thống. | FR-01 | Phụ lục, Bảng PL.1 |
| UC-02 | Đăng nhập và đăng xuất | Khách hàng, Seller, Admin | Xác thực để truy cập chức năng phù hợp với quyền và kết thúc phiên làm việc. | FR-01, FR-16 | Phụ lục, Bảng PL.2 |
| UC-03 | Xem thông tin tài khoản | Khách hàng, Seller, Admin | Xem thông tin tài khoản đang đăng nhập theo vai trò. | FR-02 | Phụ lục, Bảng PL.3 |
| UC-04 | Duyệt và xem sản phẩm | Khách hàng | Xem danh mục, tìm kiếm, lọc và xem trang chi tiết sản phẩm. | FR-03 | Tóm tắt, Bảng 3.6 |
| UC-05 | Quản lý giỏ hàng | Khách hàng | Thêm, sửa, xóa sản phẩm trong giỏ và xem tạm tính. | FR-04 | Tóm tắt, Bảng 3.7 |
| UC-06 | Đặt hàng | Khách hàng | Tạo đơn hàng giao tận nơi hoặc nhận tại cửa hàng từ giỏ hàng. | FR-05, FR-13 | Đầy đủ, Bảng 3.11 |
| UC-07 | Thanh toán đơn hàng | Khách hàng; Seller hoặc Admin (tại quầy); SePay (tác nhân phụ) | Thanh toán bằng QR chuyển khoản được xác nhận qua SePay, hoặc bằng tiền mặt tại cửa hàng và tại quầy. | FR-05 | Đầy đủ, Bảng 3.12 |
| UC-08 | Theo dõi đơn hàng của tôi | Khách hàng | Xem danh sách đơn và trạng thái từng đơn của mình. | FR-06 | Tóm tắt, Bảng 3.8 |
| UC-09 | Xem gợi ý sản phẩm đã xem gần đây | Khách hàng | Ghi nhận và hiển thị các sản phẩm vừa xem trên trình duyệt. | FR-07 | Đầy đủ, Bảng 3.13 |
| UC-10 | Xem gợi ý sản phẩm thường mua cùng | Khách hàng | Gợi ý sản phẩm thường xuất hiện cùng sản phẩm đang xem trong các đơn đã hoàn tất. | FR-08 | Đầy đủ, Bảng 3.14 |
| UC-11 | Đánh giá sản phẩm | Khách hàng | Xem đánh giá và gửi đánh giá sau khi đã mua sản phẩm. | FR-15 | Đầy đủ, Bảng 3.15 |
| UC-12 | Quản lý danh mục sản phẩm | Admin; Seller (chỉ xem) | Admin quản lý danh mục, sản phẩm, biến thể và thông số kỹ thuật; Seller xem sản phẩm của shop. | FR-09, FR-10 | Tóm tắt, Bảng 3.9 |
| UC-13 | Quản lý kho | Admin, Seller | Xem tồn kho, điều chỉnh tồn và ghi nhật ký thay đổi. | FR-11 | Đầy đủ, Bảng 3.16 |
| UC-14 | Quản lý đơn hàng | Admin, Seller | Xem đơn, cập nhật trạng thái theo từng hình thức bán và lập đơn bán tại quầy. | FR-12, FR-13 | Đầy đủ, Bảng 3.17 |
| UC-15 | Quản lý khuyến mãi | Admin; Khách hàng (áp dụng) | Cấu hình voucher, flash sale, phiếu mua hàng; khách áp dụng khi đủ điều kiện. | FR-14 | Tóm tắt, Bảng 3.10 |

Ba use case UC-01 (Đăng ký tài khoản), UC-02 (Đăng nhập và đăng xuất) và UC-03 (Xem thông tin tài khoản) là các use case hỗ trợ ít quan trọng hơn so với nghiệp vụ mua bán. Vì vậy ba use case này được đưa xuống Phụ lục, nhưng vẫn được liệt kê trong Bảng 3.5 để bảo đảm danh mục đầy đủ.

Yêu cầu FR-16 về xác thực và phân quyền là yêu cầu dùng chung. Yêu cầu này áp dụng cho mọi use case cần đăng nhập hoặc cần quyền Admin hoặc Seller, nên không được mô hình hóa thành một use case nghiệp vụ riêng.

Để sơ đồ rõ ràng và không có quá nhiều đường liên kết, các use case được biểu diễn bằng hai sơ đồ: sơ đồ của khách hàng gồm UC-04 đến UC-11 (mục 3.3.3) và sơ đồ của Admin và Seller gồm UC-12 đến UC-15 (mục 3.3.4).

### 3.3.3. Sơ đồ use case của khách hàng

Sơ đồ trong Hình 3.2 mô tả các tương tác của khách hàng với hệ thống: duyệt sản phẩm, quản lý giỏ hàng, đặt hàng, thanh toán, theo dõi đơn hàng, xem gợi ý và đánh giá sản phẩm.

Trong sơ đồ có hai quan hệ mở rộng (extend). Thứ nhất, UC-09 và UC-10 mở rộng UC-04, vì các khối gợi ý chỉ xuất hiện khi khách hàng mở trang chi tiết sản phẩm. Thứ hai, UC-07 mở rộng UC-06, vì bước thanh toán QR chỉ xảy ra khi khách chọn phương thức thanh toán này; đơn thanh toán tiền mặt tại cửa hàng không đi qua bước này.

Hai use case gợi ý UC-09 và UC-10 được tách riêng vì khác nguồn dữ liệu và nơi xử lý. UC-09 xử lý chủ yếu trên trình duyệt từ lịch sử xem của từng người dùng, còn UC-10 được tính trên máy chủ từ dữ liệu các đơn hàng đã hoàn tất.

SePay là tác nhân phụ của UC-07. Việc Seller phản hồi đánh giá và Admin ẩn hoặc hiện đánh giá là chức năng quản lý đi kèm UC-11, không được vẽ riêng để sơ đồ gọn.

*[Chèn Hình 3.2 vẽ theo mã PlantUML ở cuối file]*

**Hình 3.2.** Sơ đồ use case của khách hàng

### 3.3.4. Sơ đồ use case của Admin và Seller

Admin và Seller chịu trách nhiệm vận hành danh mục sản phẩm, kho, đơn hàng và khuyến mãi (UC-12 đến UC-15). Admin tham gia cả bốn use case. Seller chỉ xem sản phẩm của shop trong UC-12 và không tạo hoặc sửa sản phẩm, nên đường nối giữa Seller và UC-12 trong Hình 3.3 chỉ thể hiện quyền xem; Seller tham gia UC-13 và UC-14 trong phạm vi shop của mình; Seller không cấu hình khuyến mãi. Mọi chức năng đều yêu cầu đăng nhập và đúng quyền.

Để thể hiện rõ phạm vi công việc, các use case lớn được phân rã thành các chức năng cụ thể trong Hình 3.3:

- UC-12 gồm ba chức năng: UC-12.1 quản lý danh mục, UC-12.2 quản lý sản phẩm (Seller chỉ xem sản phẩm của shop), UC-12.3 quản lý biến thể.
- UC-13 gồm hai chức năng: UC-13.1 xem tồn kho và UC-13.2 điều chỉnh tồn kho.
- UC-14 gồm ba chức năng: UC-14.1 xem đơn hàng, UC-14.2 cập nhật trạng thái đơn và UC-14.3 lập đơn bán tại quầy (POS).
- UC-15 gồm một chức năng chính là UC-15.1 cấu hình khuyến mãi do Admin thực hiện. Việc khách hàng áp dụng mã voucher khi đặt hàng là một bước của UC-06, được mô tả trong đặc tả UC-06 và không vẽ trong sơ đồ này.

Các thao tác thêm, xem, sửa, xóa không được tách thành use case độc lập để tránh sơ đồ quá phức tạp.

*[Chèn Hình 3.3 vẽ theo mã PlantUML ở cuối file]*

**Hình 3.3.** Sơ đồ use case của Admin và Seller

---

# MÃ PLANTUML (không copy vào báo cáo; dán vào plantuml.com hoặc extension PlantUML rồi xuất PNG)

## Hình 3.2: Sơ đồ use case của khách hàng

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
UC07 --> SP
UC09 .> UC04 : <<extend>>
UC10 .> UC04 : <<extend>>
UC07 .> UC06 : <<extend>>
@enduml
```

## Hình 3.3: Sơ đồ use case của Admin và Seller

```plantuml
@startuml
left to right direction
skinparam shadowing false
skinparam packageStyle rectangle
actor "Admin" as AD
actor "Seller" as SL

rectangle "Hệ thống thương mại điện tử" {
  usecase "UC-15 Quản lý khuyến mãi" as UC15
  usecase "UC-15.1 Cấu hình khuyến mãi" as UC151
  usecase "UC-13 Quản lý kho" as UC13
  usecase "UC-13.1 Xem tồn kho" as UC131
  usecase "UC-13.2 Điều chỉnh tồn kho" as UC132
  usecase "UC-14 Quản lý đơn hàng" as UC14
  usecase "UC-14.1 Xem đơn hàng" as UC141
  usecase "UC-14.2 Cập nhật trạng thái đơn" as UC142
  usecase "UC-14.3 Lập đơn bán tại quầy (POS)" as UC143
  usecase "UC-12 Quản lý danh mục sản phẩm" as UC12
  usecase "UC-12.1 Quản lý danh mục" as UC121
  usecase "UC-12.2 Quản lý sản phẩm" as UC122
  usecase "UC-12.3 Quản lý biến thể" as UC123
}

AD --> UC15
AD --> UC13
AD --> UC14
AD --> UC12
SL --> UC13
SL --> UC14
SL --> UC12
UC15 ..> UC151 : <<include>>
UC13 ..> UC131 : <<include>>
UC13 ..> UC132 : <<include>>
UC14 ..> UC141 : <<include>>
UC14 ..> UC142 : <<include>>
UC14 ..> UC143 : <<include>>
UC12 ..> UC121 : <<include>>
UC12 ..> UC122 : <<include>>
UC12 ..> UC123 : <<include>>
@enduml
```
