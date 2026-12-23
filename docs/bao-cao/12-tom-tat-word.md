> **Ghi chú nội bộ (không copy vào báo cáo):** Bôi đen từ dòng "TÓM TẮT" đến hết dòng "Từ khóa" rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn".

---

**TÓM TẮT**

Thị trường thiết bị công nghệ có nhu cầu mua sắm trực tuyến lớn, và các chuỗi bán lẻ như CellphoneS, Thế Giới Di Động đều có kênh bán hàng online. Đặc thù ngành hàng khiến việc quản lý bán hàng phức tạp hơn: mỗi sản phẩm có nhiều phiên bản khác nhau về dung lượng và màu sắc (ví dụ cùng một mẫu điện thoại nhưng có bộ nhớ 256 GB hoặc 512 GB); tồn kho phải theo dõi riêng từng phiên bản; khách hàng cần được gợi ý phụ kiện phù hợp với thiết bị đang xem. Từ bài toán đó, đề tài xây dựng website thương mại điện tử kinh doanh thiết bị công nghệ, tích hợp hệ thống gợi ý sản phẩm, phục vụ ba nhóm người dùng là khách hàng, người bán (Seller) và quản trị viên (Admin). Mục tiêu của đề tài là xây dựng website quản lý được sản phẩm nhiều phiên bản, tồn kho và đơn hàng theo ba hình thức bán; tích hợp thanh toán QR; và xây dựng hệ thống gợi ý sản phẩm phục vụ khách hàng.

Đề tài khảo sát các website bán lẻ thiết bị công nghệ tiêu biểu để xác định chức năng cốt lõi, sau đó phân tích yêu cầu, đặc tả use case và thiết kế hệ thống. Phía máy chủ được xây dựng bằng Spring Boot theo kiến trúc hexagonal, dữ liệu lưu trên PostgreSQL, Spring Security và JWT phân quyền theo vai trò. Giao diện được xây dựng bằng Next.js. Thanh toán chuyển khoản QR được tích hợp với dịch vụ SePay, hệ thống đối soát giao dịch và cập nhật trạng thái đơn tự động. Hệ thống gợi ý gồm bốn khối: sản phẩm đã xem gần đây, thường mua cùng, phụ kiện tương thích và sản phẩm tương tự; khối không có kết quả sẽ được ẩn để không ảnh hưởng trải nghiệm.

Hệ thống đã đáp ứng các mục tiêu trên ở mức chức năng, gồm đặt hàng theo ba hình thức giao tận nơi, nhận tại cửa hàng và bán tại quầy, thanh toán QR, theo dõi đơn và đánh giá sản phẩm sau khi mua. Trang chi tiết sản phẩm hiển thị các khối gợi ý thường mua cùng, phụ kiện tương thích và sản phẩm tương tự. Người bán có thể xử lý đơn, cập nhật tồn kho có nhật ký và lập đơn bán tại quầy. Quản trị viên quản lý danh mục sản phẩm, khuyến mãi, tài khoản và xem thống kê doanh thu. Các quy tắc nghiệp vụ chính, gồm chuyển trạng thái đơn, hoàn tồn kho khi đơn QR quá hạn, phân quyền và logic gợi ý, đã được kiểm thử đơn vị.

**Từ khóa:** thương mại điện tử; thiết bị công nghệ; hệ thống gợi ý sản phẩm; Spring Boot; PostgreSQL; thanh toán QR; SePay.
