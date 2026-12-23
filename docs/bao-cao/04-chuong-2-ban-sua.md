# CHƯƠNG 2 – BẢN SỬA THEO NHẬN XÉT CỦA CÔ

Cách dùng: copy từ dòng `# CHƯƠNG 2: ...` đến hết phần 2.3.5 vào Word thay chương 2 cũ. Phần cuối file ("MỤC 3.1 CHUYỂN SANG CHƯƠNG 3") dán vào đầu chương 3. Bỏ hai phần "đối chiếu" và "cần xác nhận" ngay dưới đây.

## Những điểm đã đổi so với bản cũ

| # | Thay đổi | Lý do |
|---|---|---|
| 1 | Chuyển mục 2.3 "Kiến trúc tổng thể của hệ thống" (kèm Hình 2.1, Bảng 2.1) sang đầu chương 3, thành mục 3.1, Hình 3.1, Bảng 3.1 | Cô yêu cầu |
| 2 | Mục "Công nghệ phát triển hệ thống" từ 2.4 thành 2.3, các mục con 2.4.x thành 2.3.x | Do chuyển 2.3 đi |
| 3 | Mục "Nguyên tắc thiết kế gợi ý" từ "2.3.2" (sai số, nằm dưới 2.2) thành 2.2.6 | Sửa lỗi đánh số |
| 4 | Mục 2.2 viết lại và mở rộng thành 2.2.1 đến 2.2.6: phân loại hướng tiếp cận, luật kết hợp (mô tả support, confidence, lift bằng lời, không công thức), gợi ý theo thuộc tính, sản phẩm tương tự, cơ chế dự phòng | Cô nhận xét phần gợi ý còn sơ sài |
| 5 | Bỏ câu "gợi ý theo hành vi mua là định hướng phát triển" ở 2.2.2 cũ | Mâu thuẫn với code và các chương sau (đã triển khai) |
| 6 | Bỏ cách gọi "kiểu 1", "kiểu 2", dùng tên mô tả | Người đọc không biết "kiểu 1/2" là gì |
| 7 | Bỏ tên TechStore; "siêu thị" thành "cửa hàng"; "fulfillment" thành tiếng Việt | Theo yêu cầu của bạn và thống nhất thuật ngữ |
| 8 | Sửa mục JWT: bản cũ nói API gợi ý "khi người dùng đã xác thực", nhưng code cho phép truy cập công khai (`GET /api/products/**`) | Đúng với `SecurityConfig` |
| 9 | Bổ sung mục 2.3.6 "Thanh toán chuyển khoản QR và SePay" | Hệ thống dùng SePay thật, bản cũ chương 2 không có |
| 10 | Thêm thanh toán và trạng thái đơn vào 2.1.2 | Chuẩn bị cho sơ đồ trạng thái đơn hàng ở chương 3 |

## Việc bạn cần kiểm tra

1. Hình 2.1 (kiến trúc) khi chuyển sang chương 3 cần sửa lại nhãn: bỏ chữ "TechStore", đổi "Gợi ý kiểu 1/kiểu 2" thành tên mô tả, và nên thêm khối SePay và khối "phụ kiện tương thích" nếu hình chưa có.
2. Công thức và ví dụ số cụ thể không để ở chương 2, sẽ viết ở chương 3 với dữ liệu bám hệ thống.
3. Mục lục, danh mục hình và bảng cần cập nhật sau (Hình 2.1 thành Hình 3.1, Bảng 2.1 cũ thành Bảng 3.1, Bảng 2.1 mới là bảng so sánh hướng tiếp cận).

---

# CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ CÔNG NGHỆ SỬ DỤNG

Chương này trình bày các cơ sở lý thuyết và công nghệ liên quan đến việc xây dựng website thương mại điện tử bán thiết bị công nghệ có tích hợp gợi ý sản phẩm, bao gồm mô hình vận hành đa vai trò, quy trình mua – bán – giao nhận, quản lý kho và khuyến mãi, các phương pháp gợi ý sản phẩm, cùng các công nghệ phát triển ứng dụng web. Kiến trúc tổng thể, phân tích thiết kế và hiện thực cụ thể được trình bày ở Chương 3 và Chương 4.

## 2.1 Cơ sở lý thuyết về thương mại điện tử bán lẻ thiết bị công nghệ

