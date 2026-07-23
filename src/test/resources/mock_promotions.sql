SET FOREIGN_KEY_CHECKS = 0;

-- 1. Insert 2 promotions
INSERT INTO promotions (promotion_id, create_by, code, quantity, conditions, discount_percent, start_time, end_time, status, description, min_purchase)
VALUES 
('mock-promo-summer20', 'mock-company-1', 'SUMMER20', 100, 'Áp dụng cho mùa hè', 20, '2025-01-01 00:00:00', '2028-12-31 23:59:59', 'active', 'Giảm 20% cho tất cả các tour', 0),
('mock-promo-50k', 'mock-company-1', 'DISCOUNT50K', 100, 'Giảm giá trực tiếp 50k', NULL, '2025-01-01 00:00:00', '2028-12-31 23:59:59', 'active', 'Giảm 50.000 VNĐ cho đơn từ 1.000.000 VNĐ', 1000000)
ON DUPLICATE KEY UPDATE code=code;

-- 2. Link promotions to ALL tours
-- We need to insert into tour_promotions (tour_id, promotion_id)
-- We will use INSERT IGNORE so if it already exists it won't fail.
INSERT IGNORE INTO tour_promotions (tour_id, promotion_id)
SELECT tour_id, 'mock-promo-summer20' FROM tours;

INSERT IGNORE INTO tour_promotions (tour_id, promotion_id)
SELECT tour_id, 'mock-promo-50k' FROM tours;

SET FOREIGN_KEY_CHECKS = 1;
