# III. Design Specifications

This section provides the UI Design, Database Access, and SQL Commands for the key screens of the Tourify system.

## 1. Account & Authentication

### 1.1 UC-01 Register Account
**a. Register Account Screen**
Allows guests to register a new account using personal information, email, and password. Google OAuth sign-up is also supported.

**UI Design**
[Mockup prototype — to be inserted]

| Field Name | Field Type | Description |
| --- | --- | --- |
| Full Name* | Text Box | Customer's full display name. |
| Email* | Text Box | Must be unique. Used as the login username. |
| Phone Number* | Text Box | Contact phone number. |
| Password* | Password Box | Will be hashed (BCrypt) before storage. |
| Confirm Password* | Password Box | Must match the Password field. |
| Register | Button | Submits the form and sends a verification email. |
| Sign up with Google | Button | Redirects to Google OAuth. Pre-fills name and email from Google profile. |
| Already have an account? | Hyperlink | Navigates to the Login screen. |

**Database Access**
| Table | CRUD | Description |
| --- | --- | --- |
| users | R | Check for duplicate email before allowing registration. |
| users | C | Insert new Customer record. |

**SQL Commands:**
1/ Check for duplicate email
```sql
SELECT user_id FROM users WHERE email = ?
```

2/ Insert new Customer account
```sql
INSERT INTO users (user_id, email, phone_number, password, first_name, last_name, role, status, created_at) 
VALUES (?, ?, ?, ?, ?, ?, 'customer', 'active', NOW())
```

---

### 1.2 UC-02 Login
**a. Login Screen**
Allows users to authenticate using email/password or Google OAuth. Redirects to role-specific dashboard.

**UI Design**
[Mockup prototype — to be inserted]

| Field Name | Field Type | Description |
| --- | --- | --- |
| Email* | Text Box | Registered email address. |
| Password* | Password Box | Account password. |
| Sign In | Button | Validates credentials, generates JWT, redirects to role-based dashboard. |
| Sign in with Google | Button | Redirects to Google OAuth. |
| Forgot Password? | Hyperlink | Opens the password recovery flow. |

**Database Access**
| Table | CRUD | Description |
| --- | --- | --- |
| users | R | Fetch user by email; verify hashed password; read role and status. |

**SQL Commands:**
1/ Authenticate user
```sql
SELECT user_id, first_name, last_name, email, password, role, status 
FROM users 
WHERE email = ? AND status = 'active'
```

---

## 2. Tour Management

### 2.1 UC-17 Create Tour
**a. Create Tour Screen**
Allows Tour-Company to create a new tour, add schedules, assign services and activities, and upload images.

**UI Design**
[Mockup prototype — to be inserted]

| Field Name | Field Type | Description |
| --- | --- | --- |
| Tour Name* | Text Box | Name of the tour. |
| Category* | Dropdown | Select from predefined categories. |
| Place* | Dropdown | Select destination place. |
| Duration* | Integer Input | Total number of days. |
| Base Price* | Decimal Input | Standard price per ticket. |
| Max People* | Integer Input | Maximum capacity per schedule. |
| Description | Text Area | Detailed tour itinerary and description. |
| Images | Image Upload | Upload multiple tour images (JPG/PNG). |
| Save Tour | Button | Saves the tour with 'pending' status for Admin approval. |

**Database Access**
| Table | CRUD | Description |
| --- | --- | --- |
| tours | C | Insert new tour base record. |
| tours_image | C | Link uploaded images to the tour. |
| tours_start | C | Create available start dates. |

**SQL Commands:**
1/ Insert new tour
```sql
INSERT INTO tours (id, name, description, duration, price, max_people, category_id, place_id, subcompany_id, status, created_at) 
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_approval', NOW())
```

---

## 3. Booking Management

### 3.1 UC-27 Booking Tour
**a. Booking Confirmation Screen**
Customer selects a tour schedule, number of people, applies promotions, and creates a booking.

**UI Design**
[Mockup prototype — to be inserted]

| Field Name | Field Type | Description |
| --- | --- | --- |
| Start Date* | Dropdown | Select from available `tours_start` dates. |
| Number of Adults* | Integer Input | Number of adult tickets. |
| Number of Children | Integer Input | Number of child tickets (optional). |
| Promo Code | Text Box + Button | Apply discount code. |
| Total Price | Read-only | Auto-calculated base on tickets and discounts. |
| Confirm Booking | Button | Creates booking and redirects to Payment screen. |

**Database Access**
| Table | CRUD | Description |
| --- | --- | --- |
| tours_start | R | Check availability/capacity for selected date. |
| discount_codes | R | Validate applied promo code. |
| bookings_tour | C | Insert new booking record. |

**SQL Commands:**
1/ Check availability
```sql
SELECT available_seats FROM tours_start WHERE id = ?
```

2/ Insert new booking
```sql
INSERT INTO bookings_tour (id, user_id, tour_id, start_date_id, num_adults, num_children, total_price, status, created_at) 
VALUES (?, ?, ?, ?, ?, ?, ?, 'pending_payment', NOW())
```

---

## 4. Message & Interaction

### 4.1 UC-22 Chat with Chatbot
**a. AI Chatbot Interface**
Customer interacts with an AI-powered chatbot (Gemini) for automated tour recommendations and FAQ.

**UI Design**
[Mockup prototype — to be inserted]

| Field Name | Field Type | Description |
| --- | --- | --- |
| Chat History | Read-only Panel | Displays conversation between user and bot. |
| Message Box | Text Input | User enters their question or criteria. |
| Send | Button | Sends the prompt to the AI service. |

**Database Access**
| Table | CRUD | Description |
| --- | --- | --- |
| tours | R | AI queries tour data based on user constraints (price, location). |

**SQL Commands:**
*(Dynamic queries generated by backend ChatService based on NLP extraction)*
Example:
```sql
SELECT id, name, price FROM tours WHERE place_id = ? AND price <= ? AND status = 'active'
```

---

## 5. Statistics

### 5.1 UC-32 View Revenue Statistics
**a. Revenue Dashboard Screen**
Displays revenue statistics by day, month, and year for Tour-Companies.

**UI Design**
[Mockup prototype — to be inserted]

| Field Name | Field Type | Description |
| --- | --- | --- |
| Date Range | Date Picker | Filter data by custom date range. |
| Total Revenue | Read-only | Sum of successful payments. |
| Total Bookings | Read-only | Count of completed bookings. |
| Revenue Chart | Bar/Line Chart | Visual trend of revenue over time. |

**Database Access**
| Table | CRUD | Description |
| --- | --- | --- |
| payments | R | Aggregate successful payment amounts. |
| bookings_tour | R | Count bookings by status. |

**SQL Commands:**
1/ Aggregate Revenue
```sql
SELECT DATE(created_at) as date, SUM(amount) as total_revenue 
FROM payments 
WHERE subcompany_id = ? AND status = 'successful' AND created_at BETWEEN ? AND ? 
GROUP BY DATE(created_at)
```
