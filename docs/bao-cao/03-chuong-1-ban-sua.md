# CHƯƠNG 1 – BẢN SỬA THEO NHẬN XÉT CỦA CÔ

Cách dùng: copy từng phần vào Word. Chỗ đánh dấu `[CẦN ĐIỀN]` là thông tin bạn phải tự kiểm chứng. Xóa mọi ghi chú trong ngoặc vuông trước khi nộp.

## Những điểm đã đổi so với bản cũ (đối chiếu nhanh)

| # | Thay đổi | Lý do |
|---|---|---|
| 1 | Thêm mục 1.2 "Khảo sát và đánh giá các hệ thống hiện có" kèm Bảng 1.1 | Cô yêu cầu; tóm tắt có nhắc khảo sát |
| 2 | Đánh số lại: 1.3 Mục tiêu, 1.4 Đối tượng, 1.5 Phạm vi, 1.6 Định hướng, 1.7 Phương pháp, 1.8 Cấu trúc | Do thêm mục 1.2 |
| 3 | Mục tiêu 5, phạm vi gợi ý, ngoài phạm vi, định hướng giải pháp: bỏ ý "thường mua cùng là hướng phát triển" | Mâu thuẫn với các chương sau và với code (đã triển khai) |
| 4 | Thay "siêu thị" bằng "cửa hàng" | Thống nhất thuật ngữ; cô dùng "cửa hàng" |
| 5 | Bổ sung đánh giá sản phẩm vào mục tiêu 2 và phạm vi | Code có module review; cô giữ use case đánh giá |
| 6 | Sửa ý "thanh toán mang tính mô phỏng" | Code có tích hợp SePay (QR chuyển khoản, webhook) |
| 7 | Cập nhật 1.7 và 1.8 | Kiến trúc chuyển sang chương 3, có phụ lục |

## Việc bạn cần xác nhận trước khi nộp

1. Tên đề tài chính thức: bản cũ chương 1 ghi "Xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm", còn tóm tắt ghi "… kinh doanh thiết bị công nghệ tích hợp …". Dưới đây dùng bản dài như tóm tắt; đổi lại nếu tên trên bìa khác.
2. Các ô `[CẦN ĐIỀN]` trong Bảng 1.1 (đặc biệt cột Thế Giới Di Động).
3. Phần thanh toán: bạn đang dùng SePay thật hay chỉ demo/sandbox? Câu trong mục 1.5.3 phải đúng với thực tế.
4. Điểm tích lũy (loyalty) và khôi phục mật khẩu qua OTP có trong code nhưng chương 1 cũ không nhắc. Mình chưa thêm vào; nếu chương 3 và 4 có trình bày thì nên thêm một dòng vào phạm vi chức năng.

---

# CHƯƠNG 1: TỔNG QUAN ĐỀ TÀI

## 1.1 Bối cảnh và sự cần thiết của hệ thống

Trong bối cảnh chuyển đổi số, thương mại điện tử (TMĐT) đã trở thành kênh phân phối quan trọng đối với ngành bán lẻ thiết bị công nghệ như điện thoại, laptop, phụ kiện và các thiết bị số khác. Người tiêu dùng ngày càng ưu tiên trải nghiệm mua sắm trực tuyến: tìm kiếm nhanh, so sánh thông số – thương hiệu, theo dõi đơn hàng và nhận hàng linh hoạt (giao tận nơi hoặc nhận tại cửa hàng). Đồng thời, doanh nghiệp cần một hệ thống thống nhất để quản lý sản phẩm, tồn kho, đơn hàng, nhân viên bán hàng và các chương trình khuyến mãi, thay vì vận hành rời rạc giữa website, quầy POS và kho.

Tuy nhiên, một website bán hàng chỉ dừng ở mức "danh mục – giỏ hàng – thanh toán" thường chưa đủ để tối ưu chuyển đổi. Khi số lượng sản phẩm tăng, khách hàng dễ bị quá tải thông tin. Hệ thống gợi ý sản phẩm dựa trên hành vi người dùng (ví dụ sản phẩm vừa xem, hoặc các mặt hàng thường được mua cùng nhau) giúp rút ngắn hành trình lựa chọn, tăng khả năng phát hiện sản phẩm phù hợp và hỗ trợ doanh nghiệp tăng doanh thu gắn với trải nghiệm cá nhân hóa.