Thương mại điện tử trong bán lẻ thiết bị công nghệ không chỉ là việc trưng bày sản phẩm trên website, mà còn là sự kết hợp giữa trải nghiệm mua sắm của khách hàng và năng lực vận hành của doanh nghiệp: quản lý danh mục, tồn kho theo biến thể, xử lý đơn hàng, thanh toán và hỗ trợ sau bán. Một hệ thống web phù hợp cần đồng thời phục vụ người mua (tìm kiếm, so sánh, đặt hàng) và người bán/quản trị (kho, đơn, báo cáo, khuyến mãi).

Trong phạm vi đề tài, ba nhóm cơ sở lý thuyết được xem xét gồm: mô hình cửa hàng điện tử đa vai trò; quy trình đặt hàng, giao nhận và bán tại quầy; quản lý kho biến thể và chương trình khuyến mãi.

### 2.1.1 Mô hình cửa hàng điện tử đa vai trò

Mô hình cửa hàng điện tử đa vai trò tổ chức hệ thống theo các nhóm người dùng có mục tiêu và quyền hạn khác nhau. Trong thực tiễn bán lẻ, ít nhất cần tách biệt:

- Khách hàng: khám phá sản phẩm, quyết định mua và theo dõi đơn hàng.
- Nhân viên bán hàng / cửa hàng: xử lý tồn kho, đơn hàng và giao dịch tại điểm bán.
- Quản trị viên: quản lý danh mục sản phẩm, tài khoản vận hành và chính sách khuyến mãi.

Việc phân quyền rõ ràng giúp giảm rủi ro thao tác sai, bảo vệ dữ liệu nghiệp vụ và tạo điều kiện mở rộng quy mô (ví dụ nhiều tài khoản Seller thuộc cùng một cửa hàng). Đồng thời, trải nghiệm giao diện cần được thiết kế phù hợp từng vai trò thay vì dùng chung một màn hình cho mọi đối tượng.

### 2.1.2 Quy trình đặt hàng, giao nhận và bán tại quầy

Trong TMĐT bán lẻ, hành trình mua hàng điển hình gồm: chọn sản phẩm → thêm giỏ → xác nhận thông tin giao nhận và thanh toán → tạo đơn → xử lý và giao nhận → hoàn tất. Tùy chiến lược kinh doanh, hệ thống có thể hỗ trợ nhiều hình thức nhận hàng:

1. Giao tận nơi (SHIP): đơn được xử lý theo chuỗi trạng thái vận chuyển đến khách.
2. Nhận tại cửa hàng (STORE): khách đặt online và đến cửa hàng nhận; đơn đi qua các trạng thái phù hợp với việc chuẩn bị và bàn giao tại quầy.
3. Bán tại quầy (POS): giao dịch phát sinh trực tiếp tại cửa hàng, thường hoàn tất ngay tại thời điểm bán.

Hình thức thanh toán cũng ảnh hưởng đến vòng đời của đơn. Đơn thanh toán chuyển khoản QR cần chờ xác nhận giao dịch trước khi được đưa vào xử lý, còn đơn thanh toán tiền mặt tại cửa hàng có thể vào xử lý ngay. Vì vậy, mỗi đơn hàng cần được quản lý bằng một mô hình trạng thái xác định, trong đó chỉ cho phép một số chuyển trạng thái hợp lệ (ví dụ chỉ được hủy khi đơn chưa giao đi hoặc chưa bàn giao). Mô hình trạng thái cụ thể của hệ thống được trình bày ở Chương 3.

Việc mô hình hóa đúng các luồng trên giúp hệ thống phản ánh trung thực doanh số theo kênh, tránh nhầm lẫn giữa đơn online nhận tại cửa hàng và đơn POS thuần túy, đồng thời hỗ trợ kiểm soát tồn kho nhất quán giữa các kênh.

### 2.1.3 Quản lý kho biến thể và chương trình khuyến mãi

Sản phẩm công nghệ thường được bán theo biến thể (dung lượng, màu sắc, cấu hình…). Do đó, tồn kho cần gắn với biến thể thay vì chỉ gắn với "sản phẩm gốc". Khi đặt hàng hoặc bán POS, hệ thống trừ tồn đúng biến thể để tránh bán vượt số lượng thực tế.

