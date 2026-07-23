package com.example.tourify_system_be.service;

import com.example.tourify_system_be.entity.BookingTour;
import com.example.tourify_system_be.entity.Tour;
import com.example.tourify_system_be.repository.IBookingTourRepository;
import com.example.tourify_system_be.repository.ITourRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingCleanupService {
    private final IBookingTourRepository bookingTourRepository;
    private final ITourRepository tourRepository;

    @Scheduled(fixedDelay = 60000) // Chạy mỗi 1 phút
    @Transactional
    public void cleanupExpiredBookings() {
        LocalDateTime now = LocalDateTime.now();
        List<BookingTour> pendingBookings = bookingTourRepository.findByStatusIgnoreCase("PENDING");

        for (BookingTour booking : pendingBookings) {
            boolean isExpired = false;
            String pm = booking.getPaymentMethod();

            if ("VIETQR".equalsIgnoreCase(pm) || "CARD".equalsIgnoreCase(pm)) {
                // Hủy nếu quá 5 phút kể từ lúc đặt
                if (booking.getCreatedAt().plusMinutes(5).isBefore(now)) {
                    isExpired = true;
                }
            } else if ("OFFICE".equalsIgnoreCase(pm)) {
                // Hủy nếu hiện tại trễ hơn thời điểm (trước chuyến đi 3 ngày)
                if (now.isAfter(booking.getDayStart().minusDays(3))) {
                    isExpired = true;
                }
            } else {
                // Nếu chưa có payment_method (dữ liệu cũ), cho là VietQR hủy sau 5p
                if (booking.getCreatedAt() != null && booking.getCreatedAt().plusMinutes(5).isBefore(now)) {
                    isExpired = true;
                }
            }

            if (isExpired) {
                log.info("Auto-canceling expired booking: {}", booking.getBookingId());
                booking.setStatus("CANCELLED");
                bookingTourRepository.save(booking);

                // Trả lại chỗ với Lock
                Tour tour = tourRepository.findByIdWithLock(booking.getTour().getTourId()).orElse(null);
                if (tour != null) {
                    int totalPeople = booking.getAdultNumber() + booking.getChildNumber();
                    int currentAssigned = tour.getTouristNumberAssigned() != null ? tour.getTouristNumberAssigned() : 0;
                    tour.setTouristNumberAssigned(Math.max(0, currentAssigned - totalPeople));
                    tourRepository.save(tour);
                    log.info("Released {} seats for tour: {}", totalPeople, tour.getTourName());
                }
            }
        }
    }
}