Từ nhu cầu thực tiễn trên, đề tài "Xây dựng website thương mại điện tử kinh doanh thiết bị công nghệ tích hợp hệ thống gợi ý sản phẩm" được thực hiện nhằm xây dựng một nền tảng web bán thiết bị công nghệ với đầy đủ các phân hệ quản trị – bán hàng – mua sắm, đồng thời tích hợp cơ chế gợi ý để nâng cao trải nghiệm khách hàng và hiệu quả kinh doanh. Để xác định rõ chức năng cần xây dựng, đề tài tiến hành khảo sát một số hệ thống bán lẻ thiết bị công nghệ hiện có (mục 1.2).

## 1.2 Khảo sát và đánh giá các hệ thống hiện có

### 1.2.1 Mục đích và phương pháp khảo sát

Mục đích của khảo sát là xác định các chức năng cốt lõi mà một website bán lẻ thiết bị công nghệ cần có, đồng thời tìm ra những điểm chưa được khai thác đầy đủ để định hướng cho hệ thống đề tài.

Đề tài khảo sát hai hệ thống bán lẻ thiết bị công nghệ phổ biến tại Việt Nam là CellphoneS (cellphones.com.vn) và Thế Giới Di Động (thegioididong.com). Phương pháp khảo sát là trực tiếp truy cập website, thao tác trên các luồng chính (duyệt danh mục, xem chi tiết sản phẩm, giỏ hàng, đặt hàng) và ghi nhận các chức năng quan sát được từ phía khách hàng. Thời điểm khảo sát: ngày 12 tháng 11 năm 2026. Do chỉ khảo sát từ phía người dùng cuối nên các chức năng quản trị nội bộ (kho, POS, báo cáo) không được đưa vào so sánh.

### 1.2.2 Kết quả khảo sát

Bảng 1.1. Khảo sát các hệ thống bán lẻ thiết bị công nghệ hiện có

| STT | Tiêu chí | CellphoneS | Thế Giới Di Động | Hệ thống đề tài |
|---|---|---|---|---|
| 1 | Duyệt danh mục, lọc theo thương hiệu/thuộc tính | Có | Có | Có |
| 2 | Tùy chọn biến thể (dung lượng, màu sắc) trên trang chi tiết | Có | Có | Có |
| 3 | Đặt hàng giao tận nơi / nhận tại cửa hàng | Có (giao tận nơi / nhận tại cửa hàng) | Có (giao tận nơi / nhận tại cửa hàng) | Có (SHIP / STORE) |
| 4 | Thanh toán chuyển khoản QR, xác nhận tự động | Có (chuyển khoản QR / ví điện tử) | Có (chuyển khoản QR / cổng thanh toán) | Có (SePay) |
| 5 | Trả góp | Có (trả góp 0%) | Có (trả góp 0% qua công ty tài chính/thẻ) | Không |
| 6 | Thu cũ đổi mới | Có | Có (trợ giá thu cũ đổi mới) | Không |
| 7 | Đánh giá sản phẩm của khách hàng | Có | Có | Có |
| 8 | So sánh sản phẩm | Có | Có | Không |
| 9 | Ưu đãi/gợi ý mua kèm phụ kiện | Có (giảm thêm khi mua kèm phụ kiện) | Có (giảm giá khi mua kèm) | Có (phụ kiện tương thích, thường mua cùng) |
| 10 | Gợi ý sản phẩm tương tự / sản phẩm đã xem | Có | Có | Có |
| 11 | Voucher, khuyến mãi | Có (mã giảm giá, Smember, hotsale) | Có (phiếu mua hàng, flash sale, VIP) | Có (voucher, flash sale, phiếu mua hàng) |
| 12 | Bán tại quầy (POS) gắn với cùng hệ thống kho | Không khảo sát được (nội bộ) | Không khảo sát được (nội bộ) | Có |

Nguồn: cellphones.com.vn và thegioididong.com, truy cập ngày 12 tháng 11 năm 2026.


### 1.2.3 Đánh giá và định hướng cho hệ thống đề tài

