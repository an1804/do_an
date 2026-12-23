> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file bằng chế độ xem trước Markdown (Ctrl+Shift+V), bôi đen từ tiêu đề "3.6. Thiết kế hệ thống gợi ý sản phẩm" đến hết mục 3.6.8 rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn". Bảng 3.21 đến 3.25 tiếp nối Bảng 3.20 của mục 3.5. Bảng 3.25 cũ ("nguồn dữ liệu hai kiểu gợi ý") đã được gộp vào mục này.
>
> Ví dụ ở mục 3.6.6 dùng hai loại dữ liệu: danh mục, thông số và phụ kiện lấy từ dữ liệu mẫu của hệ thống (đọc được từ mã nguồn); đơn hàng là số liệu giả định vì dữ liệu mẫu chưa có đơn hoàn tất. Văn bản đã ghi rõ điều này.

---

## 3.6. Thiết kế hệ thống gợi ý sản phẩm

Gợi ý sản phẩm là chức năng cốt lõi của đề tài. Mục này trình bày dữ liệu đầu vào, công thức tính điểm, quy trình xử lý, cơ chế dự phòng và một ví dụ minh họa cho từng thành phần gợi ý. Cơ sở lý thuyết của các phương pháp được trình bày ở mục 2.2.

### 3.6.1. Tổng quan các thành phần gợi ý

Hệ thống kết hợp bốn thành phần gợi ý. Mỗi thành phần trả lời một câu hỏi khác nhau của khách hàng và dùng một nguồn dữ liệu riêng, như Bảng 3.21 mô tả.

**Bảng 3.21.** Bốn thành phần gợi ý của hệ thống

| Thành phần | Câu hỏi được trả lời | Nguồn dữ liệu | Nơi xử lý | Cách xếp hạng |
|---|---|---|---|---|
| Đã xem gần đây | Khách vừa xem những sản phẩm nào? | Lịch sử xem trên trình duyệt | Giao diện (frontend) | Theo thời gian xem, mới nhất trước |
| Thường mua cùng | Khách khác thường mua thêm gì cùng sản phẩm này? | Đơn hàng đã hoàn tất | Máy chủ (backend) và cơ sở dữ liệu | Theo số đơn chứa đồng thời hai sản phẩm |
| Phụ kiện tương thích | Phụ kiện nào dùng được cho thiết bị này? | Thông số "Mã model" và "Tương thích" | Máy chủ (backend) | Khớp hoặc không khớp, không chấm điểm |
| Sản phẩm tương tự | Còn sản phẩm nào cùng loại? | Danh mục sản phẩm | Máy chủ trả danh sách cùng danh mục; giao diện loại trùng | Cùng danh mục |

Trên trang chi tiết sản phẩm, ba thành phần phụ thuộc vào sản phẩm đang xem được hiển thị thành ba khối riêng, theo thứ tự ưu tiên: thường mua cùng, phụ kiện tương thích, sản phẩm tương tự. Thành phần "đã xem gần đây" được hiển thị riêng vì nó phụ thuộc vào người xem, không phụ thuộc vào sản phẩm đang xem.

### 3.6.2. Dữ liệu đầu vào

Bảng 3.22 liệt kê dữ liệu đầu vào và điều kiện lấy dữ liệu của từng thành phần.

**Bảng 3.22.** Dữ liệu đầu vào của các thành phần gợi ý

| Thành phần | Dữ liệu đầu vào | Điều kiện lấy dữ liệu |
|---|---|---|
| Đã xem gần đây | Danh sách mã sản phẩm đã xem, lưu trên trình duyệt theo khóa riêng của từng người xem | Tối đa 12 sản phẩm gần nhất |
| Thường mua cùng | Bảng đơn hàng và bảng dòng đơn (mỗi dòng gắn với một mã đơn và một mã sản phẩm); mã sản phẩm đang xem | Chỉ tính các đơn có trạng thái hoàn tất (COMPLETED) |
| Phụ kiện tương thích | Thông số "Mã model" của sản phẩm đang xem; thông số "Tương thích" của các phụ kiện; slug và tên sản phẩm | Sản phẩm đang xem thuộc nhóm thiết bị (điện thoại, máy tính bảng, laptop hoặc đồng hồ thông minh); chỉ xét phụ kiện đang được bán |
| Sản phẩm tương tự | Danh mục của sản phẩm đang xem | Sản phẩm cùng danh mục và đang được bán |

