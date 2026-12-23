> **Ghi chú nội bộ (không copy vào báo cáo):** Mở file bằng chế độ xem trước Markdown (Ctrl+Shift+V), bôi đen từ tiêu đề "3.8. Thiết kế cơ sở dữ liệu" đến hết mục 3.8.8 rồi copy. Khi dán vào Word chọn "Giữ định dạng nguồn". Năm sơ đồ thực thể – liên kết (Hình 3.13 đến 3.17) vẽ theo mã PlantUML ở cuối file. Đánh số bảng tiếp nối mục 3.6 (từ Bảng 3.26).

---

## 3.8. Thiết kế cơ sở dữ liệu

Hệ thống sử dụng cơ sở dữ liệu quan hệ PostgreSQL gồm 22 bảng. Cấu trúc bảng được mô tả bằng các script SQL migration theo thứ tự thời gian, bắt đầu từ một bản lược đồ nền (baseline) và được bổ sung dần khi có chức năng mới. Phía máy chủ dùng Spring Data JPA để ánh xạ bảng với thực thể lưu trữ. Theo kiến trúc hexagonal đã trình bày ở mục 3.1, thực thể JPA chỉ tồn tại trong lớp adapter lưu trữ, còn lớp nghiệp vụ làm việc với mô hình miền riêng.

Các bảng được nhóm theo nghiệp vụ gồm: tài khoản và hồ sơ theo vai trò, catalog sản phẩm, tồn kho, đơn hàng và thanh toán, khuyến mãi và chương trình liên quan. Về gợi ý sản phẩm, thành phần "đã xem gần đây" không cần bảng riêng vì lưu ở trình duyệt; ba thành phần còn lại tận dụng các bảng shop_order, shop_order_item, product, product_spec và category. Nguồn dữ liệu của từng thành phần được nêu ở Bảng 3.22.

### 3.8.1. Nguyên tắc thiết kế cơ sở dữ liệu

Thiết kế cơ sở dữ liệu tuân theo các nguyên tắc sau:

1. Mỗi bảng có khóa chính id kiểu số tự tăng (BIGSERIAL).
2. Quan hệ giữa các thực thể chính được thể hiện bằng khóa ngoại, ví dụ hồ sơ khách hàng với tài khoản, biến thể với sản phẩm, dòng đơn với đơn hàng, nhật ký kho với biến thể.
3. Một số cột tham chiếu chỉ lưu giá trị, không khai báo khóa ngoại trong cơ sở dữ liệu, gồm shop_order_item.product_id, product_review.product_id, product_review.account_id, flash_sale_item.product_id và shop_order.voucher_code. Lý do là các bản ghi này giữ bản sao dữ liệu tại thời điểm phát sinh (ví dụ tên, ảnh, giá trong dòng đơn), nên không bị ảnh hưởng khi sản phẩm hoặc mã giảm giá thay đổi sau này.
4. Tồn kho gắn với biến thể bán được (product_variant), không gắn ở mức sản phẩm chung.
5. Các giá trị thuộc danh mục cố định (vai trò, trạng thái đơn, hình thức nhận hàng, phương thức thanh toán, kênh bán, trạng thái sản phẩm) được lưu dưới dạng chuỗi, có ràng buộc CHECK cho trạng thái đơn và giới hạn 1–5 cho số sao đánh giá.
6. Các ràng buộc UNIQUE ngăn trùng lặp dữ liệu quan trọng, ví dụ email tài khoản, slug sản phẩm, mã đơn, cặp biến thể theo sản phẩm – dung lượng – màu, và mỗi tài khoản chỉ một đánh giá cho một sản phẩm.
7. Các bảng nghiệp vụ có mốc thời gian như created_at; đơn hàng có thêm paid_at (thời điểm xác nhận thanh toán) và completed_at (thời điểm hoàn tất), phục vụ đối soát, báo cáo và tính thời hạn đánh giá.
8. Chỉ mục được tạo cho các truy vấn thường dùng, cụ thể: nhật ký kho theo biến thể và thời gian; đánh giá theo sản phẩm và thời gian; đơn hoàn tất theo số điện thoại và thời gian (phục vụ lịch sử mua); đơn theo nhân viên được gán; phiếu quà theo số điện thoại.

Thiết kế này bảo đảm dữ liệu bán hàng nhất quán, đồng thời hỗ trợ mở rộng catalog, kênh bán và các thuật toán gợi ý dựa trên lịch sử đơn hàng.

### 3.8.2. Thiết kế dữ liệu tài khoản và hồ sơ theo vai trò