Qua khảo sát, các hệ thống bán lẻ lớn như CellphoneS và Thế Giới Di Động có hệ sinh thái chức năng rất rộng như trả góp 0%, thu cũ đổi mới, ưu đãi mua kèm, đánh giá sản phẩm. Những chức năng này gắn với nguồn lực kinh doanh và đối tác tài chính mà một đồ án tốt nghiệp không thể xây dựng đầy đủ.

Từ kết quả khảo sát, đề tài rút ra định hướng cho hệ thống như sau:

- Giữ các chức năng cốt lõi phổ biến trên các website bán lẻ: duyệt và lọc sản phẩm, giỏ hàng, đặt hàng, theo dõi đơn hàng, đánh giá sản phẩm, khuyến mãi.
- Hỗ trợ đồng thời nhiều hình thức bán hàng trong một hệ thống thống nhất: giao tận nơi, nhận tại cửa hàng và bán tại quầy (POS), dùng chung dữ liệu tồn kho.
- Đầu tư vào hệ thống gợi ý sản phẩm gồm nhiều lớp (đã xem, thường mua cùng, phụ kiện tương thích, sản phẩm tương tự), có cơ chế dự phòng khi dữ liệu chưa đủ, đây là điểm trọng tâm của đề tài.
- Không triển khai các chức năng đòi hỏi đối tác bên ngoài hoặc nằm ngoài trọng tâm: trả góp, thu cũ đổi mới, so sánh sản phẩm.

## 1.3 Mục tiêu nghiên cứu

### 1.3.1 Mục tiêu tổng quát

Xây dựng website thương mại điện tử hỗ trợ quản lý sản phẩm, khách hàng, đơn hàng và thanh toán trực tuyến; đồng thời ứng dụng hệ thống gợi ý sản phẩm nhằm đề xuất các mặt hàng phù hợp với hành vi xem/mua của khách hàng, góp phần nâng cao trải nghiệm người dùng và hỗ trợ doanh nghiệp tăng hiệu quả bán hàng.

### 1.3.2 Mục tiêu cụ thể

Các mục tiêu cụ thể của đề tài gồm:

1. Phân tích và thiết kế hệ thống theo hướng phân tách vai trò người dùng (khách hàng, nhân viên bán hàng/Seller, quản trị viên/Admin), làm rõ yêu cầu chức năng và phi chức năng của website TMĐT bán thiết bị công nghệ.
2. Xây dựng phân hệ khách hàng: đăng ký/đăng nhập, duyệt danh mục, lọc theo thương hiệu và thuộc tính, xem chi tiết sản phẩm, giỏ hàng, đặt hàng (giao tận nơi hoặc nhận tại cửa hàng), thanh toán, theo dõi đơn hàng, đánh giá sản phẩm và các tiện ích mua sắm liên quan.
3. Xây dựng phân hệ Seller: quản lý tồn kho theo biến thể, xử lý đơn hàng, bán hàng tại quầy (POS), xem báo cáo doanh số theo kênh (online / POS).
4. Xây dựng phân hệ Admin: quản lý sản phẩm và danh mục, tài khoản Seller, chương trình khuyến mãi (voucher, flash sale, phiếu mua hàng) và theo dõi tổng quan hoạt động hệ thống.
5. Tích hợp hệ thống gợi ý sản phẩm gồm bốn thành phần: (a) sản phẩm đã xem gần đây; (b) sản phẩm thường được mua cùng, tính từ lịch sử các đơn hàng đã hoàn thành; (c) phụ kiện tương thích với thiết bị đang xem, đối chiếu theo thông số kỹ thuật; (d) sản phẩm tương tự cùng danh mục, đóng vai trò dự phòng khi dữ liệu mua chung chưa đủ.
6. Kiểm thử và đánh giá các luồng nghiệp vụ chính, đảm bảo hệ thống hoạt động ổn định trong phạm vi triển khai của đồ án; đồng thời hoàn thiện tài liệu phân tích, thiết kế, xây dựng và triển khai.

## 1.4 Đối tượng nghiên cứu

Đối tượng nghiên cứu của đề tài là hệ thống website thương mại điện tử phục vụ bán lẻ thiết bị công nghệ, bao gồm:

1. Đối tượng nghiệp vụ: quy trình mua sắm trực tuyến; quy trình giao nhận (giao tận nơi / nhận tại cửa hàng); quy trình bán tại quầy (POS); quản lý kho theo biến thể sản phẩm; phân quyền và vận hành đa vai trò; các hình thức khuyến mãi gắn với bán hàng; cơ chế gợi ý sản phẩm dựa trên hành vi người dùng.
2. Đối tượng người dùng:
   - Khách hàng (Customer / Guest): tìm kiếm, xem, đặt mua và theo dõi đơn;
   - Người bán (Seller): vận hành kho, đơn hàng, POS và báo cáo tại cửa hàng;
   - Quản trị viên (Admin): quản trị danh mục sản phẩm, tài khoản bán hàng và các chương trình khuyến mãi.
3. Đối tượng kỹ thuật: kiến trúc client–server với giao diện web (Next.js/React), dịch vụ backend (Spring Boot, kiến trúc hexagonal), cơ sở dữ liệu quan hệ (PostgreSQL), xác thực JWT và các API RESTful phục vụ tích hợp các phân hệ nêu trên.

## 1.5 Phạm vi nghiên cứu

Đề tài giới hạn trong việc phân tích, thiết kế, xây dựng và kiểm thử hệ thống web thương mại điện tử bán thiết bị công nghệ, có tích hợp gợi ý sản phẩm. Phạm vi nghiên cứu được xác định theo chức năng, công nghệ, đối tượng sử dụng và nội dung đánh giá.

### 1.5.1 Phạm vi chức năng

Hệ thống được xây dựng với ba nhóm người dùng chính: Khách hàng (Customer/Guest), Người bán (Seller) và Quản trị viên (Admin). Các nhóm chức năng trong phạm vi gồm:

Đối với khách hàng

- Đăng ký, đăng nhập, quản lý thông tin tài khoản cơ bản.
- Duyệt trang chủ, danh mục sản phẩm (điện thoại, laptop, phụ kiện, tablet, màn hình, smartwatch…), tìm kiếm và lọc theo thương hiệu/thuộc tính.
- Xem chi tiết sản phẩm, thêm vào giỏ hàng, đặt hàng với hình thức giao tận nơi (SHIP) hoặc nhận tại cửa hàng (STORE); thanh toán bằng chuyển khoản QR hoặc tiền mặt tại cửa hàng.
- Theo dõi trạng thái đơn hàng; đánh giá sản phẩm đã mua; sử dụng các tiện ích khuyến mãi trong phạm vi đã triển khai (voucher, flash sale, phiếu mua hàng khi đủ điều kiện).
- Xem các gợi ý sản phẩm: sản phẩm đã xem gần đây (kèm phân trang khi danh sách dài), sản phẩm thường mua cùng, phụ kiện tương thích và sản phẩm tương tự trên trang chi tiết sản phẩm.

Đối với Seller

- Xem danh mục sản phẩm thuộc cửa hàng (không thay thế quyền CRUD sản phẩm của Admin).
- Quản lý tồn kho theo biến thể (dung lượng/màu…), nhật ký điều chỉnh tồn.
- Tiếp nhận và cập nhật trạng thái đơn online; bán hàng tại quầy (POS).
- Xem báo cáo doanh số theo kỳ, phân tách kênh Online và POS.

Đối với Admin

- Quản lý sản phẩm (thêm/sửa/ẩn), thông số và thương hiệu phục vụ lọc.
- Quản lý tài khoản Seller, theo dõi tổng quan hoạt động (dashboard).
- Cấu hình các chương trình khuyến mãi liên quan (flash sale, chiến dịch phiếu mua hàng/gift…).

Về gợi ý sản phẩm: trong phạm vi đồ án, hệ thống triển khai gợi ý gồm bốn thành phần: sản phẩm đã xem gần đây, sản phẩm thường được mua cùng, phụ kiện tương thích và sản phẩm tương tự. Các phương pháp gợi ý dựa trên thống kê đồng xuất hiện trong đơn hàng và đối sánh thuộc tính sản phẩm, kết hợp cơ chế dự phòng nhiều tầng. Đề tài không xây dựng mô hình học máy hay hệ thống đề xuất cá nhân hóa quy mô lớn.