Dữ liệu "thường mua cùng" chỉ lấy từ đơn hàng đã hoàn tất vì đây là các giao dịch thành công, phản ánh nhu cầu mua thật. Đây là phản hồi ngầm từ hành vi mua. Khác với đánh giá sao là phản hồi tường minh do khách chủ động cung cấp.

### 3.6.3. Gợi ý thường mua cùng

**Ý tưởng.** Nếu nhiều khách hàng đã mua sản phẩm A cùng với sản phẩm B trong cùng một đơn hàng, thì khi một khách khác xem A, B là sản phẩm đáng gợi ý.

**Công thức tính điểm.** Với sản phẩm đang xem A và một sản phẩm ứng viên B, điểm của B được tính theo công thức sau:

Điểm(A, B) = số đơn hàng đã hoàn tất chứa đồng thời cả A và B

Trong truy vấn cơ sở dữ liệu, điểm này được tính bằng số mã đơn phân biệt (COUNT DISTINCT) của các đơn chứa cả hai sản phẩm. Dùng số mã đơn phân biệt để một đơn mua nhiều lần cùng một sản phẩm chỉ được tính một lần.

**Cách xếp hạng.** Các sản phẩm B được sắp xếp theo điểm giảm dần. Nếu hai sản phẩm có cùng điểm thì xếp theo mã sản phẩm tăng dần, để kết quả không thay đổi giữa các lần gọi.

**Lý do chọn cách đếm số đơn.** Với một sản phẩm A cố định, tổng số đơn chứa A là một hằng số. Vì vậy, mọi cách chuẩn hóa điểm theo A (ví dụ tỷ lệ số đơn chứa cả A và B trên số đơn chứa A) đều cho cùng thứ tự xếp hạng với việc đếm trực tiếp số đơn chứa cả hai sản phẩm. Hệ thống dùng cách đếm trực tiếp vì đơn giản và giải thích được. Chỉ số lift, dùng để loại ảnh hưởng của độ phổ biến của từng sản phẩm, chưa được sử dụng và được nêu ở mục hạn chế.

**Quy trình xử lý.**

1. Nhận mã sản phẩm A và số lượng gợi ý tối đa (mặc định 8, tối đa 24).
2. Lấy các đơn hàng đã hoàn tất có chứa A.
3. Với mỗi sản phẩm B khác A xuất hiện trong các đơn đó, đếm số đơn chứa cả A và B.
4. Sắp xếp theo điểm giảm dần; hòa điểm thì theo mã sản phẩm tăng dần.
5. Lấy dư số ứng viên (tối đa 3 lần số lượng yêu cầu và không quá 72) để bù cho các sản phẩm sẽ bị loại ở bước sau.
6. Loại các sản phẩm không còn được phép bán hoặc đang bị ẩn.
7. Giữ lại tối đa số lượng yêu cầu sản phẩm đầu tiên và trả kết quả.

### 3.6.4. Gợi ý phụ kiện tương thích

**Ý tưởng.** Phụ kiện như ốp lưng, cáp sạc, kính cường lực chỉ có ý nghĩa khi dùng được cho đúng thiết bị khách đang xem. Cách này không cần dữ liệu mua hàng, nên gợi ý được ngay cả với sản phẩm mới chưa có đơn nào.

**Khóa nhận dạng.** Mỗi sản phẩm được quy về một tập khóa nhận dạng ở dạng chữ thường, bỏ dấu tiếng Việt, các ký tự khác được thay bằng dấu gạch ngang:

- Khóa của thiết bị đang xem A được tạo từ thông số "Mã model", slug và tên sản phẩm. Với tên có dung lượng ở cuối (ví dụ "256GB"), hệ thống tạo thêm khóa đã bỏ phần dung lượng.
- Khóa của phụ kiện P được tạo từ các giá trị trong thông số "Tương thích". Các giá trị này có thể cách nhau bằng dấu phẩy, chấm phẩy, dấu gạch chéo hoặc dấu gạch đứng.

**Quy tắc khớp.** Phụ kiện P được xem là tương thích với A khi có một khóa của A và một khóa của P thỏa mãn một trong hai điều kiện:

- (1) Hai khóa giống hệt nhau; hoặc
- (2) Khóa ngắn hơn có độ dài ít nhất 8 ký tự và nằm trọn trong khóa dài hơn.

Điều kiện (2) cho phép khớp khi tên hai bên khác nhau ở phần hậu tố. Ví dụ, phụ kiện ghi "iPhone 16 Pro" khớp với thiết bị có tên "iPhone 16 Pro 256GB". Ngưỡng 8 ký tự ngăn việc khớp theo các từ quá ngắn, ví dụ "iphone" hay "ipad".

**Không dùng điểm số.** Quan hệ "dùng được cho thiết bị này" chỉ có hai giá trị là khớp hoặc không khớp. Vì vậy thành phần này không xếp hạng theo điểm. Các phụ kiện khớp được hiển thị theo thứ tự trả về của danh mục.

**Quy trình xử lý.**

1. Nhận sản phẩm A. Nếu A không thuộc nhóm thiết bị thì trả danh sách rỗng.
2. Tạo tập khóa của A.
3. Duyệt các sản phẩm phụ kiện đang được bán và tạo tập khóa từ thông số "Tương thích" của từng sản phẩm.
4. Giữ các phụ kiện khớp với A theo quy tắc trên.
5. Cắt theo số lượng yêu cầu và trả kết quả.

### 3.6.5. Gợi ý sản phẩm tương tự và cơ chế dự phòng

**Sản phẩm tương tự.** Hệ thống lấy các sản phẩm cùng danh mục với sản phẩm đang xem qua API danh sách sản phẩm (chỉ trả về sản phẩm đang bán), loại chính sản phẩm đó và giữ tối đa 8 sản phẩm. Thành phần này không cần API gợi ý riêng. Đây là lớp gợi ý đơn giản nhất, nhưng luôn có kết quả khi danh mục còn sản phẩm khác.

**Thứ tự gọi dữ liệu.** Khi mở trang chi tiết sản phẩm, hệ thống lấy danh sách sản phẩm cùng danh mục, sau đó gọi đồng thời hai API "thường mua cùng" và "phụ kiện tương thích". API nào lỗi thì được xem như trả về danh sách rỗng.

**Cơ chế dự phòng.** Mỗi thành phần chỉ hoạt động khi có đủ dữ liệu riêng của nó:

- Thường mua cùng cần có đơn hàng đã hoàn tất. Khi cửa hàng mới vận hành hoặc sản phẩm mới ra mắt, chưa có dữ liệu này (vấn đề khởi đầu lạnh).
- Phụ kiện tương thích cần thông số "Mã model" và "Tương thích" được khai báo đúng.
- Sản phẩm tương tự chỉ cần cùng danh mục.

Vì vậy, hệ thống xếp ba thành phần thành ba khối độc lập theo thứ tự ưu tiên và áp dụng các quy tắc sau:

1. Hiển thị theo thứ tự: thường mua cùng, phụ kiện tương thích, sản phẩm tương tự.
2. Khối nào không có kết quả thì bị ẩn; các khối còn lại vẫn hiển thị. Nhờ vậy, khi thiếu dữ liệu mua hàng, khách vẫn thấy phụ kiện tương thích và sản phẩm tương tự.
3. Sản phẩm đã xuất hiện ở khối trước không được lặp lại ở khối sau. Việc loại trùng dựa trên mã sản phẩm. Mỗi khối hiển thị tối đa 8 sản phẩm; khối sản phẩm tương tự có thể ít hơn 8 vì bị loại các sản phẩm trùng.
4. Lỗi hoặc thiếu dữ liệu của một khối không làm lỗi trang chi tiết sản phẩm. Nếu cả ba khối đều rỗng thì khu vực gợi ý không được hiển thị.

*[Chèn Hình 3.7 vẽ theo mã PlantUML ở cuối file]*

**Hình 3.7.** Quy trình hiển thị gợi ý trên trang chi tiết sản phẩm

### 3.6.6. Ví dụ minh họa kết quả gợi ý

Ví dụ dưới đây minh họa cách hệ thống tính và hiển thị gợi ý cho sản phẩm A là "iPhone 16 Pro 256GB". Danh mục sản phẩm, thông số "Mã model" và "Tương thích" lấy từ dữ liệu mẫu của hệ thống. Số đơn hàng trong Bảng 3.23 là **số liệu giả định**, vì dữ liệu mẫu chưa có đơn hoàn tất để tính thống kê.

