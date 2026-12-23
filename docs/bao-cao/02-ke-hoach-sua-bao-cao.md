# KẾ HOẠCH SỬA BÁO CÁO THEO NHẬN XÉT CỦA GIẢNG VIÊN

Sinh viên: Tô Thái An (MSSV 22010038)
GVHD: TS. Nguyễn Thị Thùy Liên

Nguyên tắc làm việc: chỉ sửa khi sinh viên yêu cầu từng mục. Sinh viên gửi từng chương để sửa dần. Không can thiệp vào code dự án, chỉ sửa báo cáo Word.

---

## NHẬN XÉT GỐC CỦA CÔ (nguyên văn, để đối chiếu)

1. Nên bổ sung mục Khảo sát và đánh giá các hệ thống hiện có (lập bảng khảo sát), trong tóm tắt có đề cập mà nội dung không có, bổ sung vào chương 1.
2. Chuyển mục 2.3 Kiến trúc tổng thể của hệ thống sang Chương 3.
3. Chương 3 không cần trình bày tất cả các use case, chỉ cần giữ lại một số use case chính, các use case ít quan trọng có thể đưa xuống phụ lục.
4. Các use case chính: duyệt và xem sản phẩm, quản lý giỏ hàng, theo dõi đơn hàng, quản lý danh mục sản phẩm, quản lý khuyến mãi (giữ lại nhưng ngắn gọn).
5. Các use case giữ lại: đặt hàng, thanh toán, gợi ý theo lịch sử xem, gợi ý sản phẩm thường mua cùng, đánh giá sản phẩm, quản lý kho, quản lý đơn hàng.
6. Bổ sung biểu đồ trạng thái đơn hàng vì hệ thống hỗ trợ nhiều hình thức bán hàng: giao tận nơi, nhận tại cửa hàng và bán tại quầy. Minh họa bằng sơ đồ.
7. Xem lại font chữ của mục lục, nhất quán font chữ.
8. Đặc biệt, hệ thống gợi ý sản phẩm là nội dung chính trong tên đề tài nhưng phần trình bày còn sơ sài. Em cần mô tả rõ dữ liệu đầu vào, thuật toán, công thức tính điểm, quy trình xử lý, cơ chế dự phòng và ví dụ minh họa kết quả gợi ý.
9. Ngoài ra xem thêm các comment trực tiếp trong báo cáo, rà soát lại toàn bộ báo cáo.

Yêu cầu của sinh viên: quét và sửa hết theo các yêu cầu trên.

---

## Bước 0: Chuẩn bị

- [ ] Gửi file Word của báo cáo, hoặc PDF xuất với tùy chọn "Document showing markup", để xem bình luận trực tiếp của cô.
- [x] Khảo sát hai website đối thủ (Thế Giới Di Động, CellphoneS) để điền bảng so sánh. XONG (không cần ảnh chụp, đã ghi nguồn và ngày truy cập)

> Lưu ý: bảng so sánh ở bảng 1.1 trước đây được viết dựa trên hiểu biết chung, chưa kiểm chứng. Cần khảo sát thật trước khi đưa vào báo cáo.

---

## Chương 1: Tổng quan

- [x] Thêm mục 1.2 "Khảo sát và đánh giá các hệ thống hiện có" kèm bảng so sánh (cô yêu cầu). XONG
- [x] Điền bảng khảo sát theo kết quả thật (khảo sát ngày 12/11/2026). XONG
- [x] Đánh số lại 1.3 đến 1.8 sau khi thêm mục mới. XONG
- [x] Sửa mâu thuẫn về gợi ý (XONG): mục tiêu cụ thể số 5, phạm vi chức năng, ngoài phạm vi và định hướng giải pháp đang ghi gợi ý "thường mua cùng" là việc tương lai, trong khi code và các chương sau đã làm.
- [ ] Sửa tóm tắt: bỏ hoặc sửa chữ "so sánh sản phẩm" vì chức năng này không có trong code.
- [x] Đối chiếu tóm tắt với nội dung: chương 1 nay đã có phần khảo sát mà tóm tắt nhắc tới. XONG (tóm tắt vẫn phải sửa ở bước cuối)

---

## Chương 2: Cơ sở lý thuyết

