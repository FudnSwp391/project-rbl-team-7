package com.example.tourify_system_be.service;

import com.example.tourify_system_be.dto.response.TourResponse;
import com.example.tourify_system_be.entity.Tour;
import com.example.tourify_system_be.repository.*;
import org.junit.jupiter.api.Test;

import java.lang.reflect.Proxy;
import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;

class TourServiceTest {

    @Test
    void getAllToursHandlesMissingRelations() {
        Tour tour = Tour.builder()
                .tourId("tour-1")
                .tourName("Tour without category")
                .price(BigDecimal.valueOf(1000000))
                .build();
        ITourRepository tourRepository = tourRepositoryReturning(List.of(tour));
        TourService tourService = new TourService(
                tourRepository,
                null,
                null,
                null,
                null,
                null,
                null,
                tourRepository,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null,
                null
        );

        assertThatCode(() -> tourService.getAllTours()).doesNotThrowAnyException();

        List<TourResponse> responses = tourService.getAllTours();
        assertThat(responses).hasSize(1);
        assertThat(responses.get(0).getCategoryName()).isNull();
        assertThat(responses.get(0).getPlaceName()).isNull();
        assertThat(responses.get(0).getCreatedByUserName()).isNull();
    }

    private static ITourRepository tourRepositoryReturning(List<Tour> tours) {
        return proxy(ITourRepository.class, (ignored, method, args) -> {
            if ("findAll".equals(method.getName()) && method.getParameterCount() == 0) {
                return tours;
            }
            if (method.getDeclaringClass() == Object.class) {
                return switch (method.getName()) {
                    case "toString" -> "ITourRepository test proxy";
                    case "hashCode" -> System.identityHashCode(ignored);
                    case "equals" -> ignored == args[0];
                    default -> throw new UnsupportedOperationException(method.getName());
                };
            }
            throw new UnsupportedOperationException(method.getName());
        });
    }

    @SuppressWarnings("unchecked")
    private static <T> T proxy(Class<T> type, java.lang.reflect.InvocationHandler handler) {
        return (T) Proxy.newProxyInstance(type.getClassLoader(), new Class<?>[]{type}, handler);
    }
}