Nhóm dữ liệu này quản lý danh tính đăng nhập và hồ sơ gắn với từng vai trò. Mọi tài khoản đều nằm trong bảng account, mật khẩu chỉ lưu dưới dạng băm BCrypt. Vai trò quản trị viên (ADMIN) chỉ có bản ghi trong account, không có bảng hồ sơ riêng; khách hàng và chủ shop có bảng hồ sơ riêng để mở rộng thuộc tính theo vai trò mà không làm phình bảng account.

**Bảng 3.26.** Thiết kế dữ liệu tài khoản, hồ sơ theo vai trò và cửa hàng

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| account | id, email, password_hash, full_name, role, enabled, created_at | Tài khoản đăng nhập. role nhận một trong ba giá trị CUSTOMER, SELLER, ADMIN; email là duy nhất. |
| customer | id, account_id, phone, loyalty_points, membership_tier_code, lifetime_spent, tier_manual_locked | Hồ sơ khách hàng, quan hệ 1–1 với account (account_id duy nhất). phone là duy nhất. Lưu điểm tích lũy và hạng thành viên. |
| seller | id, account_id, shop_name | Hồ sơ shop, quan hệ 1–1 với tài khoản chủ shop. |
| seller_staff | id, seller_id, account_id, staff_role, store_id, employee_code | Nhân viên thuộc một shop. Mỗi tài khoản chỉ thuộc một shop (account_id duy nhất) và cặp (seller_id, account_id) là duy nhất. staff_role gồm OWNER, STAFF, MANAGER, CASHIER, WAREHOUSE. store_id trỏ đến cửa hàng làm việc (có thể trống). employee_code là duy nhất khi có giá trị. |
| store | id, name, phone, address, city, district, active, created_at | Cửa hàng vật lý, dùng cho hình thức nhận hàng tại cửa hàng và bán tại quầy. Nhân viên được gán vào cửa hàng qua seller_staff.store_id. |
| register_otp | id, email, phone, full_name, password_hash, code_hash, expires_at, sent_at, attempt_count | Lưu tạm thông tin đăng ký và mã OTP đã băm trong thời gian chờ xác minh. email là duy nhất; attempt_count ghi số lần nhập sai. |
| password_reset_otp | id, email, full_name, code_hash, expires_at, sent_at, attempt_count | Lưu mã OTP đã băm khi người dùng yêu cầu đặt lại mật khẩu. email là duy nhất. |

Vai trò (role) quyết định phạm vi API được phép gọi: nhóm /api/admin chỉ dành cho ADMIN, nhóm /api/seller chỉ dành cho SELLER, nhóm /api/customer chỉ dành cho CUSTOMER.

### 3.8.3. Thiết kế dữ liệu catalog sản phẩm

Nhóm dữ liệu này lưu danh mục, sản phẩm, thông số kỹ thuật, biến thể bán hàng và đánh giá. Đây là nguồn dữ liệu chính của UC-04 (duyệt sản phẩm), UC-11 (đánh giá sản phẩm), UC-12 (quản lý danh mục sản phẩm) và của gợi ý phụ kiện tương thích, sản phẩm tương tự.

**Bảng 3.27.** Mô tả các thực thể dữ liệu catalog

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| category | id, slug, label | Danh mục sản phẩm. slug là duy nhất. |
| product | id, slug, name, category_id, seller_id, price, original_price, image, short_description, status, created_at | Sản phẩm thuộc một danh mục và một shop. slug là duy nhất. status gồm ACTIVE (đang bán) hoặc HIDDEN (ẩn). original_price có thể trống. |
| product_spec | id, product_id, label, value, sort_order | Các dòng thông số kỹ thuật của sản phẩm. Hai dòng "Mã model" và "Tương thích" được dùng cho gợi ý phụ kiện (mục 3.6.4). Xóa sản phẩm sẽ xóa kèm thông số (ON DELETE CASCADE). |
| product_variant | id, product_id, storage, color, color_name, stock, unit_price | Biến thể bán được (dung lượng, màu). Tồn kho nằm ở biến thể. Cặp (product_id, storage, color) là duy nhất. |
| product_review | id, product_id, account_id, author_name, rating, comment, hidden, reply, reply_author_name, replied_at, created_at | Đánh giá sản phẩm. rating nằm trong khoảng 1–5. Cặp (product_id, account_id) là duy nhất, nên mỗi tài khoản chỉ đánh giá một sản phẩm một lần. hidden cho biết đánh giá đã bị ẩn bởi quản trị viên. reply lưu phản hồi của shop. |

Quan hệ product – product_variant là một – nhiều: một sản phẩm có nhiều biến thể, mỗi biến thể thuộc một sản phẩm. Gợi ý "thường mua cùng" thống kê theo product_id của các dòng trong đơn hoàn tất (mục 3.6.3).

### 3.8.4. Thiết kế dữ liệu tồn kho và nhật ký điều chỉnh

Nhóm dữ liệu này phục vụ UC-13: theo dõi tồn theo biến thể và ghi nhận mọi thay đổi tồn có kiểm soát.

