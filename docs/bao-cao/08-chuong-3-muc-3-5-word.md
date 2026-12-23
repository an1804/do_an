> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file bằng chế độ xem trước Markdown (Ctrl+Shift+V), bôi đen từ tiêu đề "3.5. Mô hình trạng thái đơn hàng" đến hết mục 3.5.6, rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn". Các hình 3.4 đến 3.6 vẽ theo mã PlantUML ở cuối file.
>
> Số bảng trong mục này là Bảng 3.18 đến 3.20, tiếp nối Bảng 3.17 của mục 3.4.

---

## 3.5. Mô hình trạng thái đơn hàng

Hệ thống hỗ trợ ba hình thức bán hàng: giao tận nơi, nhận tại cửa hàng và bán tại quầy. Mỗi hình thức có vòng đời đơn hàng khác nhau, nên cần mô hình hóa riêng bằng sơ đồ trạng thái. Mô hình này là cơ sở để kiểm tra chuyển trạng thái trong use case UC-14 (mục 3.4.2.7) và để phân biệt các đơn trong báo cáo doanh thu.

### 3.5.1. Phân loại đơn hàng

Mỗi đơn hàng được phân loại theo ba thuộc tính: hình thức nhận hàng (`delivery_type`), phương thức thanh toán (`payment_method`) và kênh bán (`sales_channel`). Bảng 3.18 tóm tắt cách kết hợp ba thuộc tính này cho từng hình thức bán.

**Bảng 3.18.** Ba hình thức bán hàng và các thuộc tính của đơn

| Hình thức bán | Hình thức nhận hàng (`delivery_type`) | Kênh bán (`sales_channel`) | Phương thức thanh toán được phép | Cách tạo đơn |
|---|---|---|---|---|
| Giao tận nơi | SHIP | ONLINE | Chuyển khoản QR (`QR_TRANSFER`) | Khách hàng đặt trên website |
| Nhận tại cửa hàng | STORE | ONLINE | Chuyển khoản QR (`QR_TRANSFER`) hoặc tiền mặt tại cửa hàng (`STORE_CASH`) | Khách hàng đặt trên website và đến cửa hàng nhận hàng |
| Bán tại quầy (POS) | STORE | POS | Chuyển khoản QR (`QR_TRANSFER`) hoặc tiền mặt (`STORE_CASH`) | Nhân viên lập đơn tại quầy |

### 3.5.2. Các trạng thái của đơn hàng

Đơn hàng có sáu trạng thái, được mô tả trong Bảng 3.19.

**Bảng 3.19.** Các trạng thái của đơn hàng

| Trạng thái | Ý nghĩa | Áp dụng cho |
|---|---|---|
| PENDING | Chờ thanh toán. Đơn thanh toán QR đã được tạo nhưng chưa nhận được tiền. | Giao tận nơi và nhận tại cửa hàng (thanh toán QR) |
| PROCESSING | Đang xử lý. Đơn đã được thanh toán (QR xác nhận qua SePay, hoặc tiền mặt ghi nhận khi tạo đơn); cửa hàng đang chuẩn bị hàng. | Giao tận nơi và nhận tại cửa hàng |
| SHIPPING | Đang giao. Hàng đã được bàn giao cho đơn vị vận chuyển. | Giao tận nơi |
| READY_FOR_PICKUP | Sẵn sàng nhận. Hàng đã chuẩn bị xong, chờ khách đến cửa hàng nhận. | Nhận tại cửa hàng |
| COMPLETED | Hoàn tất. Khách đã nhận hàng. Đơn được tính vào doanh thu và là cơ sở cho điểm tích lũy, đánh giá và gợi ý "thường mua cùng". | Giao tận nơi, nhận tại cửa hàng, bán tại quầy |
| CANCELLED | Đã hủy. Đơn bị người bán hủy hoặc hết hạn thanh toán QR. | Giao tận nơi và nhận tại cửa hàng |

Trạng thái ban đầu của đơn phụ thuộc vào phương thức thanh toán và hình thức bán:

- Đơn thanh toán QR bắt đầu ở trạng thái PENDING và chuyển sang PROCESSING khi SePay xác nhận đã nhận đủ tiền.
- Đơn nhận tại cửa hàng thanh toán bằng tiền mặt bắt đầu ở trạng thái PROCESSING, vì tiền được ghi nhận ngay khi khách đặt hàng.
- Đơn bán tại quầy được tạo ở trạng thái COMPLETED, vì khách thanh toán và nhận hàng ngay tại quầy.

### 3.5.3. Sơ đồ trạng thái của đơn giao tận nơi (SHIP)

Đơn giao tận nơi chỉ được thanh toán bằng QR chuyển khoản, nên luôn bắt đầu ở trạng thái PENDING. Khi SePay xác nhận đã nhận tiền, đơn chuyển sang PROCESSING. Cửa hàng bàn giao đơn cho đơn vị vận chuyển để chuyển sang SHIPPING, và đơn được hoàn tất khi giao thành công.

Nếu quá 300 giây kể từ khi tạo đơn mà chưa nhận được tiền, hệ thống tự động hủy đơn và hoàn lại tồn kho. Người bán có thể hủy đơn khi đơn còn ở PENDING hoặc PROCESSING. Đơn đang giao không thể hủy.

*[Chèn Hình 3.4 vẽ theo mã PlantUML ở cuối file]*

**Hình 3.4.** Sơ đồ trạng thái đơn giao tận nơi (SHIP)

### 3.5.4. Sơ đồ trạng thái của đơn nhận tại cửa hàng (STORE)

