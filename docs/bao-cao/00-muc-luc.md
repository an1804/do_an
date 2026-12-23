# MỤC LỤC

**DANH MỤC KÍ HIỆU VIẾT TẮT**  
**DANH MỤC BẢNG BIỂU** — xem [01-danh-muc-bang-hinh.md](01-danh-muc-bang-hinh.md)  
**DANH MỤC HÌNH ẢNH** — xem [01-danh-muc-bang-hinh.md](01-danh-muc-bang-hinh.md)

**LỜI MỞ ĐẦU**

## CHƯƠNG 1. TỔNG QUAN ĐỀ TÀI
  1.1. Đặt vấn đề
  1.2. Mục tiêu nghiên cứu
    1.2.1. Mục tiêu tổng quát
    1.2.2. Mục tiêu cụ thể
  1.3. Đối tượng nghiên cứu
  1.4. Phạm vi nghiên cứu
    1.4.1. Phạm vi chức năng
    1.4.2. Phạm vi công nghệ và triển khai
    1.4.3. Các nội dung ngoài phạm vi
    1.4.4. Phạm vi đánh giá
  1.5. Định hướng giải pháp
  1.6. Phương pháp nghiên cứu
  1.7. Cấu trúc báo cáo

## CHƯƠNG 2. CƠ SỞ LÝ THUYẾT VÀ CÔNG NGHỆ SỬ DỤNG
  2.1. Cơ sở lý thuyết về thương mại điện tử bán lẻ thiết bị công nghệ
    2.1.1. Mô hình cửa hàng điện tử đa vai trò
    2.1.2. Quy trình đặt hàng, giao nhận và bán tại quầy
    2.1.3. Quản lý kho biến thể và chương trình khuyến mãi
  2.2. Hệ thống gợi ý sản phẩm
    2.2.1. Gợi ý dựa trên lịch sử xem (recently viewed)
    2.2.2. Gợi ý theo hành vi mua / mua kèm
    2.2.3. Nguyên tắc thiết kế gợi ý trong TMĐT
  2.3. Kiến trúc tổng thể của hệ thống
  2.4. Công nghệ phát triển hệ thống
    2.4.1. Kiến trúc client–server và RESTful API
    2.4.2. Next.js và React
    2.4.3. Spring Boot và kiến trúc hexagonal
    2.4.4. PostgreSQL và Spring Data JPA
    2.4.5. JWT và bảo mật xác thực

## CHƯƠNG 3. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG
  3.1. Phân tích yêu cầu hệ thống
    3.1.1. Yêu cầu chức năng
    3.1.2. Yêu cầu phi chức năng
  3.2. Phân tích use case
    3.2.1. Xác định tác nhân
    3.2.2. Danh mục use case
    3.2.3. Sơ đồ use case của khách hàng cho hoạt động mua sắm cơ bản
    3.2.4. Sơ đồ use case của khách hàng cho gợi ý sản phẩm và tương tác
    3.2.5. Sơ đồ use case của Admin và Seller
    3.2.6. Đặc tả rút gọn các use case hỗ trợ
    3.2.7. Đặc tả các use case cốt lõi
  3.3. Thiết kế xử lý nghiệp vụ (sơ đồ tuần tự)
    3.3.1. Sơ đồ tuần tự UC-06: Đặt hàng
    3.3.2. Sơ đồ tuần tự UC-07: Thanh toán đơn hàng
    3.3.3. Sơ đồ tuần tự UC-08: Theo dõi đơn hàng của tôi
    3.3.4. Sơ đồ tuần tự UC-09: Gợi ý sản phẩm đã xem gần đây
    3.3.5. Sơ đồ tuần tự UC-10: Gợi ý sản phẩm thường mua cùng
    3.3.6. Sơ đồ tuần tự UC-14: Quản lý đơn hàng
  3.4. Thiết kế cơ sở dữ liệu
    3.4.1. Nguyên tắc thiết kế cơ sở dữ liệu
    3.4.2. Thiết kế dữ liệu tài khoản và hồ sơ theo vai trò
    3.4.3. Thiết kế dữ liệu catalog sản phẩm
    3.4.4. Thiết kế dữ liệu tồn kho và nhật ký điều chỉnh
    3.4.5. Thiết kế dữ liệu đơn hàng và thanh toán
    3.4.6. Thiết kế dữ liệu khuyến mãi và chương trình liên quan
    3.4.7. Liên hệ thiết kế dữ liệu với hai kiểu gợi ý
    3.4.8. Sơ đồ thực thể – liên kết
      3.4.8.1. Nhóm tài khoản và hồ sơ theo vai trò
      3.4.8.2. Nhóm catalog sản phẩm
      3.4.8.3. Nhóm tồn kho và nhật ký điều chỉnh
      3.4.8.4. Nhóm đơn hàng, thanh toán và nguồn gợi ý kiểu 2
      3.4.8.5. Nhóm khuyến mãi và chương trình liên quan
    3.4.9. Ràng buộc toàn vẹn và bảo mật dữ liệu