Bên cạnh đó, các chương trình khuyến mãi (giảm giá theo khung giờ, mã giảm giá, phiếu mua hàng theo chiến dịch…) là công cụ kích cầu phổ biến. Việc thiết kế khuyến mãi cần gắn với điều kiện áp dụng rõ ràng (danh mục, thương hiệu, thời gian hiệu lực…) để vừa linh hoạt về marketing, vừa kiểm soát được trong quy trình thanh toán và báo cáo.

## 2.2 Hệ thống gợi ý sản phẩm

Hệ thống gợi ý sản phẩm (product recommendation) là tập hợp các kỹ thuật đề xuất danh sách mặt hàng có khả năng phù hợp với người dùng, nhằm giảm chi phí tìm kiếm thông tin và tăng xác suất chuyển đổi. Trong TMĐT, gợi ý có thể xuất hiện ở trang chủ, trang chi tiết sản phẩm, giỏ hàng hoặc các khối "sản phẩm liên quan / vừa xem / thường mua cùng".

Hiệu quả của gợi ý phụ thuộc vào chất lượng dữ liệu hành vi, độ phủ danh mục và cách trình bày trên giao diện. Trong phạm vi đề tài, các hướng tiếp cận được xem xét gồm: gợi ý dựa trên lịch sử xem, gợi ý dựa trên hành vi mua (thường mua cùng), gợi ý dựa trên thuộc tính sản phẩm (phụ kiện tương thích) và gợi ý sản phẩm tương tự làm cơ chế dự phòng; đồng thời nêu các nguyên tắc thiết kế phù hợp môi trường đồ án.

### 2.2.1 Các hướng tiếp cận và dữ liệu đầu vào

Dữ liệu đầu vào của hệ thống gợi ý thường chia làm hai loại. Phản hồi tường minh (explicit feedback) là đánh giá, điểm số do người dùng chủ động cung cấp. Phản hồi ngầm (implicit feedback) là hành vi như xem sản phẩm, thêm giỏ, mua hàng; loại này dồi dào hơn nhưng chỉ gián tiếp thể hiện mức độ quan tâm. Hai khó khăn thường gặp là khởi đầu lạnh (cold start), khi sản phẩm hoặc người dùng mới chưa có dữ liệu hành vi, và dữ liệu thưa (sparsity), khi số lượng tương tác quá ít so với quy mô danh mục.

Các hướng tiếp cận phổ biến được so sánh trong Bảng 2.1.

Bảng 2.1. So sánh các hướng tiếp cận gợi ý sản phẩm

| Hướng tiếp cận | Dữ liệu sử dụng | Ưu điểm | Hạn chế | Áp dụng trong đề tài |
|---|---|---|---|---|
| Lọc theo nội dung (content-based) | Thuộc tính sản phẩm (danh mục, thông số kỹ thuật) | Không cần lịch sử mua, xử lý được sản phẩm mới | Phụ thuộc chất lượng thông số, ít bất ngờ | Có: phụ kiện tương thích, sản phẩm tương tự |
| Lọc cộng tác (collaborative filtering) | Ma trận người dùng – sản phẩm | Khai thác được sở thích tiềm ẩn | Cần nhiều dữ liệu, chịu ảnh hưởng của khởi đầu lạnh và dữ liệu thưa | Không |
| Luật kết hợp (association rules) | Các giỏ hàng/đơn hàng | Dễ hiểu, giải thích được | Cần đủ số đơn hoàn tất để thống kê ổn định | Có: thường mua cùng |
| Dựa trên ngữ cảnh/hành vi gần đây | Lịch sử xem trong phiên hoặc trên trình duyệt | Đơn giản, phản hồi nhanh | Chỉ phản ánh quan tâm ban đầu | Có: sản phẩm đã xem gần đây |
| Kết hợp (hybrid) | Nhiều nguồn trên | Bù trừ điểm yếu của từng hướng | Thiết kế phức tạp hơn | Có: ghép nhiều lớp theo thứ tự ưu tiên |