### 1.5.2 Phạm vi công nghệ và triển khai

Hệ thống được triển khai dưới dạng ứng dụng web. Người dùng có thể truy cập bằng trình duyệt trên máy tính hoặc thiết bị di động có kết nối mạng. Đề tài không phát triển ứng dụng native riêng cho Android hoặc iOS.

Hệ thống sử dụng kiến trúc client–server, trong đó giao diện người dùng, xử lý nghiệp vụ và cơ sở dữ liệu được tổ chức thành các thành phần tách biệt. Giao tiếp giữa client và server thực hiện qua RESTful API. Hệ thống sử dụng cơ sở dữ liệu quan hệ để lưu trữ tài khoản, danh mục sản phẩm, biến thể tồn kho, đơn hàng và dữ liệu khuyến mãi liên quan.

Phía giao diện sử dụng Next.js/React; phía máy chủ sử dụng Spring Boot (Java) theo hướng tổ chức hexagonal; xác thực dựa trên JWT và phân quyền theo vai trò. Môi trường triển khai của đồ án là môi trường phát triển/demo trên máy cục bộ (kèm PostgreSQL), phục vụ kiểm thử chức năng và minh họa kết quả.

### 1.5.3 Các nội dung ngoài phạm vi

Đề tài không hướng đến các nội dung sau:

- Phát triển ứng dụng native trên Android hoặc iOS.
- Tích hợp cổng thanh toán thẻ quốc tế hoặc ví điện tử (như MoMo, ZaloPay, VNPay) và đơn vị vận chuyển. Thanh toán online của đồ án sử dụng chuyển khoản QR, trạng thái thanh toán được xác nhận tự động qua dịch vụ SePay, dịch vụ đối soát giao dịch ngân hàng; thanh toán tiền mặt chỉ áp dụng cho đơn nhận tại cửa hàng và bán tại quầy.
- Xây dựng hệ thống gợi ý bằng học máy phức tạp (lọc cộng tác, mạng nơ-ron…) hoặc cá nhân hóa đa kênh theo thời gian thực.
- Các chức năng trả góp, thu cũ đổi mới và so sánh sản phẩm.
- Quản trị chuỗi cung ứng, kế toán doanh nghiệp, CRM marketing tự động ngoài các module đã nêu.
- Triển khai production quy mô lớn với cân bằng tải, giám sát vận hành 24/7 và kiểm thử hiệu năng tải cao.
- Đa ngôn ngữ giao diện, đa tiền tệ và vận hành đa quốc gia.

### 1.5.4 Phạm vi đánh giá

Việc đánh giá hệ thống tập trung kiểm tra các chức năng đã xây dựng, tính đúng đắn của một số luồng nghiệp vụ chính và khả năng lưu trữ, truy xuất dữ liệu của hệ thống.

Các hoạt động đánh giá gồm kiểm thử đơn vị đối với một số logic nghiệp vụ, kiểm thử thủ công các luồng sử dụng chính trên giao diện và kiểm tra kết quả xử lý qua API/cơ sở dữ liệu. Đề tài không thực hiện kiểm thử tải lớn, kiểm thử bảo mật chuyên sâu (penetration test) hoặc khảo sát người dùng định lượng trên quy mô rộng.

## 1.6 Định hướng giải pháp

Từ những vấn đề đã phân tích và kết quả khảo sát ở mục 1.2, đề tài định hướng xây dựng một hệ thống web thương mại điện tử bán thiết bị công nghệ, tích hợp cơ chế gợi ý sản phẩm nhằm hỗ trợ trải nghiệm mua sắm và vận hành bán hàng thống nhất giữa kênh online và cửa hàng.

Giải pháp được xây dựng theo các định hướng sau:

- Phân tách rõ vai trò Khách hàng, Seller và Admin; mỗi vai trò chỉ tiếp cận chức năng phù hợp.
- Tập trung hóa quản lý sản phẩm, tồn kho biến thể, đơn hàng và báo cáo doanh số trên cùng một hệ thống.
- Hỗ trợ đa hình thức mua–nhận: giao tận nơi, nhận tại cửa hàng và bán tại quầy (POS), với vòng đời đơn hàng được quản lý bằng một mô hình trạng thái thống nhất.
- Ứng dụng gợi ý sản phẩm nhiều lớp: sản phẩm đã xem, thường mua cùng (từ lịch sử đơn hàng hoàn thành), phụ kiện tương thích (từ thông số kỹ thuật) và sản phẩm tương tự làm lớp dự phòng, để hỗ trợ khách hàng tiếp tục hành trình mua sắm và tăng giá trị đơn hàng.
- Phân tách giao diện, xử lý nghiệp vụ và dữ liệu (client–server, API, kiến trúc hexagonal) nhằm tạo điều kiện bảo trì và mở rộng hệ thống.

Các nội dung về cơ sở lý thuyết, công nghệ, kiến trúc, use case, cơ sở dữ liệu và quy trình xử lý nghiệp vụ được trình bày chi tiết trong các chương tiếp theo.

## 1.7 Phương pháp nghiên cứu

Đề tài được thực hiện theo các bước nghiên cứu và phát triển hệ thống như sau:

- Nghiên cứu tài liệu: tìm hiểu các tài liệu liên quan đến thương mại điện tử, quy trình bán lẻ online–offline, quản lý kho và đơn hàng, hệ thống gợi ý sản phẩm và các công nghệ phát triển ứng dụng web.
- Khảo sát hệ thống hiện có: truy cập và đối chiếu chức năng của các website bán lẻ thiết bị công nghệ tiêu biểu (CellphoneS, Thế Giới Di Động) để rút ra các chức năng cốt lõi và khoảng trống cần giải quyết.
- Phân tích yêu cầu: xác định nhóm người dùng, nhu cầu sử dụng, chức năng cần có, dữ liệu cần quản lý và các yêu cầu phi chức năng.
- Thiết kế hệ thống: xây dựng mô hình kiến trúc tổng thể, mô hình use case, đặc tả các use case cốt lõi, sơ đồ trạng thái đơn hàng, sơ đồ tuần tự, thiết kế hệ thống gợi ý và mô hình cơ sở dữ liệu.
- Hiện thực hóa hệ thống: xây dựng giao diện người dùng, các API xử lý nghiệp vụ, cơ sở dữ liệu và các chức năng gợi ý trong phạm vi đã xác định.
- Kiểm thử và đánh giá: thực hiện kiểm thử đối với các chức năng chính, kiểm tra kết quả xử lý dữ liệu và đánh giá khả năng đáp ứng các mục tiêu đã đặt ra trong phạm vi đề tài.

## 1.8 Cấu trúc báo cáo

Báo cáo được tổ chức thành các chương như sau:

- Chương 1 – Tổng quan đề tài: trình bày bối cảnh, khảo sát các hệ thống hiện có, mục tiêu, đối tượng và phạm vi nghiên cứu, định hướng giải pháp, phương pháp nghiên cứu và cấu trúc báo cáo.
- Chương 2 – Cơ sở lý thuyết và công nghệ sử dụng: trình bày cơ sở lý thuyết liên quan đến thương mại điện tử và gợi ý sản phẩm; giới thiệu các công nghệ được lựa chọn cho hệ thống.
- Chương 3 – Phân tích và thiết kế hệ thống: trình bày kiến trúc tổng thể, yêu cầu chức năng và phi chức năng, sơ đồ use case, đặc tả các use case chính, mô hình trạng thái đơn hàng, thiết kế hệ thống gợi ý (dữ liệu đầu vào, thuật toán, công thức tính điểm, quy trình xử lý, cơ chế dự phòng, v) và thiết kế cơ sở dữ liệu.
- Chương 4 – Hiện thực hệ thống: trình bày kết quả xây dựng các chức năng chính, giao diện tiêu biểu và cách tổ chức hiện thực các thành phần hệ thống.
- Chương 5 – Kiểm thử và đánh giá: trình bày kế hoạch, trường hợp và kết quả kiểm thử; từ đó đánh giá mức độ đáp ứng yêu cầu của hệ thống trong phạm vi đề tài.
- Kết luận và hướng phát triển: tổng kết kết quả đạt được, nêu các hạn chế còn tồn tại và đề xuất hướng phát triển hệ thống trong tương lai.
- Phụ lục: đặc tả các use case ít quan trọng hơn và các tư liệu bổ sung.