Đơn nhận tại cửa hàng có hai cách bắt đầu. Nếu khách thanh toán QR, đơn bắt đầu ở PENDING và chuyển sang PROCESSING sau khi SePay xác nhận. Nếu khách chọn tiền mặt tại cửa hàng, đơn bắt đầu ngay ở PROCESSING. Khi hàng đã chuẩn bị xong, đơn chuyển sang READY_FOR_PICKUP. Đơn được hoàn tất khi khách đến nhận hàng.

Quy tắc hủy giống đơn giao tận nơi: đơn QR chưa thanh toán quá 300 giây sẽ bị hủy tự động và hoàn tồn kho; người bán chỉ hủy được đơn khi còn ở PENDING hoặc PROCESSING.

*[Chèn Hình 3.5 vẽ theo mã PlantUML ở cuối file]*

**Hình 3.5.** Sơ đồ trạng thái đơn nhận tại cửa hàng (STORE)

### 3.5.5. Sơ đồ trạng thái của đơn bán tại quầy (POS)

Khách mua trực tiếp tại cửa hàng và thanh toán ngay, nên đơn bán tại quầy không có các bước chờ thanh toán, chuẩn bị hay giao hàng. Đơn được tạo ở trạng thái COMPLETED. Tồn kho được trừ cùng lúc khi tạo đơn và nhật ký kho ghi loại thay đổi POS_SALE.

Vì đơn POS hoàn tất ngay khi tạo, không có chuyển trạng thái nào tiếp theo và không thể hủy qua luồng quản lý đơn thông thường.

*[Chèn Hình 3.6 vẽ theo mã PlantUML ở cuối file]*

**Hình 3.6.** Sơ đồ trạng thái đơn bán tại quầy (POS)

### 3.5.6. Quy tắc chuyển trạng thái

Bảng 3.20 liệt kê các chuyển trạng thái hợp lệ của đơn hàng. Mọi chuyển trạng thái khác đều bị từ chối.

**Bảng 3.20.** Các chuyển trạng thái hợp lệ của đơn hàng

| Từ trạng thái | Sang trạng thái | Hình thức áp dụng | Ai thực hiện hoặc điều kiện |
|---|---|---|---|
| PENDING | PROCESSING | Giao tận nơi; nhận tại cửa hàng (QR) | Hệ thống, khi SePay xác nhận đã nhận đủ tiền |
| PENDING | CANCELLED | Giao tận nơi; nhận tại cửa hàng (QR) | Hệ thống, khi quá 300 giây chưa thanh toán (hoàn tồn kho); hoặc người bán hủy đơn |
| PROCESSING | SHIPPING | Giao tận nơi | Người bán bàn giao cho đơn vị vận chuyển |
| PROCESSING | READY_FOR_PICKUP | Nhận tại cửa hàng | Người bán xác nhận hàng đã sẵn sàng |
| PROCESSING | CANCELLED | Giao tận nơi; nhận tại cửa hàng | Người bán hủy đơn |
| SHIPPING | COMPLETED | Giao tận nơi | Người bán xác nhận giao thành công |
| READY_FOR_PICKUP | COMPLETED | Nhận tại cửa hàng | Người bán xác nhận khách đã nhận hàng |

Hai trạng thái COMPLETED và CANCELLED là trạng thái kết thúc, không thể chuyển sang trạng thái khác. Đơn đang giao hoặc sẵn sàng nhận không thể hủy.

Quy tắc chuyển trạng thái được đặt trong lớp nghiệp vụ của phân hệ đơn hàng, nên được áp dụng thống nhất cho mọi thao tác cập nhật trạng thái, không phụ thuộc vào giao diện gọi tới.

---

# MÃ PLANTUML (không copy vào báo cáo; dán vào plantuml.com hoặc extension PlantUML rồi xuất PNG)

## Hình 3.4: Trạng thái đơn giao tận nơi (SHIP)

```plantuml
@startuml
skinparam shadowing false
hide empty description
title Trạng thái đơn giao tận nơi (SHIP)

[*] --> PENDING : Khách đặt hàng,\nthanh toán QR
PENDING --> PROCESSING : SePay xác nhận\nđã nhận tiền
PENDING --> CANCELLED : Quá 300 giây chưa thanh toán\n(hoàn tồn kho)\nhoặc người bán hủy
PROCESSING --> SHIPPING : Bàn giao\nvận chuyển
PROCESSING --> CANCELLED : Người bán hủy
SHIPPING --> COMPLETED : Giao thành công
COMPLETED --> [*]
CANCELLED --> [*]
@enduml
```

## Hình 3.5: Trạng thái đơn nhận tại cửa hàng (STORE)

```plantuml
@startuml
skinparam shadowing false
hide empty description
title Trạng thái đơn nhận tại cửa hàng (STORE)

[*] --> PENDING : Khách đặt hàng,\nthanh toán QR
[*] --> PROCESSING : Khách đặt hàng,\ntiền mặt tại cửa hàng
PENDING --> PROCESSING : SePay xác nhận\nđã nhận tiền
PENDING --> CANCELLED : Quá 300 giây chưa thanh toán\n(hoàn tồn kho)\nhoặc người bán hủy
PROCESSING --> READY_FOR_PICKUP : Hàng đã chuẩn bị xong
PROCESSING --> CANCELLED : Người bán hủy
READY_FOR_PICKUP --> COMPLETED : Khách đã nhận hàng
COMPLETED --> [*]
CANCELLED --> [*]
@enduml
```

## Hình 3.6: Trạng thái đơn bán tại quầy (POS)

```plantuml
@startuml
skinparam shadowing false
hide empty description
title Trạng thái đơn bán tại quầy (POS)

[*] --> COMPLETED : Nhân viên lập đơn tại quầy,\nkhách thanh toán ngay,\ntrừ tồn kho (POS_SALE)
COMPLETED --> [*]
@enduml
```