Lựa chọn của đề tài: do quy mô dữ liệu của một cửa hàng nhỏ, yêu cầu kết quả giải thích được và dễ vận hành trên backend, đề tài không dùng lọc cộng tác hay học máy. Thay vào đó, hệ thống kết hợp thống kê đồng xuất hiện trong đơn hàng, đối sánh thuộc tính sản phẩm và cơ chế dự phòng nhiều tầng, thuộc hướng tiếp cận kết hợp ở mức đơn giản.

### 2.2.2 Gợi ý dựa trên lịch sử xem (recently viewed)

Gợi ý theo lịch sử xem ghi nhận các sản phẩm người dùng đã mở xem trong thời gian gần đây và hiển thị lại dưới dạng danh sách "sản phẩm đã xem". Cách tiếp cận này thuộc nhóm tận dụng tín hiệu hành vi ngầm: việc xem sản phẩm cho thấy sự quan tâm ban đầu, dù chưa chắc đã mua.

Ưu điểm của phương pháp là dễ triển khai, phản hồi nhanh và dễ hiểu đối với người dùng. Quy trình điển hình gồm:

1. Người dùng xem trang chi tiết sản phẩm.
2. Hệ thống ghi nhận sản phẩm vào lịch sử xem (có giới hạn số phần tử, ưu tiên mới nhất).
3. Khi người dùng quay lại trang chủ hoặc các vị trí phù hợp, hệ thống hiển thị danh sách đã xem.
4. Người dùng có thể tiếp tục xem lại, loại bỏ từng mục hoặc xóa lịch sử.

Phương pháp này đặc biệt hữu ích khi khách đang so sánh nhiều sản phẩm cùng nhóm và cần quay lại nhanh các lựa chọn đã xem.

### 2.2.3 Gợi ý theo hành vi mua: sản phẩm thường mua cùng

Gợi ý theo hành vi mua dựa trên dữ liệu giao dịch đã hoàn tất để tìm các sản phẩm thường xuất hiện cùng nhau trong một đơn hàng (co-purchase, "thường mua cùng"). Hướng này gần với bài toán khai thác luật kết hợp trên dữ liệu bán hàng. So với lịch sử xem, tín hiệu mua phản ánh mức quan tâm mạnh hơn, và chỉ nên tính trên đơn hàng đã hoàn tất vì đơn bị hủy hoặc chưa hoàn tất không phản ánh việc mua thật.

Trong lý thuyết luật kết hợp, mức độ liên quan giữa hai sản phẩm thường được đo bằng ba chỉ số: độ hỗ trợ (support) là tỷ lệ đơn hàng chứa cả hai sản phẩm; độ tin cậy (confidence) là tỷ lệ đơn có sản phẩm thứ hai trong số các đơn đã có sản phẩm thứ nhất; độ nâng (lift) so sánh mức mua cùng nhau thực tế với mức được kỳ vọng nếu hai sản phẩm được mua độc lập.

Với bài toán gợi ý trên trang chi tiết, sản phẩm đang xem luôn cố định, nên thứ tự xếp hạng theo ba cách tính trên chủ yếu phụ thuộc vào một đại lượng: số đơn hoàn tất chứa đồng thời sản phẩm đang xem và sản phẩm ứng viên. Vì vậy hệ thống dùng trực tiếp đại lượng này làm điểm xếp hạng, không cần tính thêm các chỉ số chuẩn hóa. Cách làm này đơn giản, dễ giải thích và phù hợp với quy mô dữ liệu của một cửa hàng. Công thức tính điểm, quy trình xử lý và ví dụ trên dữ liệu của hệ thống được trình bày ở Chương 3.

Hạn chế của hướng này là sản phẩm mới hoặc ít bán chưa có đơn đồng mua, nên cần các hướng khác bù vào (mục 2.2.4 và 2.2.5).

### 2.2.4 Gợi ý theo thuộc tính sản phẩm: phụ kiện tương thích

Gợi ý theo thuộc tính (lọc theo nội dung) so khớp thông tin mô tả của sản phẩm thay vì dựa vào lịch sử mua. Với sản phẩm công nghệ, một loại thuộc tính quan trọng là tính tương thích: ốp lưng, sạc, dây đeo… chỉ phù hợp với một số mã máy nhất định.

