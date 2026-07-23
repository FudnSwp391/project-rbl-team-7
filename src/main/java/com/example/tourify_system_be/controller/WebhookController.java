package com.example.tourify_system_be.controller;

import com.example.tourify_system_be.entity.*;
import com.example.tourify_system_be.repository.*;
import com.example.tourify_system_be.service.BookingTourService;
import com.example.tourify_system_be.service.EmailService;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.payos.PayOS;
import vn.payos.type.Webhook;
import vn.payos.type.WebhookData;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
public class WebhookController {


    private final PayOS payOS;
    private final BookingTourService bookingTourService;
    private final EmailService emailService;

    private final IPaymentOrderRefRepository orderRefRepository;
    private final IPaymentRepository paymentRepository;
    private final IPaymentMethodRepository paymentMethodRepository;
    private final IBookingTourRepository bookingTourRepository;
    private final IUserRepository userRepository;
    private final ITourRepository tourRepository;

    @PostMapping("/webhook")
    public ResponseEntity<String> handleWebhook(@RequestBody String rawBody) {
//        NO DELETING THIS CODE
//        System.out.println("rawBody: " + rawBody);
//        return ResponseEntity.ok("Webhook xử lý thành công");
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            ObjectNode webhook = (ObjectNode) objectMapper.readTree(rawBody);
            Webhook webhookObj = objectMapper.treeToValue(webhook, Webhook.class);

            WebhookData data = payOS.verifyPaymentWebhookData(webhookObj);
            if (!isSuccessfulPayment(webhookObj, data)) {
                return ResponseEntity.ok("Webhook ignored");
            }

            Long orderCode = data.getOrderCode();
            if (paymentRepository.existsByOrderCode(orderCode)) {
                return ResponseEntity.ok("Webhook already processed");
            }

            PaymentOrderRef ref = orderRefRepository.findById(orderCode)
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy orderCode trong hệ thống"));

            String userId = ref.getUserId();
            String bookingId = ref.getBookingId();
            System.out.println("Webhook hợp lệ: orderCode=" + orderCode + ", userId=" + userId + ", bookingId=" + bookingId);

            BookingTour booking = bookingTourRepository
                    .findByBookingId(bookingId)
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy booking cho user và tour"));

            if (!data.getAmount().equals(booking.getTotalPrice())) {
                throw new RuntimeException("Số tiền webhook không khớp booking");
            }

            booking.setStatus("SUCCESS");
            bookingTourRepository.save(booking);

            PaymentMethod defaultMethod = getOrCreatePayOSMethod();

            Payment payment = Payment.builder()
                    .booking(booking)
                    .paymentMethod(defaultMethod)
                    .amount(BigDecimal.valueOf(data.getAmount()))
                    .status("SUCCESS")
                    .paymentReference(data.getReference())
                    .payAt(parsePayAt(data.getTransactionDateTime()))
                    .orderCode(data.getOrderCode())
                    .payerName(data.getCounterAccountName())
                    .payerAccountNumber(data.getCounterAccountNumber())
                    .currency(data.getCurrency() == null ? "VND" : data.getCurrency())
                    .build();

            paymentRepository.save(payment);

            User user = userRepository.findByUserId(userId);
            Tour tour = tourRepository.findByTourId(booking.getTour().getTourId());
            if (user != null && tour != null) {
                try {
                    emailService.sendBookingPAIDEmail(booking, tour, user);
                } catch (Exception mailError) {
                    mailError.printStackTrace();
                }
            }


            return ResponseEntity.ok("Webhook xử lý thành công");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Webhook không hợp lệ");
        }
    }

    private boolean isSuccessfulPayment(Webhook webhook, WebhookData data) {
        return Boolean.TRUE.equals(webhook.getSuccess())
                && "00".equals(data.getCode())
                && data.getOrderCode() != null
                && data.getAmount() != null;
    }

    private PaymentMethod getOrCreatePayOSMethod() {
        return paymentMethodRepository.findByMethodName("PayOS")
                .orElseGet(() -> paymentMethodRepository.save(PaymentMethod.builder()
                        .methodName("PayOS")
                        .description("PayOS bank transfer")
                        .isActive(true)
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build()));
    }

    private LocalDateTime parsePayAt(String transactionDateTime) {
        if (transactionDateTime == null || transactionDateTime.isBlank()) {
            return LocalDateTime.now();
        }

        try {
            return LocalDateTime.parse(transactionDateTime, DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        } catch (Exception ignored) {
            return LocalDateTime.now();
        }
    }
}