**Bảng 3.28.** Mô tả các thực thể dữ liệu tồn kho

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| product_variant | stock, unit_price, … | Nguồn sự thật về số lượng tồn hiện tại của từng biến thể. |
| inventory_stock_log | id, variant_id, seller_id, actor_email, change_type, quantity_delta, stock_before, stock_after, reference_code, note, created_at | Nhật ký thay đổi tồn. variant_id và seller_id là khóa ngoại. change_type gồm ADJUST (điều chỉnh thủ công), ONLINE_SALE (bán trực tuyến), POS_SALE (bán tại quầy) và PAYMENT_TIMEOUT (hoàn tồn khi đơn QR hết hạn). reference_code thường là mã đơn. Có chỉ mục theo variant_id và created_at. |

Mỗi thay đổi tồn đều được ghi nhật ký với số tồn trước và sau thay đổi. Với đơn trực tuyến, actor_email ghi giá trị system vì thao tác do hệ thống thực hiện khi khách đặt hàng.

Tồn kho không thể âm. Câu lệnh trừ tồn chỉ cập nhật khi số tồn hiện tại lớn hơn hoặc bằng số lượng cần trừ, nên kiểm tra và cập nhật diễn ra trong cùng một câu lệnh. Ngưỡng "sắp hết hàng" (từ 1 đến 5 sản phẩm) dùng để cảnh báo trên giao diện quản trị.

### 3.8.5. Thiết kế dữ liệu đơn hàng và thanh toán

Nhóm dữ liệu đơn hàng là trung tâm của UC-06, UC-07, UC-08 và UC-14, đồng thời là nguồn dữ liệu của gợi ý "thường mua cùng". Thanh toán QR được tích hợp với SePay; trạng thái thanh toán và trạng thái đơn được lưu trên bảng đơn.

**Bảng 3.29.** Mô tả các thực thể dữ liệu đơn hàng và thanh toán

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| shop_order | id, code, status, delivery_type, payment_method, sales_channel, customer_title, customer_name, customer_phone, city, district, address, voucher_code, subtotal, voucher_discount, points_discount, total, paid_at, completed_at, loyalty_awarded, points_redeemed, sold_by_email, created_at | Một đơn hàng trực tuyến hoặc đơn bán tại quầy. code là duy nhất. Các khoản tiền (subtotal, voucher_discount, points_discount, total) được chốt tại thời điểm tạo đơn. |
| shop_order_item | id, order_id, product_id, product_slug, product_name, product_image, storage, color, color_name, quantity, unit_price, line_total | Dòng hàng của đơn, khóa ngoại order_id với ON DELETE CASCADE. Lưu bản sao tên, ảnh và giá tại thời điểm đặt hàng. |

Các giá trị quan trọng của shop_order:

- status: PENDING, PROCESSING, SHIPPING, READY_FOR_PICKUP, COMPLETED, CANCELLED. Ràng buộc CHECK chỉ cho phép sáu giá trị này.
- delivery_type: SHIP (giao tận nơi) hoặc STORE (nhận tại cửa hàng; đơn bán tại quầy cũng ghi STORE).
- payment_method: QR_TRANSFER (chuyển khoản QR, xác nhận qua SePay) hoặc STORE_CASH (tiền mặt tại cửa hàng hoặc quầy).
- sales_channel: ONLINE (đơn trực tuyến) hoặc POS (đơn bán tại quầy). Giá trị mặc định là ONLINE.
- sold_by_email: email của nhân viên gắn với đơn để tính doanh số cá nhân. Đây là nhân viên lập đơn bán tại quầy, hoặc nhân viên hoàn tất đơn trực tuyến khách nhận tại cửa hàng (mô hình O2O). Với đơn giao tận nơi, trường này để trống.
- paid_at: thời điểm hệ thống ghi nhận đã thanh toán.
- completed_at: thời điểm đơn chuyển sang COMPLETED; mốc này dùng để tính thời hạn 7 ngày để khách đánh giá sản phẩm (UC-11).
- points_redeemed: cho biết khách đã dùng điểm tích lũy để giảm giá cho đơn hay chưa; nếu đơn bị hủy, điểm này được hoàn lại.
- loyalty_awarded: cho biết điểm tích lũy đã được cộng cho đơn hay chưa; điểm chỉ được cộng khi đơn hoàn tất.

Quan hệ shop_order – shop_order_item là một – nhiều. Để tính gợi ý "thường mua cùng", hệ thống lấy các đơn có trạng thái COMPLETED chứa sản phẩm A, rồi đếm các product_id khác xuất hiện trong cùng các đơn đó (mục 3.6.3).