Phương pháp gồm hai bước: (1) trích khóa nhận dạng thiết bị (mã model) từ thông số kỹ thuật của máy đang xem; (2) đối sánh với danh sách model tương thích được khai báo ở phụ kiện, rồi chọn các phụ kiện khớp. Ưu điểm của cách này là không cần dữ liệu đơn hàng, nên xử lý được cả thiết bị mới ra mắt chưa có ai mua kèm; hạn chế là phụ thuộc vào việc thông số kỹ thuật được nhập đầy đủ và thống nhất. Quy tắc khớp cụ thể được trình bày ở Chương 3.

### 2.2.5 Gợi ý sản phẩm tương tự và cơ chế dự phòng nhiều tầng

Gợi ý sản phẩm tương tự là hình thức đơn giản nhất của lọc theo nội dung: đề xuất các sản phẩm cùng danh mục với sản phẩm đang xem. Phương pháp này luôn có kết quả khi danh mục còn sản phẩm, nên thường được dùng làm lớp cuối cùng.

Mỗi phương pháp gợi ý ở trên có thể trả về kết quả rỗng hoặc không đủ số lượng, ví dụ sản phẩm chưa có đơn đồng mua hoặc chưa có phụ kiện khai báo tương thích. Cơ chế dự phòng (fallback) giải quyết vấn đề này bằng cách xếp các phương pháp thành các khối độc lập theo thứ tự ưu tiên. Khối nào không có kết quả thì được ẩn, các khối còn lại vẫn hiển thị; sản phẩm đã xuất hiện ở khối trước không lặp lại ở khối sau và mỗi khối có giới hạn số lượng. Nhờ đó trang sản phẩm vẫn có nội dung gợi ý phù hợp mà không cần dữ liệu hành vi đầy đủ ngay từ đầu. Thứ tự ưu tiên và quy trình hiển thị của hệ thống được trình bày ở Chương 3.

### 2.2.6 Nguyên tắc thiết kế gợi ý trong thương mại điện tử

Khi tích hợp gợi ý vào website bán hàng, cần tuân thủ các nguyên tắc sau:

- Minh bạch mục đích khối gợi ý (ví dụ "Sản phẩm đã xem", "Thường mua cùng", "Phụ kiện tương thích") để người dùng hiểu ngữ cảnh.
- Không làm rối giao diện; ưu tiên vị trí và số lượng đề xuất vừa đủ.
- Tôn trọng quyền kiểm soát của người dùng (cho phép xóa lịch sử xem khi cần).
- Phân biệt rõ gợi ý với quảng cáo cứng hoặc nội dung giả lập thiếu căn cứ dữ liệu.
- Kết hợp nhiều tín hiệu (xem, mua, thuộc tính) theo thứ tự ưu tiên và có cơ chế dự phòng khi thiếu dữ liệu.
- Đảm bảo gợi ý không phá vỡ ràng buộc nghiệp vụ: chỉ đề xuất sản phẩm đang bán, loại trừ sản phẩm đang xem và không lặp lại giữa các khối gợi ý.

## 2.3 Công nghệ phát triển hệ thống

Các công nghệ được lựa chọn dựa trên khả năng phát triển ứng dụng web hiện đại, tổ chức mã nguồn theo phân hệ nghiệp vụ, tích hợp API, hỗ trợ cơ sở dữ liệu quan hệ và tính phù hợp với phạm vi đề tài: xây dựng website thương mại điện tử tích hợp hệ thống gợi ý sản phẩm gồm gợi ý theo lịch sử xem, thường mua cùng, phụ kiện tương thích và sản phẩm tương tự.

### 2.3.1 Kiến trúc client–server và RESTful API

Kiến trúc client–server phân tách ứng dụng thành phía client (hiển thị giao diện, tiếp nhận thao tác, gửi yêu cầu) và phía server (xử lý nghiệp vụ, truy cập cơ sở dữ liệu, trả kết quả). Việc phân tách này hỗ trợ bảo trì, kiểm thử và mở rộng hệ thống.

Client và server giao tiếp qua HTTP. RESTful API là phong cách kiến trúc trong đó tài nguyên được biểu diễn bằng URL và thao tác được thực hiện qua các phương thức HTTP: GET (truy vấn), POST (tạo mới), PATCH (cập nhật một phần), PUT (thay thế toàn bộ) và DELETE (xóa). Dữ liệu trao đổi thường ở dạng JSON.