**Bước 1: Thường mua cùng.** Giả sử trong các đơn hàng đã hoàn tất có chứa iPhone 16 Pro 256GB, số đơn chứa đồng thời sản phẩm này với từng sản phẩm khác như Bảng 3.23.

**Bảng 3.23.** Ví dụ thống kê số đơn chứa đồng thời A và từng sản phẩm khác (số liệu giả định)

| Sản phẩm B | Số đơn chứa cả A và B (điểm) | Xếp hạng |
|---|---|---|
| Củ sạc nhanh 45W USB-C | 9 | 1 |
| Dây sạc USB-C 1m | 7 | 2 |
| AirPods Pro 2 USB-C | 4 | 3 |
| Sony WH-1000XM5 | 2 | 4 |
| iPad Air M2 11 inch 128GB WiFi | 1 | 5 |

Khối "thường mua cùng" gồm năm sản phẩm theo thứ tự trên. Trong ví dụ này không có sản phẩm nào có cùng điểm, nên không cần đến quy tắc xếp theo mã sản phẩm.

**Bước 2: Phụ kiện tương thích.** Khóa của A gồm `iphone-16-pro-256gb` (từ slug và tên), `iphone-16-pro` (từ thông số "Mã model" và từ tên đã bỏ dung lượng). Hệ thống so các khóa này với thông số "Tương thích" của các phụ kiện đang bán, như Bảng 3.24 cho thấy.

**Bảng 3.24.** Kết quả so khớp phụ kiện tương thích với iPhone 16 Pro 256GB (dữ liệu mẫu)

| Phụ kiện | Thông số "Tương thích" | Khóa của phụ kiện | Kết quả | Hiển thị ở khối 2 |
|---|---|---|---|---|
| Ốp lưng silicon iPhone 16 Pro | iPhone 16 Pro, iphone-16-pro | `iphone-16-pro` | Khớp (giống hệt khóa `iphone-16-pro` của A) | Có |
| Ốp lưng silicon Galaxy S25 Ultra | Galaxy S25 Ultra, samsung-galaxy-s25-ultra | `galaxy-s25-ultra`, `samsung-galaxy-s25-ultra` | Không khớp | Không |
| AirPods Pro 2 USB-C | iPhone, iPad, Mac | `iphone`, `ipad`, `mac` | Không khớp (các khóa dưới 8 ký tự) | Không |
| Củ sạc nhanh 45W USB-C | Điện thoại, tablet | `dien-thoai`, `tablet` | Không khớp | Không |

Ốp lưng iPhone 16 Pro không nằm trong danh sách thường mua cùng ở khối 1, nên được giữ lại và hiển thị ở khối 2.

**Bước 3: Sản phẩm tương tự.** Hệ thống lấy các sản phẩm khác cùng danh mục "điện thoại" đang bán, bao gồm Samsung Galaxy S25 Ultra 256GB, Xiaomi 15 256GB, iPhone 16 128GB, OPPO Reno13 5G 256GB, Samsung Galaxy A56 5G 128GB và vivo V40 5G 256GB. Khối này hiển thị tối đa 8 sản phẩm nên cả sáu sản phẩm đều được hiển thị.

**Bảng 3.25.** Kết quả hiển thị cuối cùng trên trang chi tiết iPhone 16 Pro 256GB

| Khối | Sản phẩm hiển thị |
|---|---|
| Thường mua cùng | Củ sạc nhanh 45W USB-C; Dây sạc USB-C 1m; AirPods Pro 2 USB-C; Sony WH-1000XM5; iPad Air M2 11 inch 128GB WiFi |
| Phụ kiện tương thích | Ốp lưng silicon iPhone 16 Pro |
| Sản phẩm tương tự | Samsung Galaxy S25 Ultra 256GB; Xiaomi 15 256GB; iPhone 16 128GB; OPPO Reno13 5G 256GB; Samsung Galaxy A56 5G 128GB; vivo V40 5G 256GB |

**Trường hợp thiếu dữ liệu.** Nếu A là sản phẩm mới chưa có đơn hoàn tất nào chứa A, khối "thường mua cùng" bị ẩn. Trang vẫn hiển thị khối phụ kiện tương thích và khối sản phẩm tương tự, không bị trống và không báo lỗi.