Thông tin bí mật tích hợp SePay (khóa API, khóa bí mật của webhook) được cấu hình ở phía máy chủ và không gửi về trình duyệt. Kết quả thanh toán QR được đối soát ở phía máy chủ để cập nhật paid_at và trạng thái đơn theo UC-07; giao diện không ghi trực tiếp vào cơ sở dữ liệu mà chỉ gọi API.

### 3.8.6. Thiết kế dữ liệu khuyến mãi và chương trình liên quan

Nhóm dữ liệu này hỗ trợ UC-15 và các nghiệp vụ giảm giá, phiếu quà, hạng thành viên và điểm thưởng.

**Bảng 3.30.** Mô tả các thực thể khuyến mãi và chương trình liên quan

| Thực thể | Thuộc tính quan trọng | Quan hệ và ý nghĩa |
|---|---|---|
| voucher | id, code, title, description, discount_type, discount_value, max_discount, min_order_amount, total_quantity, remaining_quantity, starts_at, ends_at, active, allowed_tier_codes, created_at | Mã giảm giá. code là duy nhất. discount_type gồm FIXED (số tiền cố định) hoặc PERCENT (theo phần trăm, có thể giới hạn bằng max_discount). remaining_quantity giảm 1 mỗi khi mã được áp dụng cho một đơn, và không xuống dưới 0. allowed_tier_codes giới hạn mã cho các hạng thành viên nhất định (có thể trống). |
| flash_sale_slot | id, title, starts_at, ends_at, active, created_at | Khung giờ flash sale. Trạng thái LIVE, UPCOMING hoặc ENDED được tính theo thời gian hiện tại, không lưu trong bảng. |
| flash_sale_item | id, slot_id, product_id, flash_price, sort_order | Sản phẩm tham gia một khung giờ với giá flash. slot_id là khóa ngoại với ON DELETE CASCADE. Cặp (slot_id, product_id) là duy nhất. |
| gift_voucher_campaign | id, name, description, trigger_category_slug, trigger_brand_slugs, redeem_category_slug, reward_amount_vnd, valid_days, active, created_at | Chiến dịch tặng phiếu quà. trigger_category_slug là danh mục kích hoạt và trigger_brand_slugs là thương hiệu kích hoạt; redeem_category_slug là danh mục được dùng phiếu; valid_days là số ngày hiệu lực của phiếu. |
| customer_gift_voucher | id, code, campaign_id, customer_phone, reward_amount_vnd, redeem_category_slug, source_order_code, issued_at, expires_at, used, used_order_code | Phiếu quà đã phát cho khách. code là duy nhất. Cặp (campaign_id, source_order_code) là duy nhất, nên một đơn chỉ sinh một phiếu cho mỗi chiến dịch. used và used_order_code ghi nhận đơn đã dùng phiếu. |
| membership_tier | id, code, label, min_lifetime_spent, earn_multiplier, sort_order, badge, active | Hạng thành viên (Đồng, Bạc, Vàng, Kim Cương mặc định). Hạng được xác định theo lifetime_spent của khách; earn_multiplier là hệ số nhân điểm tích lũy. |
| loyalty_settings | id, earn_spend_vnd, earn_points, redeem_vnd_per_point, updated_at | Cấu hình điểm thưởng dùng chung cho toàn hệ thống. Bảng chỉ có một dòng, ràng buộc CHECK giữ id bằng 1. |

Khi tạo đơn, các trường voucher_code, voucher_discount và points_discount trên shop_order lưu giá trị đã áp dụng tại thời điểm đặt, giúp bảo toàn lịch sử dù cấu hình khuyến mãi thay đổi sau này. Trường customer.membership_tier_code lưu mã hạng hiện tại của khách và tham chiếu logic đến membership_tier.code.

### 3.8.7. Sơ đồ thực thể – liên kết

Do số lượng thực thể lớn, sơ đồ thực thể – liên kết được tách thành năm hình theo nhóm nghiệp vụ. Trong các sơ đồ, PK là khóa chính, FK là khóa ngoại và UQ là ràng buộc duy nhất. Đường nét đứt biểu thị quan hệ logic không có khóa ngoại trong cơ sở dữ liệu.

#### 3.8.7.1. Nhóm tài khoản và hồ sơ theo vai trò

**Hình 3.13.** Sơ đồ thực thể – liên kết nhóm tài khoản và hồ sơ theo vai trò

Một account liên kết 1–1 với customer hoặc seller tùy vai trò. Một seller có nhiều seller_staff, mỗi nhân viên thuộc một tài khoản và có thể được gán vào một store. register_otp và password_reset_otp lưu mã OTP tạm thời và không liên kết với bảng tài khoản chính.

#### 3.8.7.2. Nhóm catalog sản phẩm

**Hình 3.14.** Sơ đồ thực thể – liên kết nhóm catalog sản phẩm