Với hệ thống này, các nhóm tài nguyên điển hình gồm sản phẩm, danh mục, biến thể tồn kho, đơn hàng và tài khoản. Các thành phần gợi ý được phân bổ theo vị trí xử lý: lịch sử xem được lưu và đọc ngay trên trình duyệt; sản phẩm thường mua cùng và phụ kiện tương thích do backend tính toán từ dữ liệu đơn hàng và thông số sản phẩm rồi trả về qua API; sản phẩm tương tự được lấy qua API sản phẩm theo danh mục. Frontend không truy cập trực tiếp cơ sở dữ liệu.

### 2.3.2 Next.js và React

React là thư viện JavaScript xây dựng giao diện theo mô hình component, giúp tái sử dụng mã nguồn, quản lý trạng thái và chia nhỏ ứng dụng thành các đơn vị dễ bảo trì. Next.js là framework dựa trên React, bổ sung khả năng định tuyến theo thư mục, tối ưu hóa build, kết hợp rendering phía server và client, quản lý tài nguyên tĩnh. TypeScript được sử dụng cùng React và Next.js để bổ sung kiểm tra kiểu dữ liệu, hạn chế lỗi do dữ liệu không đúng cấu trúc. Giao diện được hỗ trợ bởi Tailwind CSS; giao tiếp với backend thực hiện qua HTTP client (Axios).

Trong đề tài, Next.js đảm nhiệm giao diện cửa hàng (duyệt sản phẩm, giỏ hàng, đặt hàng) và giao diện theo vai trò Admin/Seller (quản lý sản phẩm, kho, đơn hàng). Đối với hệ thống gợi ý:

- Lịch sử xem: khi người dùng xem trang chi tiết sản phẩm, frontend ghi nhận lịch sử vào localStorage và hiển thị danh sách "đã xem gần đây".
- Thường mua cùng và phụ kiện tương thích: frontend gọi API và hiển thị kết quả do backend tính toán.
- Sản phẩm tương tự: frontend lấy sản phẩm cùng danh mục qua API.
- Frontend ghép các khối theo thứ tự ưu tiên và loại các sản phẩm trùng nhau trước khi hiển thị.

### 2.3.3 Spring Boot và kiến trúc hexagonal

Spring Boot là framework phát triển ứng dụng server trên nền tảng Java, phù hợp xây dựng REST API, tích hợp bảo mật và truy cập cơ sở dữ liệu. Backend của hệ thống được tổ chức theo hướng hexagonal (ports & adapters), tách rõ lõi nghiệp vụ khỏi chi tiết kỹ thuật của framework web và lớp lưu trữ.

Các thành phần cơ bản gồm:

- Domain / application: mô hình nghiệp vụ, quy tắc và các use case.
- Inbound adapter (web): tiếp nhận yêu cầu HTTP, ánh xạ DTO và gọi use case.
- Outbound adapter (persistence): truy vấn cơ sở dữ liệu và ánh xạ giữa thực thể lưu trữ với mô hình nghiệp vụ.
- Port: hợp đồng giao tiếp giữa lõi ứng dụng và các adapter.
- Security: xác thực và phân quyền theo vai trò (Admin, Seller, Customer).

Backend được chia theo phân hệ nghiệp vụ chính như auth, catalog, inventory, order, payment, review, recommend, cùng các thành phần dùng chung (config, security, shared). Cách tổ chức này hỗ trợ RESTful API và cho phép phân hệ gợi ý (recommend) phát triển độc lập: các thuật toán xếp hạng nằm trong lõi nghiệp vụ, còn truy vấn dữ liệu đơn hàng và sản phẩm nằm ở adapter lưu trữ.

### 2.3.4 PostgreSQL và Spring Data JPA

PostgreSQL là hệ quản trị cơ sở dữ liệu quan hệ mã nguồn mở, lưu trữ dữ liệu dưới dạng bảng với khóa chính, khóa ngoại và ràng buộc dữ liệu. Cơ sở dữ liệu quan hệ phù hợp với hệ thống cần quản lý nhiều thực thể có mối liên hệ rõ ràng như tài khoản, sản phẩm, biến thể tồn kho, đơn hàng, dòng đơn và nhật ký điều chỉnh kho.