Bản sửa nằm ở `04-chuong-2-ban-sua.md` (bạn cần dán vào Word và kiểm tra).

- [x] Viết bổ sung 2.2 với độ đo support, confidence, lift và lý do chọn cách đếm đồng xuất hiện. XONG (2.2.3)
- [x] Thêm nội dung gợi ý theo thuộc tính (cho phụ kiện tương thích) và vấn đề khởi đầu lạnh (cold start). XONG (2.2.1, 2.2.4)
- [x] Sửa số mục "2.3.2. Nguyên tắc thiết kế gợi ý" đang nằm dưới 2.2 thành 2.2.6 (do mở rộng thành 2.2.1 đến 2.2.6). XONG
- [x] Chuyển mục 2.3 "Kiến trúc tổng thể của hệ thống" sang chương 3 (cô yêu cầu). XONG (thành 3.1 trong `04-chuong-2-ban-sua.md`; còn phải dán vào chương 3 và sửa Hình 3.1)
- [x] Đánh lại mục công nghệ cũ 2.4 thành 2.3. XONG
- [x] Bỏ "kiểu 1/kiểu 2", bỏ ý "gợi ý mua kèm là định hướng phát triển", sửa mục JWT (API gợi ý là công khai), thêm 2.3.6 SePay. XONG

---

## Chương 3: Phân tích và thiết kế  (bản sửa: `05-chuong-3-ban-sua.md` - chờ bạn kiểm tra, chèn hình trong Word)

### 3.1 Kiến trúc tổng thể (chuyển từ 2.3)
- [x] Đưa nội dung và hình kiến trúc vào đầu chương 3.
- [x] Đổi Hình 2.1 thành Hình 3.1 và Bảng 2.1 thành Bảng 3.1 (nếu có).

### 3.2 Use case (cô yêu cầu giữ lại một số use case chính)
- [x] Giữ chi tiết: đặt hàng, thanh toán, gợi ý theo lịch sử xem, gợi ý sản phẩm thường mua cùng, đánh giá sản phẩm, quản lý kho, quản lý đơn hàng.
- [x] Tóm tắt ngắn gọn (một bảng): duyệt và xem sản phẩm, quản lý giỏ hàng, theo dõi đơn hàng, quản lý danh mục sản phẩm, quản lý khuyến mãi.
- [x] Chuyển xuống phụ lục: các use case ít quan trọng (đăng ký, đăng nhập/đăng xuất, hồ sơ cá nhân, quên mật khẩu, v.v.).

### 3.3 Biểu đồ trạng thái đơn hàng (cô yêu cầu)
- [x] Thêm mục "Mô hình trạng thái đơn hàng" với sơ đồ cho ba hình thức: giao tận nơi (SHIP), nhận tại cửa hàng (STORE) và bán tại quầy (POS).
- [x] Bảng mô tả ý nghĩa từng trạng thái.
- [x] Bám theo code:
  - Đơn chuyển khoản QR bắt đầu ở PENDING; khi SePay xác nhận thì chuyển sang PROCESSING.
  - Đơn tiền mặt tại cửa hàng (STORE_CASH) bắt đầu ở PROCESSING.
  - Đơn POS được tạo ở trạng thái COMPLETED.
  - Hủy chỉ được từ PENDING hoặc PROCESSING.
  - COMPLETED và CANCELLED là trạng thái kết thúc.

### 3.4 Thiết kế hệ thống gợi ý (cô yêu cầu đặc biệt, đây là trọng tâm đề tài)
- [x] Dữ liệu đầu vào: lịch sử đơn hàng COMPLETED, chi tiết đơn, thông số kỹ thuật (mã model, tương thích), danh mục sản phẩm, lịch sử xem ở phía trình duyệt.
- [x] Thuật toán và công thức tính điểm:
  - Thường mua cùng: đếm số đơn hoàn thành có cả hai sản phẩm, sắp xếp giảm dần theo số đơn, sau đó theo mã sản phẩm.
  - Phụ kiện tương thích: so khớp khóa model giữa sản phẩm chính và trường "Tương thích" của phụ kiện.
  - Sản phẩm tương tự: cùng danh mục, loại trừ sản phẩm gốc và các sản phẩm đã hiển thị.