Một category có nhiều product. Mỗi product thuộc một seller (shop), có nhiều product_spec và nhiều product_variant. Tồn kho nằm ở biến thể, không nằm ở sản phẩm tổng. product_review lưu product_id và account_id để liên kết với sản phẩm và tài khoản, nhưng không có khóa ngoại trong cơ sở dữ liệu; cặp (product_id, account_id) là duy nhất.

#### 3.8.7.3. Nhóm tồn kho và nhật ký điều chỉnh

**Hình 3.15.** Sơ đồ thực thể – liên kết nhóm tồn kho và nhật ký điều chỉnh

product_variant.stock là số tồn hiện tại. Mỗi thay đổi tồn (điều chỉnh thủ công, bán trực tuyến, bán tại quầy, hoàn tồn khi đơn QR hết hạn) được ghi vào inventory_stock_log với stock_before, stock_after và change_type; reference_code thường chứa mã đơn để truy vết.

#### 3.8.7.4. Nhóm đơn hàng và thanh toán

**Hình 3.16.** Sơ đồ thực thể – liên kết nhóm đơn hàng và thanh toán

Một shop_order có nhiều shop_order_item. Đơn lưu payment_method, delivery_type, sales_channel và các khoản tiền đã chốt tại thời điểm đặt. Dòng đơn lưu bản sao tên, ảnh và giá sản phẩm để bảo toàn lịch sử. Gợi ý "thường mua cùng" được suy ra từ các cặp sản phẩm xuất hiện cùng trong một đơn hoàn tất thông qua shop_order_item.product_id. Đơn không có khóa ngoại trực tiếp đến customer; khách được nhận diện qua customer_phone. Gợi ý "đã xem gần đây" không xuất hiện trên sơ đồ vì lưu ở trình duyệt.

#### 3.8.7.5. Nhóm khuyến mãi và chương trình liên quan

**Hình 3.17.** Sơ đồ thực thể – liên kết nhóm khuyến mãi và chương trình liên quan

flash_sale_slot có nhiều flash_sale_item. gift_voucher_campaign có nhiều customer_gift_voucher; phiếu quà được liên kết với đơn phát sinh qua source_order_code, nhưng không có khóa ngoại đến shop_order. voucher quản lý mã giảm giá theo số lượng và thời hạn; shop_order.voucher_code lưu mã đã dùng nhưng không có khóa ngoại đến voucher. membership_tier và loyalty_settings là bảng cấu hình: hạng của khách được lưu trong customer.membership_tier_code, còn điểm tích lũy dùng cấu hình chung từ loyalty_settings.

### 3.8.8. Ràng buộc toàn vẹn và bảo mật dữ liệu

Bên cạnh khóa chính và khóa ngoại, hệ thống áp dụng các ràng buộc để tránh trùng lặp, duy trì tính nhất quán và bảo vệ dữ liệu người dùng.

**Bảng 3.31.** Danh mục các ràng buộc toàn vẹn và bảo mật dữ liệu

| Nhóm ràng buộc | Cách áp dụng |
|---|---|
| Tài khoản | account.email là duy nhất; mật khẩu chỉ lưu password_hash theo BCrypt; mã OTP đăng ký và quên mật khẩu chỉ lưu dạng băm (code_hash). |
| Hồ sơ vai trò | customer.account_id, seller.account_id và seller_staff.account_id là duy nhất (1–1 với account); customer.phone là duy nhất. |
| Cửa hàng và nhân viên | Cặp (seller_id, account_id) của seller_staff là duy nhất; employee_code là duy nhất khi có giá trị. |
| Catalog | category.slug, product.slug là duy nhất; biến thể có ràng buộc UQ(product_id, storage, color). |
| Đánh giá | UQ(product_id, account_id): mỗi tài khoản một đánh giá cho một sản phẩm; rating nằm trong khoảng 1–5 (CHECK). |
| Đơn hàng | shop_order.code là duy nhất; status chỉ nhận sáu giá trị (CHECK); tổng tiền và các khoản giảm giá được chốt khi tạo đơn. |
| Thanh toán | SHIP chỉ nhận QR_TRANSFER; STORE và POS cho phép QR_TRANSFER hoặc STORE_CASH; các quy tắc này được kiểm tra ở tầng nghiệp vụ khi tạo đơn. |
| Kênh bán | sales_channel chỉ nhận ONLINE hoặc POS. |
| Tồn kho | Không để tồn âm (câu lệnh trừ tồn chỉ thành công khi đủ số lượng); mọi thay đổi tồn có bản ghi trong inventory_stock_log. |
| Khuyến mãi và phiếu quà | voucher.code và customer_gift_voucher.code là duy nhất; UQ(campaign_id, source_order_code) của phiếu quà; UQ(slot_id, product_id) của flash sale; loyalty_settings chỉ có một dòng (CHECK id = 1). |
| Quyền truy cập | Nhóm API quản trị chỉ dành cho ADMIN, nhóm API shop chỉ dành cho SELLER trong phạm vi shop của mình, nhóm API khách hàng yêu cầu đăng nhập với vai trò CUSTOMER. |
| Gợi ý đã xem gần đây | Lịch sử lưu ở trình duyệt, không lưu ở máy chủ (mục 3.6.7). |
| Gợi ý thường mua cùng | Chỉ dùng đơn có trạng thái COMPLETED; không trả về sản phẩm đang xem; chỉ gợi ý sản phẩm đang bán (mục 3.6.3). |
| Bí mật tích hợp | Mật khẩu cơ sở dữ liệu, khóa ký JWT và cấu hình SePay chỉ được lưu ở phía máy chủ. |

