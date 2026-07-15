# 📚 TÀI LIỆU GIẢI THÍCH TOÀN BỘ DATABASE TOURIFY

> **Dự án:** Tourify - Hệ thống đặt tour du lịch trực tuyến
> **Database:** MySQL - `tourify`
> **Tổng số bảng:** 33 bảng
> **Ngày tạo tài liệu:** 02/07/2026

---

## 📋 MỤC LỤC

1. [Tổng quan hệ thống](#1-tổng-quan-hệ-thống)
2. [Sơ đồ quan hệ giữa các bảng](#2-sơ-đồ-quan-hệ-giữa-các-bảng)
3. [NHÓM 1 - Quản lý Người dùng & Phân quyền](#nhóm-1---quản-lý-người-dùng--phân-quyền)
4. [NHÓM 2 - Quản lý Tour & Thông tin Tour](#nhóm-2---quản-lý-tour--thông-tin-tour)
5. [NHÓM 3 - Đặt tour & Thanh toán](#nhóm-3---đặt-tour--thanh-toán)
6. [NHÓM 4 - Tương tác & Giao tiếp](#nhóm-4---tương-tác--giao-tiếp)
7. [NHÓM 5 - Khuyến mãi & Báo cáo](#nhóm-5---khuyến-mãi--báo-cáo)
8. [NHÓM 6 - Ví điện tử TPay](#nhóm-6---ví-điện-tử-tpay)
9. [Ví dụ thực tế: Luồng đặt tour từ A đến Z](#ví-dụ-thực-tế)

---

## 1. TỔNG QUAN HỆ THỐNG

Database `tourify` phục vụ cho một **hệ thống đặt tour du lịch trực tuyến** với 3 vai trò (role) chính:

| Vai trò | Giá trị trong DB | Mô tả |
|---------|------------------|-------|
| **Khách hàng (Customer)** | `user` | Người dùng cuối, tìm kiếm và đặt tour |
| **Công ty Tour (Tour Company)** | `SUB_COMPANY` | Công ty tạo và quản lý các tour du lịch |
| **Quản trị viên (Admin)** | `admin` | Quản lý toàn bộ hệ thống |

### Phân loại 33 bảng theo nhóm chức năng:

```mermaid
mindmap
  root["Database Tourify (33 bảng)"]
    Người dùng & Phân quyền
      users
      subcompany_details
      permissions
      user_permissions
      token_authentication
      credit_card
    Tour & Thông tin
      tours
      categories
      place
      activity
      services
      image
      tours_image
      tour_activities
      tour_service
      tours_start
      tours_start_mapping
      tour_favorites
      tour_waitlist
    Đặt tour & Thanh toán
      bookings_tour
      payments
      payment_method
      payment_order_refs
    Tương tác & Giao tiếp
      messages
      feedbacks
      notifications
      user_notifications
      follow_subcompanies
    Khuyến mãi & Báo cáo
      promotions
      tour_promotions
      report_tour
    Ví điện tử TPay
      t_pay
      t_pay_transaction
```

---

## 2. SƠ ĐỒ QUAN HỆ GIỮA CÁC BẢNG

```mermaid
erDiagram
    users ||--o| subcompany_details : "1-1 (nếu là công ty)"
    users ||--o{ credit_card : "1 user có nhiều thẻ"
    users ||--o{ token_authentication : "1 user có nhiều token"
    users ||--o{ bookings_tour : "1 user đặt nhiều tour"
    users ||--o{ feedbacks : "1 user viết nhiều feedback"
    users ||--o{ messages : "1 user gửi nhiều tin nhắn"
    users ||--o{ t_pay : "1 user có 1 ví TPay"
    users }o--o{ permissions : "Nhiều-nhiều qua user_permissions"
    users }o--o{ tours : "Yêu thích qua tour_favorites"
    users }o--o{ notifications : "Nhận qua user_notifications"

    tours ||--o{ bookings_tour : "1 tour có nhiều booking"
    tours ||--o{ feedbacks : "1 tour có nhiều feedback"
    tours }o--|| place : "thuộc 1 địa điểm"
    tours }o--|| categories : "thuộc 1 danh mục"
    tours }o--o{ services : "có nhiều dịch vụ qua tour_service"
    tours }o--o{ activity : "có nhiều hoạt động qua tour_activities"
    tours }o--o{ image : "có nhiều ảnh qua tours_image"
    tours }o--o{ tours_start : "có nhiều ngày khởi hành qua tours_start_mapping"
    tours }o--o{ promotions : "áp dụng KM qua tour_promotions"

    bookings_tour ||--o{ payments : "1 booking có 1 payment"
    payments }o--|| payment_method : "dùng 1 phương thức"
    bookings_tour ||--o| payment_order_refs : "liên kết mã đơn"

    t_pay ||--o{ t_pay_transaction : "1 ví có nhiều giao dịch"
```

---

## NHÓM 1 - QUẢN LÝ NGƯỜI DÙNG & PHÂN QUYỀN

### 📌 Bảng `users` — Bảng người dùng (Bảng TRUNG TÂM)

> **Công dụng:** Lưu trữ thông tin tất cả người dùng trong hệ thống, bao gồm khách hàng, công ty tour, và admin. Đây là bảng quan trọng nhất, hầu hết các bảng khác đều liên kết về đây.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `user_id` | varchar (PK) | Mã định danh duy nhất (UUID) | `"a5d2e692-a004-..."` |
| `role` | varchar | Vai trò: `user`, `admin`, `SUB_COMPANY` | `"user"` |
| `user_name` | varchar | Tên đăng nhập (dùng để login) | `"hongphong"` |
| `first_name` | varchar | Tên | `"TranHong"` |
| `last_name` | varchar | Họ | `"Phong"` |
| `email` | varchar | Email đăng nhập | `"abc@gmail.com"` |
| `password` | varchar | Mật khẩu đã mã hoá BCrypt | `"$2a$10$kZx..."` |
| `phone_number` | varchar(20) | Số điện thoại | `"0787649263"` |
| `gender` | bit | Giới tính: 0 = Nữ, 1 = Nam | `0` |
| `address` | varchar | Địa chỉ | `"Đà Nẵng"` |
| `created_at` | datetime | Thời điểm tạo tài khoản | `"2026-03-20"` |
| `updated_at` | datetime | Thời điểm cập nhật gần nhất | `"2026-03-20"` |
| `dob` | datetime | Ngày sinh | `"2004-05-05"` |
| `status` | varchar | Trạng thái: `active` / `locked` | `"active"` |
| `social_link` | varchar | Link mạng xã hội | `null` |
| `avatar` | varchar | URL ảnh đại diện (Cloudinary) | `"https://res.cloudinary..."` |
| `background` | varchar | URL ảnh bìa (Cloudinary) | `null` |

**💡 Ví dụ thực tế:**
> Khi bạn đăng ký tài khoản trên Tourify với email `nguyen@gmail.com` và mật khẩu `123456`, hệ thống sẽ:
> 1. Mã hoá mật khẩu thành chuỗi BCrypt: `$2a$10$kZxguiFDgs...`
> 2. Tạo UUID ngẫu nhiên làm `user_id`: `"a5d2e692-a004-4c04-..."`
> 3. Gán role mặc định là `"user"` (khách hàng)
> 4. Gán status mặc định là `"active"` (hoạt động)
> 5. Lưu toàn bộ thông tin vào bảng `users`

**Dữ liệu mẫu hiện có trong DB:**

| user_name | role | email | status |
|-----------|------|-------|--------|
| `ijones` | user | isla@example.com | active |
| `tranhongphong` | admin | phongtranhong102@gmail.com | active |
| `haiquang_admin` | admin | haiquang_admin@example.com | active |
| `congtytour` | SUB_COMPANY | congty@gmail.com | active |

---

### 📌 Bảng `subcompany_details` — Chi tiết Công ty Tour

> **Công dụng:** Lưu thông tin bổ sung dành riêng cho tài khoản có role `SUB_COMPANY`. Quan hệ 1-1 với bảng `users` (mỗi công ty tour là 1 user có thêm thông tin riêng).

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `user_id` | varchar (PK, FK) | Trỏ đến `users.user_id` | `"fdccd87a-744f-..."` |
| `website` | varchar | Website của công ty | `"https://example.com"` |
| `description` | text | Mô tả về công ty | `"Công ty du lịch ABC..."` |

**💡 Tại sao cần bảng này?**
> Vì không phải user nào cũng là công ty tour. Thay vì thêm các cột `website`, `description` vào bảng `users` (gây lãng phí cho hàng triệu khách hàng không cần), ta tách riêng thành bảng `subcompany_details`. Chỉ có user nào có role = `SUB_COMPANY` mới có dòng dữ liệu tương ứng ở đây.

**💡 Ví dụ thực tế:**
> Khi "Công ty Du lịch Sài Gòn" đăng ký, hệ thống tạo:
> - 1 dòng trong `users`: user_id = "abc123", role = "SUB_COMPANY"
> - 1 dòng trong `subcompany_details`: user_id = "abc123", website = "https://saigontour.vn", description = "Chuyên tour miền Tây"

---

### 📌 Bảng `permissions` — Danh sách Quyền hạn

> **Công dụng:** Định nghĩa các loại quyền mà hệ thống hỗ trợ. Mỗi quyền có tên gọi, mô tả, và mức độ (level).

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `permission_id` | varchar (PK) | Mã quyền (UUID) | `"baf47cd1-..."` |
| `permission_name` | varchar | Tên quyền | `"read"` |
| `description` | varchar | Mô tả quyền | `"Read permission"` |
| `level` | int | Mức độ (1 thấp nhất → 6 cao nhất) | `1` |
| `create_at` | datetime | Thời điểm tạo | |
| `update_at` | datetime | Thời điểm cập nhật | |

**Dữ liệu hiện có (10 quyền):**

| Tên quyền | Mô tả | Level |
|-----------|-------|-------|
| `read` | Quyền xem | 1 |
| `write` | Quyền ghi/tạo mới | 2 |
| `update` | Quyền chỉnh sửa | 2 |
| `view_logs` | Quyền xem nhật ký | 2 |
| `delete` | Quyền xoá | 3 |
| `execute` | Quyền thực thi script | 3 |
| `manage_roles` | Quản lý vai trò & quyền | 4 |
| `manage_users` | Quản lý người dùng | 4 |
| `admin` | Quyền quản trị viên | 5 |
| `super_admin` | Quyền toàn quyền hệ thống | 6 |

**💡 Ví dụ thực tế:**
> Một nhân viên bình thường chỉ được cấp quyền `read` (level 1) và `write` (level 2). Admin được cấp quyền `admin` (level 5). Super Admin có toàn quyền `super_admin` (level 6).

---

### 📌 Bảng `user_permissions` — Gán Quyền cho Người dùng (bảng trung gian)

> **Công dụng:** Liên kết N-N (nhiều-nhiều) giữa `users` và `permissions`. Cho phép 1 user có nhiều quyền và 1 quyền được gán cho nhiều user.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `user_id` | varchar (PK, FK) | Trỏ đến `users.user_id` | `"29795ebe-..."` |
| `permission_id` | varchar (PK, FK) | Trỏ đến `permissions.permission_id` | `"92891f45-..."` |
| `granted_at` | datetime | Thời điểm được cấp quyền | `"2026-06-18"` |
| `granted_by` | varchar | User nào đã cấp quyền | `"admin_abc"` |

**💡 Ví dụ thực tế:**
> Admin "tranhongphong" được cấp 3 quyền: `read`, `write`, `admin`. Thì bảng này sẽ có 3 dòng dữ liệu:
> | user_id (tranhongphong) | permission_id (read) |
> | user_id (tranhongphong) | permission_id (write) |
> | user_id (tranhongphong) | permission_id (admin) |

---

### 📌 Bảng `token_authentication` — Token Xác thực (JWT)

> **Công dụng:** Lưu trữ các JWT token khi người dùng đăng nhập, reset mật khẩu, hoặc xác thực email. Giúp hệ thống kiểm tra xem token có hợp lệ hay hết hạn chưa.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `token_id` | varchar (PK) | Mã token (UUID) | `"abc123-..."` |
| `token_value` | varchar | Chuỗi JWT hoặc UUID token | `"eyJhbGci..."` |
| `create_at` | datetime | Thời điểm tạo token | `"2026-07-02 10:00:00"` |
| `expires_at` | datetime | Thời điểm hết hạn | `"2026-07-03 10:00:00"` |
| `is_used` | bit | Đã sử dụng chưa (0=chưa, 1=rồi) | `1` |
| `user_id` | varchar (FK) | Trỏ đến `users.user_id` | `"a5d2e692-..."` |

**💡 Ví dụ thực tế:**
> Khi bạn đăng nhập thành công, hệ thống tạo 1 JWT token (ví dụ: `eyJhbGci...`), lưu vào bảng này với `is_used = 1` và `expires_at` = thời điểm hiện tại + 1 ngày. Khi bạn logout, hệ thống đặt `is_used = 0`, token bị vô hiệu hoá.

---

### 📌 Bảng `credit_card` — Thẻ tín dụng

> **Công dụng:** Lưu thông tin thẻ tín dụng/thẻ ngân hàng mà người dùng đã liên kết với tài khoản Tourify.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `cardID` | varchar (PK) | Mã thẻ (UUID) | `"card-001-..."` |
| `card_number` | varchar | Số thẻ | `"4111 1111 1111 1111"` |
| `card_holder_name` | varchar | Tên chủ thẻ | `"NGUYEN VAN A"` |
| `expiry_time` | datetime | Ngày hết hạn thẻ | `"2028-12-31"` |
| `card_type` | varchar | Loại thẻ: Visa, Mastercard... | `"Visa"` |
| `user_id` | varchar (FK) | Trỏ đến `users.user_id` | `"a5d2e692-..."` |
| `created_at` | datetime | Thời điểm thêm thẻ | |
| `updated_at` | datetime | Thời điểm cập nhật | |

**💡 Ví dụ thực tế:**
> User "hongphong" thêm 2 thẻ ngân hàng vào tài khoản: 1 thẻ Visa và 1 thẻ Mastercard. Khi đặt tour, anh ấy có thể chọn thanh toán bằng thẻ nào.

---

## NHÓM 2 - QUẢN LÝ TOUR & THÔNG TIN TOUR

### 📌 Bảng `tours` — Danh sách Tour (Bảng CHÍNH)

> **Công dụng:** Lưu thông tin của tất cả các tour du lịch trong hệ thống. Đây là bảng trung tâm thứ 2 sau `users`.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `tour_id` | varchar (PK) | Mã tour (UUID) | `"0cb97470-..."` |
| `manage_by` | varchar (FK) | User quản lý tour (công ty tour) | `"1b529d74-..."` |
| `tour_name` | varchar | Tên tour | `"Tour Hạ Long 2 ngày"` |
| `description` | varchar | Mô tả chi tiết tour | `"Khám phá vịnh Hạ Long..."` |
| `price` | decimal | Giá cơ bản (VNĐ) | `1500000.00` |
| `duration` | int | Thời gian tour (ngày) | `2` |
| `min_people` | int | Số người tối thiểu | `5` |
| `max_people` | int | Số người tối đa | `25` |
| `tourist_number_assigned` | int | Số khách đã đăng ký | `10` |
| `thumbnail` | varchar | URL ảnh đại diện tour | `"https://res.cloudinary..."` |
| `status` | varchar | Trạng thái: `active` / `inactive` | `"active"` |
| `place_id` | varchar (FK) | Trỏ đến `place.place_id` | `"5c51408c-..."` |
| `category_id` | varchar (FK) | Trỏ đến `categories.category_id` | `"74d0f7c6-..."` |
| `created_at` | datetime | Thời điểm tạo tour | |
| `updated_at` | datetime | Thời điểm cập nhật | |

**Dữ liệu mẫu:**

| Tên tour | Giá (VNĐ) | Thời gian | Min/Max người | Trạng thái |
|----------|-----------|-----------|---------------|------------|
| Tour Hạ Long 2 ngày | 1,500,000 | 2 ngày | 5 / 25 | active |
| Tour Mũi Né 2 ngày | 1,000,000 | 2 ngày | 3 / 20 | active |
| Tour Côn Đảo 3 ngày | 2,500,000 | 3 ngày | 2 / 10 | active |

**💡 Ví dụ thực tế:**
> Công ty tour "Sài Gòn Travel" (user_id = "1b529d74") tạo một tour mới tên "Tour Hạ Long 2 ngày", giá 1.5 triệu, tối thiểu 5 người, tối đa 25 người. Tour này thuộc địa điểm "Hạ Long Bay" (place_id) và danh mục "Family" (category_id).

---

### 📌 Bảng `categories` — Danh mục Tour

> **Công dụng:** Phân loại các tour theo thể loại để khách hàng dễ tìm kiếm và lọc.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `category_id` | varchar (PK) | Mã danh mục (UUID) | `"74d0f7c6-..."` |
| `category_name` | varchar | Tên danh mục | `"Family"` |
| `category_description` | varchar | Mô tả | `"Tours suitable for families"` |
| `status` | varchar | Trạng thái | `"active"` |
| `created_at` | datetime | Thời điểm tạo | |
| `updated_at` | datetime | Thời điểm cập nhật | |

**Dữ liệu hiện có (10 danh mục):**

| Tên | Mô tả |
|-----|-------|
| Family | Tour phù hợp cho gia đình |
| Romantic | Tour cho các cặp đôi |
| Luxury | Dịch vụ cao cấp sang trọng |
| Cultural | Tour văn hoá và di sản |
| Relaxation | Spa và nghỉ dưỡng |

**💡 Ví dụ thực tế:**
> Khi khách hàng vào trang web, họ có thể lọc "Chỉ xem tour Family" → Hệ thống query: `SELECT * FROM tours WHERE category_id = (SELECT category_id FROM categories WHERE category_name = 'Family')`

---

### 📌 Bảng `place` — Địa điểm du lịch

> **Công dụng:** Lưu danh sách các địa điểm du lịch mà tour có thể đi đến.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `place_id` | varchar (PK) | Mã địa điểm (UUID) | `"5c51408c-..."` |
| `place_name` | varchar | Tên địa điểm | `"Hạ Long Bay"` |
| `place_description` | varchar | Mô tả | `"Di sản thiên nhiên thế giới"` |
| `image` | varchar | URL ảnh đại diện | `"https://..."` |
| `gps_coordinates` | varchar | Toạ độ GPS | `"20.9101, 107.1839"` |
| `rating` | decimal | Điểm đánh giá (1-5) | `4.8` |

**Dữ liệu hiện có:**

| Địa điểm | Mô tả | Rating |
|-----------|-------|--------|
| Hội An | Phố cổ Hội An | 4.9 ⭐ |
| Hạ Long Bay | Di sản thiên nhiên thế giới | 4.8 ⭐ |
| Đà Lạt | Thành phố sương mù | 4.7 ⭐ |
| Ninh Bình | Trang An và Tam Cốc | 4.6 ⭐ |
| Phú Quốc | Đảo ngọc của Việt Nam | 4.5 ⭐ |

---

### 📌 Bảng `activity` — Hoạt động trong tour

> **Công dụng:** Lưu danh sách các hoạt động (activities) mà tour có thể bao gồm.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `activity_id` | varchar (PK) | Mã hoạt động (UUID) | `"bb012efd-..."` |
| `activity_name` | varchar | Tên hoạt động | `"Snorkeling"` |
| `description` | varchar | Mô tả | `"Lặn biển với ống thở"` |

**Dữ liệu mẫu:** Cultural Tour, City Tour, Wildlife Safari, Bird Watching, Snorkeling...

---

### 📌 Bảng `tour_activities` — Liên kết Tour ↔ Hoạt động (bảng trung gian)

> **Công dụng:** Xác định tour nào có những hoạt động nào, vào ngày thứ mấy trong lịch trình.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `tour_id` | varchar (PK, FK) | Trỏ đến `tours.tour_id` | `"0cb97470-..."` |
| `activity_id` | varchar (PK, FK) | Trỏ đến `activity.activity_id` | `"bb012efd-..."` |
| `date_no` | int | Ngày thứ mấy trong tour | `1` (ngày đầu tiên) |
| `note` | varchar | Ghi chú thêm | `"Mang theo áo phao"` |

**💡 Ví dụ thực tế:**
> "Tour Hạ Long 2 ngày" có lịch trình:
> - Ngày 1 (`date_no = 1`): City Tour + Snorkeling
> - Ngày 2 (`date_no = 2`): Bird Watching
>
> Thì bảng `tour_activities` có 3 dòng:
> | tour_id (Hạ Long) | activity_id (City Tour) | date_no = 1 |
> | tour_id (Hạ Long) | activity_id (Snorkeling) | date_no = 1 |
> | tour_id (Hạ Long) | activity_id (Bird Watching) | date_no = 2 |

---

### 📌 Bảng `services` — Dịch vụ đi kèm

> **Công dụng:** Danh sách các dịch vụ bổ sung có thể đi kèm tour.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `service_id` | varchar (PK) | Mã dịch vụ (UUID) | `"1fa2566d-..."` |
| `service_name` | varchar | Tên dịch vụ | `"Insurance"` |
| `description` | varchar | Mô tả | `"Bảo hiểm du lịch"` |
| `created_at` | datetime | Thời điểm tạo | |
| `updated_at` | datetime | Thời điểm cập nhật | |

**Dữ liệu mẫu:** Insurance, Equipment Rental, Event Planning, Guided Tours, Accommodation Booking...

---

### 📌 Bảng `tour_service` — Liên kết Tour ↔ Dịch vụ (bảng trung gian)

> **Công dụng:** Xác định tour nào bao gồm dịch vụ nào.

| Cột | Kiểu dữ liệu | Mô tả |
|-----|--------------|-------|
| `tour_id` | varchar (PK, FK) | Trỏ đến `tours.tour_id` |
| `service_id` | varchar (PK, FK) | Trỏ đến `services.service_id` |

**💡 Ví dụ:** "Tour Hạ Long" bao gồm dịch vụ: Insurance + Guided Tours + Accommodation Booking → 3 dòng.

---

### 📌 Bảng `image` — Kho ảnh

> **Công dụng:** Lưu trữ tất cả hình ảnh được upload lên hệ thống (qua Cloudinary).

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `image_id` | varchar (PK) | Mã ảnh (UUID) | `"img-001-..."` |
| `image_link` | varchar | URL ảnh trên Cloudinary | `"https://res.cloudinary.com/..."` |
| `description` | varchar | Mô tả ảnh | `"Hoàng hôn trên vịnh Hạ Long"` |
| `image_order` | int | Thứ tự hiển thị | `1` |
| `create_at` | datetime | Thời điểm upload | |

---

### 📌 Bảng `tours_image` — Liên kết Tour ↔ Ảnh (bảng trung gian)

> **Công dụng:** Xác định tour nào có những ảnh nào. Một tour có thể có nhiều ảnh, một ảnh có thể dùng cho nhiều tour.

| Cột | Kiểu dữ liệu | Mô tả |
|-----|--------------|-------|
| `image_id` | varchar (PK, FK) | Trỏ đến `image.image_id` |
| `tour_id` | varchar (PK, FK) | Trỏ đến `tours.tour_id` |

---

### 📌 Bảng `tours_start` — Ngày khởi hành

> **Công dụng:** Lưu các ngày khởi hành mà tour có thể bắt đầu.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `start_id` | varchar (PK) | Mã ngày khởi hành | `"start-001-..."` |
| `start_date` | datetime | Ngày giờ khởi hành | `"2026-08-15 07:00:00"` |
| `is_active` | bit | Còn hoạt động không (1=có) | `1` |

---

### 📌 Bảng `tours_start_mapping` — Liên kết Tour ↔ Ngày khởi hành (bảng trung gian)

> **Công dụng:** Xác định tour nào khởi hành vào những ngày nào.

| Cột | Kiểu dữ liệu | Mô tả |
|-----|--------------|-------|
| `tour_id` | varchar (PK, FK) | Trỏ đến `tours.tour_id` |
| `start_id` | varchar (PK, FK) | Trỏ đến `tours_start.start_id` |

**💡 Ví dụ thực tế:**
> "Tour Hạ Long 2 ngày" có 3 đợt khởi hành: 15/8, 22/8, 29/8.
> → Bảng `tours_start` có 3 dòng (3 ngày)
> → Bảng `tours_start_mapping` có 3 dòng liên kết tour Hạ Long với 3 ngày đó.

---

### 📌 Bảng `tour_favorites` — Tour yêu thích (bảng trung gian)

> **Công dụng:** Lưu danh sách tour mà khách hàng đã "thả tim" (thêm vào danh sách yêu thích).

| Cột | Kiểu dữ liệu | Mô tả |
|-----|--------------|-------|
| `tour_id` | varchar (PK, FK) | Trỏ đến `tours.tour_id` |
| `user_id` | varchar (PK, FK) | Trỏ đến `users.user_id` |

**💡 Ví dụ:** User "hongphong" yêu thích "Tour Hạ Long" và "Tour Đà Lạt" → 2 dòng trong bảng này.

---

### 📌 Bảng `tour_waitlist` — Danh sách chờ

> **Công dụng:** Khi một tour đã đầy chỗ (số khách = max_people), khách hàng có thể đăng ký vào danh sách chờ. Khi có chỗ trống, hệ thống sẽ thông báo.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `waitlist_id` | varchar (PK) | Mã đăng ký chờ | `"wait-001-..."` |
| `tour_id` | varchar (FK) | Tour muốn tham gia | |
| `user_id` | varchar (FK) | Khách đăng ký chờ | |
| `register_date` | datetime | Ngày đăng ký chờ | |
| `status` | varchar | Trạng thái: waiting/confirmed | `"waiting"` |
| `expiration_date` | datetime | Hạn chót xác nhận | |
| `adult_number` | int | Số người lớn | `2` |
| `child_number` | int | Số trẻ em | `1` |

---

## NHÓM 3 - ĐẶT TOUR & THANH TOÁN

### 📌 Bảng `bookings_tour` — Đơn đặt tour

> **Công dụng:** Lưu thông tin mỗi lần khách hàng đặt tour. Đây là bảng nghiệp vụ cốt lõi kết nối khách hàng với tour.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `booking_id` | varchar (PK) | Mã đơn đặt (UUID) | `"10567cc7-..."` |
| `user_id` | varchar (FK) | Khách hàng đặt tour | `"a5d2e692-..."` |
| `tour_id` | varchar (FK) | Tour được đặt | `"662da45f-..."` |
| `adult_number` | int | Số người lớn | `3` |
| `child_number` | int | Số trẻ em | `1` |
| `day_start` | datetime | Ngày bắt đầu tour | `"2026-08-15"` |
| `day_end` | datetime | Ngày kết thúc tour | `"2026-08-17"` |
| `total_price` | int | Tổng tiền phải trả | `4375` |
| `status` | varchar | Trạng thái đơn | `"Pending"` / `"PAID"` |
| `created_at` | datetime | Thời điểm đặt | |

**Dữ liệu mẫu:**

| Booking ID (rút gọn) | Số NL/TE | Tổng tiền | Trạng thái |
|-----------------------|----------|-----------|------------|
| 10567cc7... | 3 NL + 1 TE | 4,375 | Pending |
| 14afc54f... | 4 NL + 0 TE | 4,500 | PAID ✅ |
| 4dfef3f4... | 4 NL + 0 TE | 4,500 | Pending |

**💡 Ví dụ thực tế:**
> User "hongphong" đặt "Tour Hạ Long 2 ngày" cho 3 người lớn + 1 trẻ em, khởi hành ngày 15/8.
> - `adult_number` = 3, `child_number` = 1
> - `total_price` = 3 × 1,500,000 + 1 × 875,000 = 5,375,000
> - `status` = "Pending" (chờ thanh toán)
> - Sau khi thanh toán thành công → `status` chuyển thành "PAID"

---

### 📌 Bảng `payments` — Giao dịch Thanh toán

> **Công dụng:** Lưu chi tiết thanh toán cho từng đơn đặt tour.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `payment_id` | varchar (PK) | Mã thanh toán | `"pay-001-..."` |
| `booking_id` | varchar (FK) | Trỏ đến đơn đặt tour | `"10567cc7-..."` |
| `payment_method_id` | varchar (FK) | Phương thức thanh toán | |
| `status` | varchar | Trạng thái: pending/success/failed | `"success"` |
| `amount` | decimal | Số tiền thanh toán | `4500000.00` |
| `pay_at` | datetime | Thời điểm thanh toán | |
| `payment_reference` | varchar | Mã tham chiếu giao dịch | `"VNP-ABC123"` |
| `currency` | varchar | Loại tiền tệ | `"VND"` |
| `order_code` | bigint | Mã đơn hàng (PayOS) | `123456789` |
| `payer_account_number` | varchar | Số tài khoản người trả | `"0123456789"` |
| `payer_name` | varchar | Tên người trả | `"NGUYEN VAN A"` |

---

### 📌 Bảng `payment_method` — Phương thức Thanh toán

> **Công dụng:** Danh sách các phương thức thanh toán hệ thống hỗ trợ (PayOS, thẻ tín dụng, ví điện tử...).

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `method_id` | varchar (PK) | Mã phương thức | `"pm-001"` |
| `method_name` | varchar | Tên phương thức | `"PayOS"` |
| `description` | varchar | Mô tả | `"Thanh toán qua QR code"` |
| `is_active` | bit | Đang hoạt động không | `1` |
| `created_at` | datetime | Thời điểm tạo | |
| `updated_at` | datetime | Thời điểm cập nhật | |

---

### 📌 Bảng `payment_order_refs` — Liên kết Mã đơn hàng PayOS

> **Công dụng:** Ánh xạ giữa mã đơn hàng do PayOS sinh ra (`order_code`) với đơn đặt tour (`booking_id`) và người dùng (`user_id`). Dùng để khi PayOS callback (thông báo thanh toán thành công), hệ thống biết đơn nào đã được trả.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `order_code` | bigint (PK) | Mã đơn hàng PayOS | `1234567890` |
| `booking_id` | varchar (FK) | Trỏ đến đơn đặt tour | `"10567cc7-..."` |
| `user_id` | varchar (FK) | Trỏ đến người dùng | `"a5d2e692-..."` |

**💡 Ví dụ thực tế:**
> Khi user ấn "Thanh toán", backend tạo request đến PayOS với mã đơn `order_code = 1234567890`, đồng thời lưu 1 dòng vào bảng này để "nhớ" rằng mã 1234567890 tương ứng với booking nào. Khi PayOS gọi webhook báo "đã thanh toán thành công", backend tra bảng này để cập nhật trạng thái booking.

---

## NHÓM 4 - TƯƠNG TÁC & GIAO TIẾP

### 📌 Bảng `messages` — Tin nhắn (Chat)

> **Công dụng:** Lưu trữ tin nhắn chat realtime giữa khách hàng và công ty tour.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `message_id` | varchar (PK) | Mã tin nhắn (UUID) | `"msg-001-..."` |
| `sender_id` | varchar (FK) | Người gửi (user_id) | `"a5d2e692-..."` |
| `receiver_id` | varchar (FK) | Người nhận (user_id) | `"1b529d74-..."` |
| `content` | text | Nội dung tin nhắn | `"Cho mình hỏi tour này..."` |
| `sent_at` | datetime | Thời điểm gửi | `"2026-07-02 14:30:00"` |
| `is_read` | tinyint | Đã đọc chưa (0=chưa, 1=rồi) | `0` |

---

### 📌 Bảng `feedbacks` — Đánh giá & Nhận xét

> **Công dụng:** Lưu đánh giá (review) của khách hàng sau khi tham gia tour.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `feedback_id` | varchar (PK) | Mã đánh giá (UUID) | `"fb-001-..."` |
| `user_id` | varchar (FK) | Người đánh giá | |
| `tour_id` | varchar (FK) | Tour được đánh giá | |
| `title` | varchar | Tiêu đề đánh giá | `"Tour rất tuyệt!"` |
| `content` | varchar | Nội dung chi tiết | `"Hướng dẫn viên rất nhiệt tình..."` |
| `rating` | decimal | Số sao (1.0 - 5.0) | `4.5` |
| `status` | varchar | Trạng thái: pending/approved | `"pending"` |
| `create_at` | datetime | Thời điểm viết | |
| `updated_at` | datetime | Thời điểm cập nhật | |

**💡 Ví dụ thực tế:**
> Sau khi đi "Tour Hạ Long", user "hongphong" viết review:
> - title: "Tour rất tuyệt!"
> - content: "Hướng dẫn viên nhiệt tình, cảnh đẹp"
> - rating: 4.5 sao
> - status: "pending" (chờ admin duyệt trước khi hiện lên cho người khác xem)

---

### 📌 Bảng `notifications` — Thông báo hệ thống

> **Công dụng:** Lưu nội dung các thông báo do hệ thống tạo ra (đặt tour thành công, có khuyến mãi mới, v.v.)

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `id` | varchar (PK) | Mã thông báo | `"notif-001-..."` |
| `title` | varchar | Tiêu đề | `"Đặt tour thành công!"` |
| `message` | tinytext | Nội dung | `"Bạn đã đặt Tour Hạ Long..."` |
| `type` | varchar | Loại: booking/promotion/system | `"booking"` |
| `link` | varchar | Link liên kết | `"/tourify/booking?id=..."` |
| `image_url` | varchar | Ảnh minh hoạ | `"https://..."` |
| `created_at` | datetime | Thời điểm tạo | |
| `created_by` | varchar | Người tạo (system/admin) | `"system"` |
| `is_deleted` | tinyint | Đã xoá chưa (soft delete) | `0` |

---

### 📌 Bảng `user_notifications` — Gửi thông báo đến User (bảng trung gian)

> **Công dụng:** Liên kết 1 thông báo với nhiều user nhận. Theo dõi ai đã đọc và ai chưa đọc.

| Cột | Kiểu dữ liệu | Mô tả |
|-----|--------------|-------|
| `user_id` | varchar (PK, FK) | User nhận thông báo |
| `notification_id` | varchar (PK, FK) | Thông báo được nhận |
| `is_read` | tinyint | Đã đọc chưa (0=chưa, 1=rồi) |

**💡 Ví dụ:** Admin tạo 1 thông báo "Khuyến mãi 50% tất cả tour" → Gửi cho 1000 user → 1000 dòng trong `user_notifications`, mỗi dòng `is_read = 0`.

---

### 📌 Bảng `follow_subcompanies` — Theo dõi Công ty Tour

> **Công dụng:** Cho phép khách hàng "Follow" (theo dõi) một công ty tour để nhận thông báo khi công ty đó đăng tour mới.

| Cột | Kiểu dữ liệu | Mô tả |
|-----|--------------|-------|
| `follow_id` | varchar (PK) | Mã theo dõi (UUID) |
| `customer_id` | varchar (FK) | Khách hàng theo dõi |
| `sub_company_id` | varchar (FK) | Công ty tour được theo dõi |
| `created_at` | datetime | Thời điểm bắt đầu theo dõi |

**💡 Ví dụ:** User "hongphong" follow "Sài Gòn Travel" → Khi "Sài Gòn Travel" đăng tour mới, "hongphong" sẽ nhận thông báo.

---

## NHÓM 5 - KHUYẾN MÃI & BÁO CÁO

### 📌 Bảng `promotions` — Chương trình Khuyến mãi

> **Công dụng:** Lưu thông tin các chương trình khuyến mãi (mã giảm giá) do công ty tour tạo ra.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `promotion_id` | varchar (PK) | Mã KM (UUID) | `"promo-001-..."` |
| `create_by` | varchar (FK) | Công ty tạo KM | `"1b529d74-..."` |
| `code` | varchar | Mã voucher | `"SUMMER50"` |
| `quantity` | int | Số lượng voucher | `100` |
| `conditions` | varchar | Điều kiện áp dụng | `"Đặt từ 2 người trở lên"` |
| `discount_percent` | int | Phần trăm giảm giá | `50` |
| `min_purchase` | int | Giá trị đơn tối thiểu | `1000000` |
| `start_time` | datetime | Thời gian bắt đầu KM | `"2026-07-01"` |
| `end_time` | datetime | Thời gian kết thúc KM | `"2026-07-31"` |
| `status` | varchar | Trạng thái: active/expired | `"active"` |
| `description` | varchar | Mô tả KM | `"Giảm 50% mùa hè"` |

**💡 Ví dụ thực tế:**
> Công ty "Sài Gòn Travel" tạo khuyến mãi:
> - code: `"SUMMER50"` → Khách nhập mã này khi đặt tour
> - discount_percent: `50` → Giảm 50%
> - min_purchase: `1000000` → Chỉ áp dụng cho đơn từ 1 triệu trở lên
> - quantity: `100` → Chỉ có 100 mã
> - Thời gian: 01/07 → 31/07/2026

---

### 📌 Bảng `tour_promotions` — Liên kết Tour ↔ Khuyến mãi (bảng trung gian)

> **Công dụng:** Xác định khuyến mãi nào áp dụng cho tour nào. Một KM có thể áp dụng cho nhiều tour và ngược lại.

| Cột | Kiểu dữ liệu | Mô tả |
|-----|--------------|-------|
| `tour_id` | varchar (PK, FK) | Tour được áp dụng KM |
| `promotion_id` | varchar (PK, FK) | Khuyến mãi áp dụng |

---

### 📌 Bảng `report_tour` — Báo cáo Tour vi phạm

> **Công dụng:** Cho phép khách hàng báo cáo (report) tour có vấn đề (lừa đảo, thông tin sai, v.v.) để admin xem xét.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `report_id` | bigint (PK, AI) | Mã báo cáo (tự tăng) | `1` |
| `tour_id` | varchar (FK) | Tour bị báo cáo | |
| `user_id` | varchar (FK) | Người báo cáo | |
| `reason_code` | varchar | Mã lý do | `"FRAUD"` / `"MISLEADING"` |
| `description` | varchar | Mô tả chi tiết | `"Tour ghi giá 500k nhưng thu 2 triệu"` |
| `status` | varchar | Trạng thái: PENDING/RESOLVED | `"PENDING"` |
| `created_at` | datetime | Thời điểm báo cáo | |
| `updated_at` | datetime | Thời điểm xử lý | |

---

## NHÓM 6 - VÍ ĐIỆN TỬ TPAY

### 📌 Bảng `t_pay` — Ví điện tử TPay

> **Công dụng:** Mỗi user có thể sở hữu một ví điện tử nội bộ (TPay) trong hệ thống Tourify. Ví này giúp user nạp tiền trước và thanh toán nhanh mà không cần qua cổng thanh toán mỗi lần.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `tpay_id` | varchar (PK) | Mã ví (UUID) | `"tpay-001-..."` |
| `user_id` | varchar (FK) | Chủ ví | `"a5d2e692-..."` |
| `balance` | decimal | Số dư hiện tại (VNĐ) | `5000000.00` |
| `currency` | varchar | Loại tiền tệ | `"VND"` |
| `status` | varchar | Trạng thái ví: active/frozen | `"active"` |
| `created_at` | datetime | Thời điểm tạo ví | |
| `updated_at` | datetime | Thời điểm cập nhật | |

---

### 📌 Bảng `t_pay_transaction` — Lịch sử giao dịch TPay

> **Công dụng:** Ghi lại mọi giao dịch nạp/rút/thanh toán qua ví TPay.

| Cột | Kiểu dữ liệu | Mô tả | Ví dụ |
|-----|--------------|-------|-------|
| `transaction_id` | varchar (PK) | Mã giao dịch (UUID) | `"txn-001-..."` |
| `tpay_id` | varchar (FK) | Ví thực hiện giao dịch | `"tpay-001-..."` |
| `amount` | decimal | Số tiền giao dịch | `1500000.00` |
| `type` | varchar | Loại: DEPOSIT/WITHDRAW/PAYMENT | `"PAYMENT"` |
| `status` | varchar | Trạng thái: pending/success/failed | `"success"` |
| `description` | varchar | Mô tả giao dịch | `"Thanh toán Tour Hạ Long"` |
| `created_at` | datetime | Thời điểm giao dịch | |

**💡 Ví dụ thực tế:**
> User "hongphong" nạp 5 triệu vào ví TPay:
> 1. Bảng `t_pay`: balance cập nhật từ 0 → 5,000,000
> 2. Bảng `t_pay_transaction`: tạo 1 dòng với type = "DEPOSIT", amount = 5,000,000
>
> Sau đó, anh ấy dùng ví TPay thanh toán "Tour Hạ Long" giá 1.5 triệu:
> 1. Bảng `t_pay`: balance cập nhật từ 5,000,000 → 3,500,000
> 2. Bảng `t_pay_transaction`: tạo 1 dòng mới với type = "PAYMENT", amount = 1,500,000

---

## VÍ DỤ THỰC TẾ

### 🎯 Luồng đặt tour hoàn chỉnh từ A đến Z

Giả sử khách hàng **Nguyễn Văn A** muốn đặt **Tour Hạ Long 2 ngày** cho gia đình 3 người lớn + 1 trẻ em:

```mermaid
sequenceDiagram
    participant A as Khách hàng (Nguyễn Văn A)
    participant FE as Frontend (Trình duyệt)
    participant BE as Backend (Spring Boot)
    participant DB as Database (MySQL)
    participant PAY as PayOS

    A->>FE: 1. Đăng nhập (username + password)
    FE->>BE: POST /api/auth/login
    BE->>DB: SELECT FROM users WHERE user_name = ?
    DB-->>BE: Trả về thông tin user
    BE->>DB: INSERT INTO token_authentication (JWT token)
    BE-->>FE: Trả JWT token
    FE-->>A: Hiển thị trang chủ

    A->>FE: 2. Tìm tour "Hạ Long"
    FE->>BE: GET /api/tour?placeName=Hạ Long
    BE->>DB: SELECT FROM tours JOIN place...
    DB-->>BE: Danh sách tour
    BE-->>FE: Trả JSON danh sách
    FE-->>A: Hiển thị danh sách tour

    A->>FE: 3. Xem chi tiết "Tour Hạ Long 2 ngày"
    FE->>BE: GET /api/tour/{tourId}
    BE->>DB: SELECT tours + tour_activities + tour_service + tours_image
    DB-->>BE: Thông tin đầy đủ
    FE-->>A: Hiển thị: lịch trình, dịch vụ, ảnh, giá

    A->>FE: 4. Đặt tour (3NL + 1TE, ngày 15/8)
    FE->>BE: POST /api/booking
    BE->>DB: INSERT INTO bookings_tour (status = "Pending")
    BE->>PAY: Tạo link thanh toán PayOS
    PAY-->>BE: Trả link thanh toán + order_code
    BE->>DB: INSERT INTO payment_order_refs (order_code ↔ booking_id)
    BE-->>FE: Trả link thanh toán
    FE-->>A: Redirect đến trang PayOS

    A->>PAY: 5. Thanh toán qua QR Code
    PAY->>BE: 6. Webhook: "Thanh toán thành công!"
    BE->>DB: SELECT booking_id FROM payment_order_refs WHERE order_code = ?
    BE->>DB: UPDATE bookings_tour SET status = "PAID"
    BE->>DB: INSERT INTO payments (status = "success")
    BE->>DB: INSERT INTO notifications ("Đặt tour thành công!")
    BE->>DB: INSERT INTO user_notifications (user_id, notification_id)
    BE-->>A: 7. Thông báo: "Bạn đã đặt Tour Hạ Long thành công!"
```

### 📊 Các bảng liên quan trong ví dụ trên:

| Bước | Bảng được sử dụng | Thao tác |
|------|-------------------|----------|
| Đăng nhập | `users`, `token_authentication` | SELECT user → INSERT token |
| Tìm tour | `tours`, `place`, `categories` | SELECT + JOIN |
| Xem chi tiết | `tours`, `tour_activities`, `activity`, `tour_service`, `services`, `tours_image`, `image` | SELECT + JOIN |
| Đặt tour | `bookings_tour`, `payment_order_refs` | INSERT |
| Thanh toán | `payments`, `payment_method` | INSERT |
| Thông báo | `notifications`, `user_notifications` | INSERT |

---

## 📝 TỔNG KẾT

### Bảng tổng hợp 33 bảng theo nhóm:

| # | Tên bảng | Nhóm | Số dòng | Công dụng tóm tắt |
|---|---------|------|---------|-------------------|
| 1 | `users` | Người dùng | 14 | Thông tin tất cả người dùng |
| 2 | `subcompany_details` | Người dùng | 1 | Thông tin riêng của công ty tour |
| 3 | `permissions` | Phân quyền | 10 | Danh sách các quyền hạn |
| 4 | `user_permissions` | Phân quyền | 9 | Gán quyền cho user |
| 5 | `token_authentication` | Xác thực | 49 | Lưu JWT token đăng nhập |
| 6 | `credit_card` | Tài chính | 10 | Thẻ tín dụng của user |
| 7 | `tours` | Tour | 11 | Danh sách tất cả tour |
| 8 | `categories` | Tour | 10 | Phân loại tour |
| 9 | `place` | Tour | 10 | Địa điểm du lịch |
| 10 | `activity` | Tour | 10 | Hoạt động trong tour |
| 11 | `tour_activities` | Tour | 4 | Liên kết Tour ↔ Hoạt động |
| 12 | `services` | Tour | 10 | Dịch vụ đi kèm tour |
| 13 | `tour_service` | Tour | 14 | Liên kết Tour ↔ Dịch vụ |
| 14 | `image` | Tour | 10 | Kho ảnh |
| 15 | `tours_image` | Tour | 0 | Liên kết Tour ↔ Ảnh |
| 16 | `tours_start` | Tour | 11 | Ngày khởi hành |
| 17 | `tours_start_mapping` | Tour | 7 | Liên kết Tour ↔ Ngày khởi hành |
| 18 | `tour_favorites` | Tour | 2 | Tour yêu thích |
| 19 | `tour_waitlist` | Tour | 0 | Danh sách chờ khi tour đầy |
| 20 | `bookings_tour` | Đặt tour | 7 | Đơn đặt tour |
| 21 | `payments` | Thanh toán | 0 | Giao dịch thanh toán |
| 22 | `payment_method` | Thanh toán | 0 | Phương thức thanh toán |
| 23 | `payment_order_refs` | Thanh toán | 8 | Liên kết mã đơn PayOS |
| 24 | `messages` | Giao tiếp | 1 | Tin nhắn chat |
| 25 | `feedbacks` | Giao tiếp | 0 | Đánh giá/review tour |
| 26 | `notifications` | Giao tiếp | 0 | Thông báo hệ thống |
| 27 | `user_notifications` | Giao tiếp | 0 | Gửi thông báo đến user |
| 28 | `follow_subcompanies` | Giao tiếp | 0 | Theo dõi công ty tour |
| 29 | `promotions` | Khuyến mãi | 0 | Chương trình khuyến mãi |
| 30 | `tour_promotions` | Khuyến mãi | 0 | Liên kết Tour ↔ KM |
| 31 | `report_tour` | Báo cáo | 0 | Báo cáo tour vi phạm |
| 32 | `t_pay` | Ví điện tử | 9 | Ví điện tử TPay |
| 33 | `t_pay_transaction` | Ví điện tử | 9 | Lịch sử giao dịch TPay |

---

> **📌 Lưu ý quan trọng:** Các bảng có tên dạng `tour_activities`, `tour_service`, `tours_image`, `tours_start_mapping`, `tour_favorites`, `tour_promotions`, `user_permissions`, `user_notifications` đều là **bảng trung gian (junction/bridge table)**. Chúng không chứa dữ liệu riêng mà chỉ lưu mối quan hệ nhiều-nhiều (N-N) giữa 2 bảng chính.