## CHƯƠNG 4. KẾT QUẢ TRIỂN KHAI HỆ THỐNG
  4.1. Giao diện xác thực và hồ sơ
  4.2. Giao diện trang chủ, danh mục và chi tiết sản phẩm
  4.3. Giao diện giỏ hàng, đặt hàng và thanh toán SePay
    4.3.1. Giỏ hàng
    4.3.2. Đặt hàng
    4.3.3. Thanh toán QR qua SePay
  4.4. Hiện thực hai kiểu gợi ý sản phẩm
    4.4.1. Gợi ý kiểu 1 – Sản phẩm đã xem gần đây
    4.4.2. Gợi ý kiểu 2 – Sản phẩm thường mua cùng
  4.5. Giao diện theo dõi đơn hàng và tài khoản khách
  4.6. Giao diện Seller
    4.6.1. Quản lý tồn kho
    4.6.2. Đơn hàng và POS
    4.6.3. Báo cáo doanh số
  4.7. Giao diện Admin
    4.7.1. Quản lý sản phẩm và catalog
    4.7.2. Khuyến mãi và chương trình
    4.7.3. Dashboard và đơn hàng
  4.8. Tóm tắt kết quả triển khai

## CHƯƠNG 5. KIỂM THỬ VÀ ĐÁNH GIÁ HỆ THỐNG
  5.1. Mục tiêu, phạm vi và môi trường kiểm thử
  5.2. Phương pháp kiểm thử
    5.2.1. Kiểm thử đơn vị
    5.2.2. Kiểm thử chức năng trên giao diện
    5.2.3. Kiểm thử tích hợp API
    5.2.4. Kiểm tra mã nguồn và build production
  5.3. Kết quả kiểm thử đơn vị và kiểm tra build
  5.4. Kết quả kiểm thử chức năng trên giao diện
  5.5. Kiểm thử quản trị, phân quyền và xử lý lỗi
  5.6. Đánh giá kết quả kiểm thử

**KẾT LUẬN**
1. Kết quả đạt được
2. Hạn chế của hệ thống
3. Hướng phát triển

**TÀI LIỆU THAM KHẢO**

**PHỤ LỤC. ĐẶC TẢ CÁC USE CASE HỖ TRỢ**

   

> Cột số trang để trống khi paste Word.
>
> Ghi chú đối chiếu (xóa trước khi nộp):
>   Mục 3.2.6 và 3.2.7 (đặc tả use case) và các bảng 3.5–3.19 nằm trong danh mục bảng; nội dung chi tiết cần kiểm tra lại trong Word vì mình chưa tìm thấy bản đầy đủ trong chat.
>   Chương 4 trong chat có tiêu đề 4.1–4.8, nhưng danh mục hình cuối cùng chỉ có Hình 4.1–4.16; cần đồng bộ số hình trong văn bản.
>   Mục 2.1 và 2.2 giữ nguyên như bản mục lục cũ, chưa đối chiếu lại với nội dung chat.