Một số quy tắc phụ thuộc nhiều bảng hoặc ngữ cảnh được kiểm tra ở tầng nghiệp vụ thay vì chỉ dựa vào cơ sở dữ liệu. Ví dụ: chuyển trạng thái đơn phải đúng mô hình trạng thái theo hình thức nhận hàng (mục 3.5); webhook SePay phải xác thực khóa bí mật và đối soát số tiền, mã đơn trước khi ghi nhận đã thanh toán (mục 3.7.2); tạo đơn chỉ thành công khi tồn kho biến thể đủ số lượng.

Về truy cập dữ liệu đơn hàng, danh sách đơn của khách hàng được truy xuất qua API khách hàng sau khi đăng nhập. Chi tiết một đơn được truy xuất bằng mã đơn qua API công khai, không yêu cầu đăng nhập, để phục vụ trang xác nhận đơn hàng. Mã đơn được sinh từ tiền tố TS, mốc thời gian và hai chữ số ngẫu nhiên, nên chưa đủ mạnh để coi là bí mật truy cập.

Frontend không truy cập trực tiếp cơ sở dữ liệu PostgreSQL; mọi thao tác đi qua backend.

---

# MÃ PLANTUML SƠ ĐỒ THỰC THỂ – LIÊN KẾT (không copy vào báo cáo; dán vào plantuml.com hoặc extension PlantUML rồi xuất PNG)

## Hình 3.13: Nhóm tài khoản và hồ sơ theo vai trò

```plantuml
@startuml
hide circle
title Hình 3.13 - Nhóm tài khoản và hồ sơ theo vai trò

entity "account" as account {
  * id : BIGSERIAL <<PK>>
  --
  * email : VARCHAR(255) <<UQ>>
  * password_hash : VARCHAR(255)
  * full_name : VARCHAR(255)
  * role : VARCHAR(32)
  * enabled : BOOLEAN
  * created_at : TIMESTAMPTZ
}

entity "customer" as customer {
  * id : BIGSERIAL <<PK>>
  --
  * account_id : BIGINT <<FK, UQ>>
  * phone : VARCHAR(20) <<UQ>>
  * loyalty_points : BIGINT
  * membership_tier_code : VARCHAR(32)
  * lifetime_spent : BIGINT
  * tier_manual_locked : BOOLEAN
}

entity "seller" as seller {
  * id : BIGSERIAL <<PK>>
  --
  * account_id : BIGINT <<FK, UQ>>
  * shop_name : VARCHAR(255)
}

entity "seller_staff" as seller_staff {
  * id : BIGSERIAL <<PK>>
  --
  * seller_id : BIGINT <<FK>>
  * account_id : BIGINT <<FK, UQ>>
  * staff_role : VARCHAR(16)
  store_id : BIGINT <<FK>>
  employee_code : VARCHAR(32) <<UQ khi có giá trị>>
  <<UQ(seller_id, account_id)>>
}

entity "store" as store {
  * id : BIGSERIAL <<PK>>
  --
  * name : VARCHAR(255)
  * phone : VARCHAR(20)
  * address : VARCHAR(255)
  * city : VARCHAR(80)
  * district : VARCHAR(80)
  * active : BOOLEAN
  * created_at : TIMESTAMPTZ
}

entity "register_otp" as register_otp {
  * id : BIGSERIAL <<PK>>
  --
  * email : VARCHAR(255) <<UQ>>
  * phone : VARCHAR(20)
  * full_name : VARCHAR(255)
  * password_hash : VARCHAR(255)
  * code_hash : VARCHAR(255)
  * expires_at : TIMESTAMPTZ
  * sent_at : TIMESTAMPTZ
  * attempt_count : INTEGER
}

entity "password_reset_otp" as password_reset_otp {
  * id : BIGSERIAL <<PK>>
  --
  * email : VARCHAR(255) <<UQ>>
  * full_name : VARCHAR(255)
  * code_hash : VARCHAR(255)
  * expires_at : TIMESTAMPTZ
  * sent_at : TIMESTAMPTZ
  * attempt_count : INTEGER
}

account ||--o| customer : "1 - 1"
account ||--o| seller : "1 - 1"
seller ||--o{ seller_staff : "1 - n"
account ||--o| seller_staff : "1 - 1"
store |o--o{ seller_staff : "0..n"
@enduml
```