Spring Data JPA là lớp truy cập dữ liệu trên JPA, cho phép backend thao tác PostgreSQL thông qua repository và ánh xạ đối tượng–quan hệ. Trong kiến trúc hexagonal, JPA entity và Spring Data repository thuộc persistence adapter; dữ liệu được ánh xạ sang mô hình domain trước khi đi vào use case.

Về gợi ý sản phẩm: gợi ý thường mua cùng lấy nguồn từ dữ liệu đơn hàng và dòng đơn đã lưu trên PostgreSQL, tính bằng truy vấn đếm số đơn hoàn tất chứa đồng thời hai sản phẩm; phụ kiện tương thích đọc thông số kỹ thuật của sản phẩm trong cơ sở dữ liệu; lịch sử xem không lưu trên máy chủ vì được giữ trên trình duyệt người dùng.

### 2.3.5 JWT và bcrypt

JSON Web Token (JWT) là chuẩn truyền thông tin xác thực dưới dạng token gồm header, payload và signature. Sau khi đăng nhập thành công, server tạo JWT gửi về client; trong các yêu cầu tiếp theo, client gửi token để server kiểm tra chữ ký và thời hạn trước khi cho phép truy cập. Hệ thống sử dụng JWT trong lớp Spring Security với cặp token truy cập (access token) và token làm mới (refresh token). Các token được trả về trong cookie httpOnly với thuộc tính SameSite=Strict, giúp mã JavaScript phía trình duyệt không đọc được token và hạn chế gửi chéo trang. JWT phù hợp với giao tiếp HTTP theo hướng không phụ thuộc phiên trạng thái phức tạp trên server, nhưng không nên lưu thông tin nhạy cảm trong payload.

Bcrypt là thuật toán băm mật khẩu một chiều. Hệ thống không lưu mật khẩu gốc mà lưu giá trị băm thông qua BCryptPasswordEncoder của Spring Security; khi đăng nhập, mật khẩu nhập vào được so sánh với giá trị băm đã lưu. Bcrypt sử dụng salt và có thể cấu hình chi phí tính toán, giúp giảm rủi ro khi dữ liệu bị lộ.

Việc kết hợp JWT và bcrypt giúp hệ thống thực hiện hai nhiệm vụ: bcrypt bảo vệ mật khẩu trong cơ sở dữ liệu; JWT xác thực người dùng khi truy cập các tài nguyên cần đăng nhập và hỗ trợ phân quyền theo vai trò (Admin, Seller, Customer). Cơ chế này áp dụng cho các API quản trị và nghiệp vụ của Seller, Admin và khách hàng đã đăng nhập. Các API xem sản phẩm, danh mục và gợi ý (thường mua cùng, phụ kiện tương thích) cho phép truy cập công khai nên khách chưa đăng nhập vẫn nhận được gợi ý; lịch sử xem vận hành trên trình duyệt nên không phụ thuộc JWT.

### 2.3.6 Thanh toán chuyển khoản QR và SePay

Chuyển khoản QR là hình thức thanh toán mà hệ thống tạo mã QR chứa sẵn thông tin tài khoản nhận, số tiền và nội dung chuyển khoản gắn với mã đơn hàng; khách quét mã bằng ứng dụng ngân hàng để thanh toán. Hệ thống sử dụng chuẩn VietQR để tạo ảnh mã QR.

SePay là dịch vụ theo dõi biến động số dư tài khoản ngân hàng và thông báo giao dịch cho hệ thống bên ngoài. Hệ thống xác nhận thanh toán theo hai cách: truy vấn API giao dịch của SePay khi khách xem trạng thái thanh toán, và nhận thông báo giao dịch qua webhook được bảo vệ bằng khóa bí mật gửi kèm trong tiêu đề yêu cầu. Giao dịch được đối chiếu với đơn hàng qua nội dung chuyển khoản và số tiền. Khi khớp, đơn chuyển từ trạng thái chờ thanh toán sang trạng thái xử lý. Đơn chưa thanh toán sau thời hạn quy định (mặc định 5 phút) bị hủy và tồn kho được hoàn lại.

---

# MỤC 3.1 CHUYỂN SANG CHƯƠNG 3

Dán vào đầu chương 3 (làm mục 3.1). Các mục còn lại của chương 3 đánh số lại từ 3.2. Phần này thay cho mục 2.3 cũ.