### 3.6.7. Gợi ý đã xem gần đây

Thành phần này chạy hoàn toàn trên trình duyệt, theo các bước sau:

1. Khi khách mở trang chi tiết một sản phẩm, mã sản phẩm được đưa lên đầu danh sách lịch sử.
2. Nếu sản phẩm đã có trong danh sách thì được chuyển lên đầu, không xuất hiện hai lần.
3. Danh sách chỉ giữ 12 sản phẩm mới nhất.
4. Khi hiển thị, sản phẩm đang xem được loại khỏi danh sách.
5. Khách có thể xóa từng mục hoặc xóa toàn bộ lịch sử.

Danh sách được lưu riêng cho từng người xem, nên khách vãng lai và từng tài khoản có lịch sử riêng. Thành phần này không dùng bảng nào trên cơ sở dữ liệu.

### 3.6.8. Hạn chế

- **Dữ liệu đơn hàng còn ít.** Công thức thường mua cùng chỉ đếm số đơn, nên khi dữ liệu còn ít, một cặp sản phẩm chỉ xuất hiện trong một đơn cũng có điểm và có thể chỉ là ngẫu nhiên. Hệ thống chưa đặt ngưỡng số đơn tối thiểu và chưa dùng chỉ số lift để loại ảnh hưởng của sản phẩm phổ biến.
- **Phụ thuộc vào thông số khai báo.** Gợi ý phụ kiện phụ thuộc vào việc nhập đúng thông số "Mã model" và "Tương thích". Quy tắc khớp theo độ dài có giới hạn, nhưng vẫn có trường hợp khớp sai. Ví dụ, thiết bị iPhone 16 128GB có khóa `iphone-16` (dài 9 ký tự), khóa này nằm trọn trong khóa `iphone-16-pro` của ốp lưng iPhone 16 Pro, nên ốp lưng này bị hiển thị là tương thích. Cách khắc phục là khai báo đầy đủ thông số "Mã model" hoặc mở rộng quy tắc so khớp theo ranh giới từ; đây là hướng phát triển.
- **Chưa cá nhân hóa theo tài khoản.** Gợi ý thường mua cùng giống nhau với mọi khách hàng. Lịch sử xem chỉ được lưu trên từng trình duyệt và không đồng bộ giữa các thiết bị.
- **Chưa dùng đánh giá sao.** Điểm đánh giá của khách chưa được đưa vào việc xếp hạng gợi ý.

Các hạn chế trên là cơ sở để đề xuất hướng phát triển tiếp theo cho hệ thống gợi ý, gồm bổ sung dữ liệu đơn hàng đủ lớn, chuẩn hóa thông số phụ kiện và cá nhân hóa theo tài khoản.

---

# MÃ PLANTUML (không copy vào báo cáo)

## Hình 3.7: Quy trình hiển thị gợi ý trên trang chi tiết sản phẩm

```plantuml
@startuml
skinparam shadowing false
title Quy trình hiển thị gợi ý trên trang chi tiết sản phẩm
start
:Khách mở trang chi tiết sản phẩm A;
:Lấy thông tin sản phẩm A;
:Lấy danh sách sản phẩm cùng danh mục với A\n(bỏ chính A, giữ tối đa 8);
fork
  :Gọi API "Thường mua cùng"\n(điểm = số đơn hoàn tất chứa cả A và B);
fork again
  :Gọi API "Phụ kiện tương thích"\n(khớp khóa Mã model và Tương thích);
end fork
:API nào lỗi thì nhận danh sách rỗng;
:Khối 1 = thường mua cùng (tối đa 8);
:Khối 2 = phụ kiện tương thích,\nbỏ sản phẩm đã có ở khối 1 (tối đa 8);
:Khối 3 = sản phẩm cùng danh mục,\nbỏ sản phẩm đã có ở khối 1 và 2;
if (Khối 1 có sản phẩm?) then (có)
  :Hiển thị khối "Thường mua cùng";
else (không)
endif
if (Khối 2 có sản phẩm?) then (có)
  :Hiển thị khối "Phụ kiện tương thích";
else (không)
endif
if (Khối 3 có sản phẩm?) then (có)
  :Hiển thị khối "Sản phẩm tương tự";
else (không)
endif
stop
@enduml
```