## Hình 3.14: Nhóm catalog sản phẩm

```plantuml
@startuml
hide circle
title Hình 3.14 - Nhóm catalog sản phẩm

entity "category" as category {
  * id : BIGSERIAL <<PK>>
  --
  * slug : VARCHAR(32) <<UQ>>
  * label : VARCHAR(64)
}

entity "seller" as seller {
  * id : BIGSERIAL <<PK>>
  --
  * shop_name : VARCHAR(255)
}

entity "product" as product {
  * id : BIGSERIAL <<PK>>
  --
  * slug : VARCHAR(160) <<UQ>>
  * name : VARCHAR(255)
  * category_id : BIGINT <<FK>>
  * seller_id : BIGINT <<FK>>
  * price : BIGINT
  original_price : BIGINT
  * image : VARCHAR(512)
  * short_description : VARCHAR(500)
  * status : VARCHAR(16)
  * created_at : TIMESTAMPTZ
}

entity "product_spec" as product_spec {
  * id : BIGSERIAL <<PK>>
  --
  * product_id : BIGINT <<FK>>
  * label : VARCHAR(64)
  * value : VARCHAR(255)
  * sort_order : INTEGER
}

entity "product_variant" as product_variant {
  * id : BIGSERIAL <<PK>>
  --
  * product_id : BIGINT <<FK>>
  * storage : VARCHAR(64)
  * color : VARCHAR(64)
  * color_name : VARCHAR(64)
  * stock : INTEGER
  * unit_price : BIGINT
  <<UQ(product_id, storage, color)>>
}

entity "product_review" as product_review {
  * id : BIGSERIAL <<PK>>
  --
  * product_id : BIGINT
  * account_id : BIGINT
  * author_name : VARCHAR(120)
  * rating : SMALLINT <<1..5>>
  * comment : VARCHAR(2000)
  * hidden : BOOLEAN
  reply : VARCHAR(2000)
  reply_author_name : VARCHAR(120)
  replied_at : TIMESTAMPTZ
  * created_at : TIMESTAMPTZ
  <<UQ(product_id, account_id)>>
}

category ||--o{ product : "1 - n"
seller ||--o{ product : "1 - n"
product ||--o{ product_spec : "1 - n (xóa kèm)"
product ||--o{ product_variant : "1 - n"
product ||..o{ product_review : "1 - n (không có FK)"
@enduml
```

## Hình 3.15: Nhóm tồn kho và nhật ký điều chỉnh

```plantuml
@startuml
hide circle
title Hình 3.15 - Nhóm tồn kho và nhật ký điều chỉnh

entity "seller" as seller {
  * id : BIGSERIAL <<PK>>
  --
  * shop_name : VARCHAR(255)
}

entity "product_variant" as product_variant {
  * id : BIGSERIAL <<PK>>
  --
  * product_id : BIGINT <<FK>>
  * storage : VARCHAR(64)
  * color : VARCHAR(64)
  * color_name : VARCHAR(64)
  * stock : INTEGER
  * unit_price : BIGINT
  <<UQ(product_id, storage, color)>>
}

entity "inventory_stock_log" as inventory_stock_log {
  * id : BIGSERIAL <<PK>>
  --
  * variant_id : BIGINT <<FK>>
  * seller_id : BIGINT <<FK>>
  * actor_email : VARCHAR(255)
  * change_type : VARCHAR(32)
  * quantity_delta : INTEGER
  * stock_before : INTEGER
  * stock_after : INTEGER
  reference_code : VARCHAR(64)
  note : VARCHAR(255)
  * created_at : TIMESTAMPTZ
}

product_variant ||--o{ inventory_stock_log : "1 - n"
seller ||--o{ inventory_stock_log : "1 - n"
@enduml
```

## Hình 3.16: Nhóm đơn hàng và thanh toán