## 3.1 Kiến trúc tổng thể của hệ thống

Hệ thống được tổ chức theo mô hình client–server, trong đó giao diện người dùng, xử lý nghiệp vụ và lưu trữ dữ liệu được tách thành các thành phần có trách nhiệm riêng. Người dùng (khách hàng, Seller và Admin) truy cập qua trình duyệt web. Frontend tiếp nhận thao tác người dùng và gửi yêu cầu đến backend. Backend chịu trách nhiệm xác thực, phân quyền, kiểm tra dữ liệu, xử lý nghiệp vụ và truy cập cơ sở dữ liệu.

Cơ sở dữ liệu lưu trữ thông tin tài khoản và hồ sơ theo vai trò, danh mục sản phẩm, thông số kỹ thuật, biến thể tồn kho, đơn hàng và dòng đơn, nhật ký điều chỉnh kho, cùng các dữ liệu khuyến mãi liên quan (voucher, flash sale, phiếu mua hàng…). Hệ thống gợi ý sản phẩm gồm bốn thành phần đặt ở các vị trí xử lý khác nhau: (1) gợi ý theo lịch sử xem gần đây, thực hiện phía frontend bằng dữ liệu trên trình duyệt; (2) gợi ý sản phẩm thường mua cùng, dựa trên phân tích dữ liệu đơn hàng hoàn tất phía backend; (3) gợi ý phụ kiện tương thích, dựa trên đối sánh thông số kỹ thuật phía backend; (4) gợi ý sản phẩm tương tự cùng danh mục, đóng vai trò dự phòng. Thanh toán chuyển khoản QR được xác nhận thông qua dịch vụ bên ngoài SePay. Frontend không truy cập trực tiếp cơ sở dữ liệu; mọi thao tác nghiệp vụ đi qua API của backend.

[Chèn hình kiến trúc tại đây]

Hình 3.1. Sơ đồ kiến trúc tổng thể của hệ thống

Frontend và backend trao đổi dữ liệu qua RESTful API, chủ yếu dưới dạng JSON. Các API yêu cầu đăng nhập sử dụng JWT. Thông tin kết nối cơ sở dữ liệu và bí mật xác thực được quản lý tại backend, không công khai phía giao diện.

Về tổ chức mã nguồn phía máy chủ, hệ thống áp dụng hướng hexagonal (ports & adapters): phần lõi nghiệp vụ (domain/application) không phụ thuộc trực tiếp vào chi tiết framework web hay JPA; các adapter đầu vào (controller) và đầu ra (persistence, bảo mật, thanh toán) đóng vai trò kết nối ra bên ngoài.

Bảng 3.1. Các thành phần trong kiến trúc tổng thể và công nghệ sử dụng

| Thành phần | Trách nhiệm chính | Công nghệ sử dụng |
|---|---|---|
| Frontend web | Hiển thị giao diện, tiếp nhận thao tác và gọi API | Next.js, React, TypeScript, Tailwind CSS |
| Backend API | Xác thực, phân quyền, xử lý nghiệp vụ theo use case | Spring Boot, Java, kiến trúc hexagonal |
| Lớp truy cập dữ liệu | Thực hiện truy vấn và ánh xạ dữ liệu | Spring Data JPA |
| Cơ sở dữ liệu | Lưu trữ dữ liệu nghiệp vụ của hệ thống | PostgreSQL |
| Xác thực | Bảo vệ mật khẩu và xác minh người dùng / phiên đăng nhập | Spring Security, JWT, bcrypt |
| Gợi ý theo lịch sử xem | Lưu và hiển thị sản phẩm đã xem gần đây | localStorage (frontend) |
| Gợi ý thường mua cùng | Xếp hạng sản phẩm hay được mua cùng nhau | Truy vấn đếm trên order / order_item (backend) |
| Gợi ý phụ kiện tương thích | Đối sánh thông số kỹ thuật giữa thiết bị và phụ kiện | Domain service đối sánh model (backend) |
| Gợi ý sản phẩm tương tự | Lấy sản phẩm cùng danh mục làm lớp dự phòng | API sản phẩm theo danh mục |
| Thanh toán QR | Tạo mã QR, xác nhận giao dịch chuyển khoản | VietQR, SePay (API giao dịch và webhook) |
