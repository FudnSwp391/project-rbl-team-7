package com.example.tourify_system_be.service;

import com.example.tourify_system_be.config.PayOSProperties;
import com.example.tourify_system_be.dto.request.CreatePaymentRequest;
import com.example.tourify_system_be.entity.PaymentOrderRef;
import com.example.tourify_system_be.entity.BookingTour;
import com.example.tourify_system_be.exception.AppException;
import com.example.tourify_system_be.exception.ErrorCode;
import com.example.tourify_system_be.repository.IBookingTourRepository;
import com.example.tourify_system_be.repository.IPaymentOrderRefRepository;
import com.example.tourify_system_be.security.JwtUtil;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.stereotype.Service;
import vn.payos.type.ItemData;
import vn.payos.type.PaymentData;
import vn.payos.util.SignatureUtils;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;

@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@Service
@RequiredArgsConstructor
public class PayOSService {

        static String PAYOS_CREATE_PAYMENT_URL = "https://api-merchant.payos.vn/v2/payment-requests";

        PayOSProperties properties;
        JwtUtil jwtUtil;
        IPaymentOrderRefRepository orderRefRepository;
        IBookingTourRepository bookingTourRepository;
        ObjectMapper objectMapper;


        public Map<String, String> createPaymentLink(CreatePaymentRequest req, String authHeader) throws Exception {
                String token = authHeader.replace("Bearer ", "");
                jwtUtil.validateToken(token);

                String userId = jwtUtil.extractUserId(token);

                if (userId == null) {
                        throw new AppException(ErrorCode.USER_NOT_FOUND, "User không hợp lệ.");
                }

                if (req.getBookingId() == null || req.getBookingId().isBlank()) {
                        throw new IllegalArgumentException("bookingId is required");
                }

                BookingTour booking = bookingTourRepository.findByBookingId(req.getBookingId())
                        .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND, "Không tìm thấy booking."));

                if (!booking.getUser().getUserId().equals(userId)) {
                        throw new AppException(ErrorCode.UNAUTHORIZED, "Bạn không có quyền thanh toán booking này.");
                }

                int amount = booking.getTotalPrice();
                if (amount <= 0) {
                        throw new IllegalArgumentException("Booking amount must be greater than 0");
                }

                long orderCode = nextOrderCode();

                // Lưu mapping trước khi gọi PayOS
                PaymentOrderRef ref = PaymentOrderRef.builder()
                        .orderCode(orderCode)
                        .userId(userId)
                        .bookingId(req.getBookingId())
                        .build();
                orderRefRepository.save(ref);

                ItemData item = ItemData.builder()
                        .name("Tourify Tour Booking")
                        .quantity(1)
                        .price(amount)
                        .build();

                PaymentData paymentData = PaymentData.builder()
                        .orderCode(orderCode)
                        .amount(amount)
                        .description(normalizeDescription(req.getDescription(), orderCode))
                        .items(List.of(item))
                        .cancelUrl(properties.getCancelUrl())
                        .returnUrl(properties.getReturnUrl())
                        .build();

                Map<String, String> resp;
                try {
                        resp = createPaymentLinkWithPayOS(paymentData);
                } catch (Exception e) {
                        orderRefRepository.deleteById(orderCode);
                        throw e;
                }

                return Map.of(
                        "orderCode", String.valueOf(orderCode),
                        "amount", String.valueOf(amount),
                        "checkoutUrl", resp.get("checkoutUrl"),
                        "qrCode", resp.get("qrCode")
                );
        }

        private Map<String, String> createPaymentLinkWithPayOS(PaymentData paymentData) throws Exception {
                paymentData.setSignature(SignatureUtils.createSignatureOfPaymentRequest(paymentData, properties.getChecksumKey()));

                String requestBody = objectMapper.writeValueAsString(paymentData);
                HttpRequest request = HttpRequest.newBuilder()
                        .uri(URI.create(PAYOS_CREATE_PAYMENT_URL))
                        .header("Accept", "application/json")
                        .header("Content-Type", "application/json")
                        .header("Charset", StandardCharsets.UTF_8.name())
                        .header("x-client-id", properties.getClientId())
                        .header("x-api-key", properties.getApiKey())
                        .POST(HttpRequest.BodyPublishers.ofString(requestBody, StandardCharsets.UTF_8))
                        .build();

                HttpResponse<String> response = HttpClient.newHttpClient()
                        .send(request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));

                JsonNode root = objectMapper.readTree(response.body());
                String code = root.path("code").asText();
                if (response.statusCode() >= 400 || !"00".equals(code)) {
                        String desc = root.path("desc").asText("PayOS create payment request failed");
                        throw new RuntimeException("PayOS error " + code + ": " + desc);
                }

                JsonNode dataNode = root.path("data");
                verifyPayOSResponseSignature(root, dataNode);

                return Map.of(
                        "checkoutUrl", dataNode.path("checkoutUrl").asText(),
                        "qrCode", dataNode.path("qrCode").asText()
                );
        }

        private void verifyPayOSResponseSignature(JsonNode root, JsonNode dataNode) throws Exception {
                String responseSignature = root.path("signature").asText();
                if (responseSignature == null || responseSignature.isBlank()) {
                        throw new RuntimeException("PayOS response has no signature");
                }

                Map<String, Object> responseData = objectMapper.convertValue(dataNode, new TypeReference<>() {
                });
                String expectedSignature = SignatureUtils.createSignatureFromObj(responseData, properties.getChecksumKey());
                if (expectedSignature.equals(responseSignature)) {
                        return;
                }

                responseData.remove("expiredAt");
                String legacySignature = SignatureUtils.createSignatureFromObj(responseData, properties.getChecksumKey());
                if (!legacySignature.equals(responseSignature)) {
                    throw new RuntimeException("PayOS response data is not integrity");
                }
        }

        private long nextOrderCode() {
                long orderCode = System.currentTimeMillis();
                while (orderRefRepository.existsById(orderCode)) {
                        orderCode++;
                }
                return orderCode;
        }

        private String normalizeDescription(String description, long orderCode) {
                String fallback = "Tourify " + Math.floorMod(orderCode, 1_000_000L);
                if (description == null || description.isBlank()) {
                        return fallback;
                }

                String normalized = description.trim();
                if (normalized.length() > 25) {
                        return normalized.substring(0, 25);
                }
                return normalized;
        }

}
