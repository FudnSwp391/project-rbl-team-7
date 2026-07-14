# PayOS local testing

## 1. Chay MySQL va app

```sh
sh scripts/run-local-mysql.sh
```

App chay tai:

```text
http://localhost:8080/tourify
```

## 2. Thay gia tri PayOS

Du an doc cac bien nay tu `config/application-secrets.yml` hoac environment variables:

```sh
export PAYOS_CLIENT_ID="your-client-id"
export PAYOS_API_KEY="your-api-key"
export PAYOS_CHECKSUM_KEY="your-checksum-key"
export RETURN_URL="api/payment-success"
export CANCEL_URL="payment-cancel"
```

Khi test webhook tren PayOS dashboard, webhook URL can tro ve backend public URL:

```text
https://<your-public-domain>/tourify/api/payment/webhook
```

Neu chay local, dung ngrok/cloudflared de expose `localhost:8080`, roi cap nhat `app.backend.url`, `app.backend.basicUrl`, `RETURN_URL`, `CANCEL_URL` theo URL public cua ban.

## 3. Tao payment link that

Frontend dang goi:

```http
POST /tourify/api/payment/create
Authorization: Bearer <access-token>
Content-Type: application/json
```

Body:

```json
{
  "amount": 4500,
  "description": "Dat tour 123",
  "bookingId": "14afc54f-f2ae-4c3d-a941-55f09ef2e43a"
}
```

Backend se lay `amount` tu `bookings_tour.total_price`, nen gia tri `amount` client gui len chi con mang tinh tham khao. Response co `orderCode`, `checkoutUrl`, `qrCode`.

## 4. Gia lap PayOS webhook

Neu da co `orderCode` trong bang `payment_order_refs`, tao payload da ky:

```sh
PAYOS_CHECKSUM_KEY="your-checksum-key" node scripts/payos-webhook-payload.js 1774025929701 4500 "Dat tour 123" "MOCK_REF_001" > /tmp/payos-webhook.json
```

Gui webhook vao app:

```sh
curl -i -X POST http://localhost:8080/tourify/api/payment/webhook \
  -H 'Content-Type: application/json' \
  --data-binary @/tmp/payos-webhook.json
```

Ket qua mong doi:

```text
HTTP/1.1 200
Webhook xử lý thành công
```

Sau do booking se co status `SUCCESS`, bang `payments` co them ban ghi voi `order_code` tu webhook. Neu gui lai cung payload, API tra ve `Webhook already processed` va khong tao duplicate payment.

## 5. Tao mapping test moi

Neu can test orderCode moi ma khong goi PayOS that, them mapping vao MySQL Docker:

```sh
docker compose -f docker-compose.mysql.yml exec -T mysql mysql -uroot -pRoot@123456 Tourify \
  -e "INSERT INTO payment_order_refs(order_code, booking_id, user_id) VALUES (1890000000001, '14afc54f-f2ae-4c3d-a941-55f09ef2e43a', 'a5d2e692-a004-4c04-aef8-6dcd2e403bed');"
```

Roi tao payload:

```sh
PAYOS_CHECKSUM_KEY="your-checksum-key" node scripts/payos-webhook-payload.js 1890000000001 4500 "Dat tour 123" "MOCK_REF_002" > /tmp/payos-webhook.json
```
