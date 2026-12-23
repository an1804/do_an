-- Fill missing brand/type/filter specs so admin forms and storefront filters
-- stay aligned for every category. Existing non-empty labels are kept.

INSERT INTO product_spec (product_id, label, value, sort_order)
SELECT p.id,
       v.label,
       v.value,
       COALESCE((SELECT MAX(s.sort_order) + 1 FROM product_spec s WHERE s.product_id = p.id), 0)
FROM product p
JOIN (
    VALUES
        ('iphone-16-pro-256gb', 'Thương hiệu', 'iPhone'),
        ('iphone-16-pro-256gb', 'Loại sản phẩm', 'iPhone (iOS)'),
        ('iphone-16-128gb', 'Thương hiệu', 'iPhone'),
        ('iphone-16-128gb', 'Loại sản phẩm', 'iPhone (iOS)'),
        ('samsung-galaxy-s25-ultra', 'Thương hiệu', 'Samsung'),
        ('samsung-galaxy-s25-ultra', 'Loại sản phẩm', 'Android'),
        ('xiaomi-15', 'Thương hiệu', 'Xiaomi'),
        ('xiaomi-15', 'Loại sản phẩm', 'Android'),
        ('oppo-reno13-256gb', 'Thương hiệu', 'OPPO'),
        ('oppo-reno13-256gb', 'Loại sản phẩm', 'Android'),
        ('samsung-galaxy-a56', 'Thương hiệu', 'Samsung'),
        ('samsung-galaxy-a56', 'Loại sản phẩm', 'Android'),
        ('vivo-v40-256gb', 'Thương hiệu', 'vivo'),
        ('vivo-v40-256gb', 'Loại sản phẩm', 'Android'),

        ('macbook-air-m3-13', 'Thương hiệu', 'MacBook'),
        ('macbook-air-m3-13', 'Loại sản phẩm', 'MacBook, Laptop AI'),
        ('macbook-pro-m4-14', 'Thương hiệu', 'MacBook'),
        ('macbook-pro-m4-14', 'Loại sản phẩm', 'MacBook, Laptop AI'),
        ('asus-vivobook-15', 'Thương hiệu', 'ASUS'),
        ('asus-vivobook-15', 'Loại sản phẩm', 'Laptop văn phòng'),
        ('dell-xps-14', 'Thương hiệu', 'Dell'),
        ('dell-xps-14', 'Loại sản phẩm', 'Laptop AI'),
        ('hp-pavilion-16-ultra5', 'Thương hiệu', 'HP'),
        ('hp-pavilion-16-ultra5', 'Loại sản phẩm', 'Laptop AI'),
        ('lenovo-ideapad-slim-5', 'Thương hiệu', 'Lenovo'),
        ('lenovo-ideapad-slim-5', 'Loại sản phẩm', 'Laptop văn phòng'),
        ('acer-aspire-5', 'Thương hiệu', 'Acer'),
        ('acer-aspire-5', 'Loại sản phẩm', 'Laptop văn phòng'),
        ('msi-thin-15-rtx4050', 'Thương hiệu', 'MSI'),
        ('msi-thin-15-rtx4050', 'Loại sản phẩm', 'Laptop Gaming'),
        ('gigabyte-g6-rtx4060', 'Thương hiệu', 'Gigabyte'),
        ('gigabyte-g6-rtx4060', 'Loại sản phẩm', 'Laptop Gaming'),
        ('asus-rog-strix-g16', 'Thương hiệu', 'ASUS'),
        ('asus-rog-strix-g16', 'Loại sản phẩm', 'Laptop Gaming'),
        ('hp-victus-16-rtx4060', 'Thương hiệu', 'HP'),
        ('hp-victus-16-rtx4060', 'Loại sản phẩm', 'Laptop Gaming'),
        ('lenovo-legion-5-rtx4060', 'Thương hiệu', 'Lenovo'),
        ('lenovo-legion-5-rtx4060', 'Loại sản phẩm', 'Laptop Gaming'),
        ('dell-inspiron-15-i5', 'Thương hiệu', 'Dell'),
        ('dell-inspiron-15-i5', 'Loại sản phẩm', 'Laptop văn phòng'),
        ('asus-zenbook-14-oled', 'Thương hiệu', 'ASUS'),
        ('asus-zenbook-14-oled', 'Loại sản phẩm', 'Laptop AI'),

        ('ipad-air-m2-11', 'Thương hiệu', 'iPad'),
        ('ipad-air-m2-11', 'Loại sản phẩm', 'iPad'),
        ('ipad-pro-m4-11', 'Thương hiệu', 'iPad'),
        ('ipad-pro-m4-11', 'Loại sản phẩm', 'iPad'),
        ('ipad-11-a16-128gb', 'Thương hiệu', 'iPad'),
        ('ipad-11-a16-128gb', 'Loại sản phẩm', 'iPad'),
        ('samsung-galaxy-tab-s10-ultra', 'Thương hiệu', 'Samsung'),
        ('samsung-galaxy-tab-s10-ultra', 'Loại sản phẩm', 'Android'),
        ('samsung-galaxy-tab-a9-plus', 'Thương hiệu', 'Samsung'),
        ('samsung-galaxy-tab-a9-plus', 'Loại sản phẩm', 'Máy tính bảng học tập'),
        ('samsung-galaxy-tab-s10-fe', 'Thương hiệu', 'Samsung'),
        ('samsung-galaxy-tab-s10-fe', 'Loại sản phẩm', 'Android'),
        ('xiaomi-pad-7', 'Thương hiệu', 'Xiaomi'),
        ('xiaomi-pad-7', 'Loại sản phẩm', 'Android'),
        ('xiaomi-redmi-pad-pro', 'Thương hiệu', 'Xiaomi'),
        ('xiaomi-redmi-pad-pro', 'Loại sản phẩm', 'Android'),
        ('oppo-pad-3', 'Thương hiệu', 'OPPO'),
        ('oppo-pad-3', 'Loại sản phẩm', 'Android'),
        ('motorola-tab-g70', 'Thương hiệu', 'Motorola'),
        ('motorola-tab-g70', 'Loại sản phẩm', 'Android'),
        ('lenovo-tab-p12', 'Thương hiệu', 'Lenovo'),
        ('lenovo-tab-p12', 'Loại sản phẩm', 'Android'),
        ('honor-pad-9', 'Thương hiệu', 'HONOR'),
        ('honor-pad-9', 'Loại sản phẩm', 'Android'),

        ('samsung-odyssey-g5-27', 'Thương hiệu', 'Samsung'),
        ('samsung-odyssey-g5-27', 'Loại sản phẩm', 'Gaming'),
        ('msi-mag-275f', 'Thương hiệu', 'MSI'),
        ('msi-mag-275f', 'Loại sản phẩm', 'Gaming'),
        ('asus-tuf-vg279q3a', 'Thương hiệu', 'ASUS'),
        ('asus-tuf-vg279q3a', 'Loại sản phẩm', 'Gaming'),
        ('dell-s2725hs', 'Thương hiệu', 'Dell'),
        ('dell-s2725hs', 'Loại sản phẩm', 'Văn phòng'),
        ('xiaomi-a27i', 'Thương hiệu', 'Xiaomi'),
        ('xiaomi-a27i', 'Loại sản phẩm', 'Văn phòng'),
        ('dell-p2425h', 'Thương hiệu', 'Dell'),
        ('dell-p2425h', 'Loại sản phẩm', 'Văn phòng'),
        ('msi-modern-md271p', 'Thương hiệu', 'MSI'),
        ('msi-modern-md271p', 'Loại sản phẩm', 'Văn phòng'),
        ('asus-proart-pa279crv', 'Thương hiệu', 'ASUS'),
        ('asus-proart-pa279crv', 'Loại sản phẩm', 'Đồ họa'),
        ('samsung-viewfinity-s8', 'Thương hiệu', 'Samsung'),
        ('samsung-viewfinity-s8', 'Loại sản phẩm', 'Đồ họa'),
        ('xiaomi-g-pro-27i', 'Thương hiệu', 'Xiaomi'),
        ('xiaomi-g-pro-27i', 'Loại sản phẩm', 'Gaming'),
        ('asus-va27ehf', 'Thương hiệu', 'ASUS'),
        ('asus-va27ehf', 'Loại sản phẩm', 'Văn phòng'),
        ('msi-mag-323upf', 'Thương hiệu', 'MSI'),
        ('msi-mag-323upf', 'Loại sản phẩm', 'Gaming, Đồ họa'),

        ('apple-watch-series-10', 'Thương hiệu', 'Apple'),
        ('apple-watch-series-10', 'Loại sản phẩm', 'Đồng hồ đa tiện ích'),
        ('apple-watch-series-10', 'Kích thước mặt', 'Trên 45 mm'),
        ('apple-watch-series-10', 'Hình dáng mặt', 'Vuông'),
        ('apple-watch-series-10', 'Thời lượng pin', 'Dưới 2 ngày'),
        ('apple-watch-series-10', 'Môn thể thao', 'Chạy bộ, Bơi lội, Đạp xe, Yoga'),
        ('apple-watch-series-10', 'Tiện ích', 'Màn hình luôn hiển thị, Màn hình AMOLED/OLED (màu đen sâu, tiết kiệm pin), GPS độc lập, Phát hiện té ngã, Nghe nhạc, Kết nối bluetooth với tai nghe, Nghe gọi ngay trên đồng hồ'),
        ('apple-watch-series-10', 'Theo dõi sức khoẻ', 'Đo nồng độ oxy trong máu (SpO2), Theo dõi giấc ngủ, Đo nhịp tim, Đếm số bước chân, Điện tâm đồ (ECG)'),

        ('samsung-crystal-uhd-55', 'Thương hiệu', 'Samsung'),

        ('airpods-pro-2', 'Nhóm phụ kiện', 'Điện thoại'),
        ('airpods-pro-2', 'Kiểu', 'In-ear không dây'),
        ('airpods-pro-2', 'Cổng', 'USB-C'),
        ('airpods-pro-2', 'Chuẩn kháng', 'IP54'),
        ('sony-wh-1000xm5', 'Nhóm phụ kiện', 'Laptop'),
        ('sony-wh-1000xm5', 'Kết nối', 'Bluetooth 5.2'),
        ('sony-wh-1000xm5', 'Tương thích', 'Android, iOS, Windows, macOS'),
        ('sony-wh-1000xm5', 'Chuẩn kháng', 'Không'),
        ('galaxy-buds3-pro', 'Kiểu', 'In-ear không dây'),
        ('galaxy-buds3-pro', 'Cổng', 'USB-C'),
        ('galaxy-buds3-pro', 'Tương thích', 'Android, Galaxy'),
        ('cu-sac-45w', 'Thương hiệu', 'Anker'),
        ('day-sac-usb-c-1m', 'Thương hiệu', 'Ugreen'),
        ('sac-du-phong-20000mah', 'Thương hiệu', 'Anker'),
        ('tui-dung-laptop-15', 'Thương hiệu', 'Baseus'),
        ('op-lung-galaxy-s25-ultra', 'Thương hiệu', 'Samsung'),
        ('op-lung-galaxy-s25-ultra', 'Bảo vệ', 'Gờ camera, cạnh viền')
) AS v(slug, label, value) ON p.slug = v.slug
WHERE NOT EXISTS (
    SELECT 1
    FROM product_spec s
    WHERE s.product_id = p.id
      AND lower(s.label) = lower(v.label)
);

UPDATE product_spec ps
SET value = ps.value || ' 120Hz'
FROM product p
WHERE ps.product_id = p.id
  AND ps.label = 'Màn hình'
  AND p.slug IN ('iphone-16-pro-256gb', 'iphone-16-128gb', 'samsung-galaxy-s25-ultra')
  AND ps.value NOT ILIKE '%Hz%';