```plantuml
@startuml
hide circle
title Hình 3.16 - Nhóm đơn hàng và thanh toán

entity "shop_order" as shop_order {
  * id : BIGSERIAL <<PK>>
  --
  * code : VARCHAR(32) <<UQ>>
  * status : VARCHAR(24) <<CHECK>>
  * delivery_type : VARCHAR(16)
  * payment_method : VARCHAR(24)
  * sales_channel : VARCHAR(16)
  * customer_title : VARCHAR(8)
  * customer_name : VARCHAR(120)
  * customer_phone : VARCHAR(20)
  * city : VARCHAR(80)
  * district : VARCHAR(80)
  * address : VARCHAR(255)
  voucher_code : VARCHAR(32)
  * subtotal : BIGINT
  * voucher_discount : BIGINT
  * points_discount : BIGINT
  * total : BIGINT
  paid_at : TIMESTAMPTZ
  completed_at : TIMESTAMPTZ
  * loyalty_awarded : BOOLEAN
  * points_redeemed : BOOLEAN
  sold_by_email : VARCHAR(255)
  * created_at : TIMESTAMPTZ
}

entity "shop_order_item" as shop_order_item {
  * id : BIGSERIAL <<PK>>
  --
  * order_id : BIGINT <<FK, ON DELETE CASCADE>>
  * product_id : BIGINT
  * product_slug : VARCHAR(160)
  * product_name : VARCHAR(255)
  * product_image : VARCHAR(512)
  storage : VARCHAR(64)
  color : VARCHAR(64)
  color_name : VARCHAR(64)
  * quantity : INTEGER
  * unit_price : BIGINT
  * line_total : BIGINT
}

shop_order ||--o{ shop_order_item : "1 - n (xóa kèm)"
@enduml
```

## Hình 3.17: Nhóm khuyến mãi và chương trình liên quan

```plantuml
@startuml
hide circle
title Hình 3.17 - Nhóm khuyến mãi và chương trình liên quan

entity "voucher" as voucher {
  * id : BIGSERIAL <<PK>>
  --
  * code : VARCHAR(32) <<UQ>>
  * title : VARCHAR(255)
  * description : VARCHAR(500)
  * discount_type : VARCHAR(16)
  * discount_value : BIGINT
  max_discount : BIGINT
  * min_order_amount : BIGINT
  * total_quantity : INTEGER
  * remaining_quantity : INTEGER
  starts_at : TIMESTAMPTZ
  ends_at : TIMESTAMPTZ
  * active : BOOLEAN
  allowed_tier_codes : VARCHAR(128)
  * created_at : TIMESTAMPTZ
}

entity "flash_sale_slot" as flash_sale_slot {
  * id : BIGSERIAL <<PK>>
  --
  * title : VARCHAR(120)
  * starts_at : TIMESTAMPTZ
  * ends_at : TIMESTAMPTZ
  * active : BOOLEAN
  * created_at : TIMESTAMPTZ
}

entity "flash_sale_item" as flash_sale_item {
  * id : BIGSERIAL <<PK>>
  --
  * slot_id : BIGINT <<FK, ON DELETE CASCADE>>
  * product_id : BIGINT
  * flash_price : BIGINT
  * sort_order : INTEGER
  <<UQ(slot_id, product_id)>>
}

entity "gift_voucher_campaign" as gift_voucher_campaign {
  * id : BIGSERIAL <<PK>>
  --
  * name : VARCHAR(255)
  * description : VARCHAR(500)
  * trigger_category_slug : VARCHAR(64)
  * trigger_brand_slugs : VARCHAR(255)
  * redeem_category_slug : VARCHAR(64)
  * reward_amount_vnd : BIGINT
  * valid_days : INTEGER
  * active : BOOLEAN
  * created_at : TIMESTAMPTZ
}

entity "customer_gift_voucher" as customer_gift_voucher {
  * id : BIGSERIAL <<PK>>
  --
  * code : VARCHAR(40) <<UQ>>
  * campaign_id : BIGINT <<FK>>
  * customer_phone : VARCHAR(20)
  * reward_amount_vnd : BIGINT
  * redeem_category_slug : VARCHAR(64)
  * source_order_code : VARCHAR(32)
  * issued_at : TIMESTAMPTZ
  * expires_at : TIMESTAMPTZ
  * used : BOOLEAN
  used_order_code : VARCHAR(32)
  <<UQ(campaign_id, source_order_code)>>
}

entity "membership_tier" as membership_tier {
  * id : BIGSERIAL <<PK>>
  --
  * code : VARCHAR(32) <<UQ>>
  * label : VARCHAR(64)
  * min_lifetime_spent : BIGINT
  * earn_multiplier : NUMERIC(6,2)
  * sort_order : INTEGER
  * badge : VARCHAR(32)
  * active : BOOLEAN
}

entity "loyalty_settings" as loyalty_settings {
  * id : SMALLINT <<PK>> (luôn bằng 1)
  --
  * earn_spend_vnd : BIGINT
  * earn_points : INTEGER
  * redeem_vnd_per_point : BIGINT
  * updated_at : TIMESTAMPTZ
}

flash_sale_slot ||--o{ flash_sale_item : "1 - n (xóa kèm)"
gift_voucher_campaign ||--o{ customer_gift_voucher : "1 - n"
@enduml
```