- [x] Quy trình xử lý: từ lúc khách mở trang chi tiết đến khi hiển thị ba khối gợi ý.
- [x] Cơ chế dự phòng đa tầng: thường mua cùng → phụ kiện tương thích → sản phẩm tương tự. Giới hạn số lượng: mặc định 8, tối đa 24, lấy trước 3 lần giới hạn để bù sản phẩm bị ẩn hoặc hết hàng.
- [x] Ví dụ minh họa kết quả gợi ý (ghi rõ dữ liệu là giả định hoặc lấy từ seed).
- [x] Hạn chế của phương pháp.
- [x] Gộp bảng 3.25 (nguồn dữ liệu hai kiểu gợi ý) với mục này để tránh trùng lặp.

### 3.5 Cơ sở dữ liệu
- [x] Kiểm tra lại các bảng, đặc biệt tên `inventory_stock_log` (bản cũ ghi sai thành `inventorstock_log`).

---

## Chương 4: Kết quả triển khai

- [ ] Thay các mô tả chung bằng ảnh chụp thật của hệ thống.
- [ ] Mục 4.4 (trang chi tiết sản phẩm): thêm khối "Phụ kiện tương thích" và khối "Sản phẩm tương tự".
- [ ] Đối chiếu lại số hình với danh mục hình. Bản cũ có chỗ ghi đến Hình 4.20 nhưng phần thân chỉ có 4.1 đến 4.16.
- [ ] Kiểm tra mục "đã xem gần đây" theo đúng code (lưu tối đa 12 sản phẩm, khách không đăng nhập dùng khóa riêng).

---

## Chương 5: Kiểm thử

- [ ] Chạy lại `mvn test` và lấy số liệu thật để thay các con số cũ (14/14 suite, 39/39 test). Mã nguồn có khoảng 52 `@Test`, nhưng chưa chạy nên chưa dùng làm số liệu chính thức.
- [ ] Thêm ca kiểm thử cho phụ kiện tương thích (ranking và matching) và khôi phục mật khẩu bằng OTP.
- [ ] Điều chỉnh các bảng 5.1 đến 5.5 theo kết quả mới.

---

## Phần cuối: Kết luận, tóm tắt, mục lục, danh mục

- [ ] Cập nhật Kết luận cho khớp với nội dung mới (đặc biệt phần gợi ý).
- [ ] Cập nhật Tóm tắt: mọi nội dung nêu ra phải có trong chương tương ứng.
- [ ] Cập nhật mục lục, danh mục bảng và danh mục hình sau khi đánh số lại.
- [ ] Thống nhất font chữ của mục lục (cô yêu cầu).
- [ ] Đánh số lại toàn bộ chương 3 trở đi và kiểm tra tham chiếu chéo (ví dụ "xem mục 3.6").
- [ ] Rà soát toàn bộ báo cáo theo bình luận trực tiếp của cô (cô yêu cầu).

---

## Lỗi chính tả và lỗi nhỏ đã phát hiện

- [ ] "Mã sinh viên: 2201038" → "22010038"
- [ ] "Đặt hang" → "Đặt hàng"
- [ ] "đơn hang" → "đơn hàng"
- [ ] "inventorstock_log" → "inventory_stock_log"
- [ ] "ko" → "không" (mục 3.4.8.2)
- [ ] Khoảng trắng thừa trước dấu phẩy (mục 3.4.6, 3.4.8.2)
- [ ] Thiếu khoảng trắng "(QR/SePay)hoặc"
- [ ] Mục "Fallback Strategy" còn tiếng Anh, cần chuyển sang tiếng Việt
- [ ] Mục lục ghi "3.1 Kiến trúc tổng thể" dưới chương 3 nhưng nội dung là "Phân tích yêu cầu" (sẽ sửa khi đánh số lại)

---

## Thứ tự làm đề xuất

Chương 1 → Chương 2 → Chương 3 (phần 3.4 là trọng tâm) → Chương 4 → Chương 5 → Phần cuối.

## Câu hỏi còn mở

1. Bắt đầu từ chương nào?
2. Hai file cũ trong `docs/bao-cao/` (`00-muc-luc.md`, `01-danh-muc-bang-hinh.md`) giữ lại hay xóa để làm lại theo cấu trúc mới?
