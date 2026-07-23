package com.example.tourify_system_be.controller;

import com.example.tourify_system_be.entity.BookingTour;
import com.example.tourify_system_be.entity.Tour;
import com.example.tourify_system_be.entity.User;
import com.example.tourify_system_be.repository.IBookingTourRepository;
import com.example.tourify_system_be.repository.ITourRepository;
import com.example.tourify_system_be.repository.IUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@RestController
@RequestMapping("/api/test")
@RequiredArgsConstructor
public class DataGeneratorController {

    private final IBookingTourRepository bookingTourRepository;
    private final ITourRepository tourRepository;
    private final IUserRepository userRepository;

    @GetMapping("/generate")
    public String generate() {
        List<Tour> tours = tourRepository.findAll();
        List<User> users = userRepository.findAll();
        
        if (tours.isEmpty() || users.isEmpty()) {
            return "No tours or users found to generate bookings.";
        }

        User randomCustomer = users.stream().filter(u -> "USER".equalsIgnoreCase(u.getRole())).findFirst().orElse(users.get(0));

        Random random = new Random();
        int count = 0;

        // Generate data for years 2021 to 2026
        for (int year = 2021; year <= 2026; year++) {
            for (int month = 1; month <= 12; month++) {
                // If it's 2026, generate up to current month (e.g. 7)
                if (year == 2026 && month > 7) break;

                // For each month, generate 2-5 bookings per tour
                for (Tour tour : tours) {
                    int numBookings = random.nextInt(4) + 2;
                    for (int i = 0; i < numBookings; i++) {
                        int day = random.nextInt(28) + 1; // 1 to 28
                        LocalDateTime date = LocalDateTime.of(year, month, day, 10, 0);

                        int adult = random.nextInt(3) + 1;
                        int child = random.nextInt(2);
                        int price = tour.getPrice().intValue() * (adult + child);

                        BookingTour b = BookingTour.builder()
                                .user(randomCustomer)
                                .tour(tour)
                                .adultNumber(adult)
                                .childNumber(child)
                                .totalPrice(price)
                                .dayStart(date)
                                .dayEnd(date.plusDays(tour.getDuration()))
                                .status("PAID")
                                .createdAt(date.minusDays(5)) // booked 5 days before
                                .build();
                        
                        bookingTourRepository.save(b);
                        count++;
                    }
                }
            }
        }

        return "Successfully generated " + count + " paid bookings from 2021 to 2026!";
    }

    @GetMapping("/add-completed")
    public String addCompletedTours() {
        User user = userRepository.findAll().stream()
                .filter(u -> "haiquang_user".equalsIgnoreCase(u.getUserName()))
                .findFirst()
                .orElse(null);

        if (user == null) {
            return "User haiquang_user not found!";
        }

        List<Tour> tours = tourRepository.findAll();
        if (tours.isEmpty()) {
            return "No tours available!";
        }

        Random random = new Random();
        int count = 0;
        for (int i = 0; i < 5; i++) {
            Tour tour = tours.get(random.nextInt(tours.size()));
            LocalDateTime end = LocalDateTime.now().minusDays(random.nextInt(30) + 1);
            LocalDateTime start = end.minusDays(tour.getDuration());

            BookingTour b = BookingTour.builder()
                    .user(user)
                    .tour(tour)
                    .adultNumber(2)
                    .childNumber(0)
                    .totalPrice(tour.getPrice().intValue() * 2)
                    .dayStart(start)
                    .dayEnd(end)
                    .status("PAID")
                    .createdAt(start.minusDays(3))
                    .build();

            bookingTourRepository.save(b);
            count++;
        }

        return "Successfully added " + count + " completed tours for user: " + user.getUserName();
    }
}
