-- Insert dummy tours if none exist for a specific user. We'll just insert some generic tours and bookings.
-- Assuming we have at least one user with role 'SUB_COMPANY' or we can just create one if we want.
-- But using UUIDs in SQL is easy.

SET FOREIGN_KEY_CHECKS = 0;

-- 1. Create a dummy sub_company user (if not exists, but we'll just insert a new one for testing)
INSERT INTO users (user_id, email, password, first_name, last_name, phone_number, role, status, created_at)
VALUES ('mock-company-1', 'mockcompany1@tourify.com', 'hashed_pass', 'Công ty', 'Mock Test', '0912345678', 'SUB_COMPANY', 'active', '2026-01-01 00:00:00')
ON DUPLICATE KEY UPDATE first_name='Công ty', last_name='Mock Test';

-- 2. Create some dummy tours managed by this company
INSERT INTO tours (tour_id, manage_by, tour_name, description, duration, price, min_people, max_people, status, created_at, updated_at)
VALUES 
('mock-tour-1', 'mock-company-1', 'Tour Hạ Long 2 ngày 1 đêm', 'Khám phá vịnh Hạ Long', 2, 2500000, 10, 50, 'active', '2026-04-01 00:00:00', '2026-04-01 00:00:00'),
('mock-tour-2', 'mock-company-1', 'Tour Sapa 3 ngày 2 đêm', 'Check-in Fansipan', 3, 3500000, 5, 30, 'active', '2026-04-05 00:00:00', '2026-04-05 00:00:00'),
('mock-tour-3', 'mock-company-1', 'Tour Đà Nẵng - Hội An', 'Du lịch miền trung', 4, 4500000, 10, 40, 'active', '2026-04-10 00:00:00', '2026-04-10 00:00:00'),
('mock-tour-4', 'mock-company-1', 'Tour Phú Quốc', 'Nghỉ dưỡng 5 sao', 3, 6000000, 2, 20, 'active', '2026-04-15 00:00:00', '2026-04-15 00:00:00')
ON DUPLICATE KEY UPDATE price=price;

-- 3. Create dummy bookings spread out over May 2026 (matching the mockup dates)
-- We will insert ~ 15 bookings across May 1 to May 22
INSERT INTO bookings_tour (booking_id, user_id, tour_id, adult_number, child_number, total_price, status, created_at, day_start, day_end)
VALUES
('mock-booking-01', 'mock-company-1', 'mock-tour-1', 2, 0, 5000000, 'PAID', '2026-05-01 10:00:00', '2026-05-05 08:00:00', '2026-05-06 17:00:00'),
('mock-booking-02', 'mock-company-1', 'mock-tour-2', 4, 1, 14000000, 'PAID', '2026-05-02 11:30:00', '2026-05-10 08:00:00', '2026-05-12 17:00:00'),
('mock-booking-03', 'mock-company-1', 'mock-tour-1', 1, 0, 2500000, 'PAID', '2026-05-03 09:15:00', '2026-05-15 08:00:00', '2026-05-16 17:00:00'),
('mock-booking-04', 'mock-company-1', 'mock-tour-3', 2, 2, 9000000, 'PAID', '2026-05-05 14:20:00', '2026-05-20 08:00:00', '2026-05-23 17:00:00'),
('mock-booking-05', 'mock-company-1', 'mock-tour-4', 2, 0, 12000000, 'PAID', '2026-05-06 16:45:00', '2026-05-25 08:00:00', '2026-05-27 17:00:00'),
('mock-booking-06', 'mock-company-1', 'mock-tour-2', 3, 0, 10500000, 'PAID', '2026-05-08 08:30:00', '2026-05-12 08:00:00', '2026-05-14 17:00:00'),
('mock-booking-07', 'mock-company-1', 'mock-tour-3', 5, 0, 22500000, 'PAID', '2026-05-10 10:10:00', '2026-05-22 08:00:00', '2026-05-25 17:00:00'),
('mock-booking-08', 'mock-company-1', 'mock-tour-1', 2, 0, 5000000, 'PAID', '2026-05-12 13:00:00', '2026-05-18 08:00:00', '2026-05-19 17:00:00'),
('mock-booking-09', 'mock-company-1', 'mock-tour-4', 4, 0, 24000000, 'PAID', '2026-05-13 11:20:00', '2026-05-28 08:00:00', '2026-05-30 17:00:00'),
('mock-booking-10', 'mock-company-1', 'mock-tour-2', 2, 1, 7000000, 'PAID', '2026-05-15 09:40:00', '2026-05-20 08:00:00', '2026-05-22 17:00:00'),
('mock-booking-11', 'mock-company-1', 'mock-tour-3', 2, 0, 9000000, 'PAID', '2026-05-17 15:50:00', '2026-05-25 08:00:00', '2026-05-28 17:00:00'),
('mock-booking-12', 'mock-company-1', 'mock-tour-1', 6, 0, 15000000, 'PAID', '2026-05-19 10:05:00', '2026-05-22 08:00:00', '2026-05-23 17:00:00'),
('mock-booking-13', 'mock-company-1', 'mock-tour-4', 2, 0, 12000000, 'PAID', '2026-05-20 14:30:00', '2026-06-01 08:00:00', '2026-06-03 17:00:00'),
('mock-booking-14', 'mock-company-1', 'mock-tour-2', 5, 0, 17500000, 'PAID', '2026-05-21 08:15:00', '2026-05-30 08:00:00', '2026-06-01 17:00:00'),
('mock-booking-15', 'mock-company-1', 'mock-tour-3', 2, 0, 9000000, 'PAID', '2026-05-22 11:00:00', '2026-06-05 08:00:00', '2026-06-08 17:00:00')
ON DUPLICATE KEY UPDATE total_price=total_price;

SET FOREIGN_KEY_CHECKS = 1;
