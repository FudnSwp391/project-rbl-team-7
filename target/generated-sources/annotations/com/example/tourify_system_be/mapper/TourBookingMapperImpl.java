package com.example.tourify_system_be.mapper;

import com.example.tourify_system_be.dto.response.BookingTourResponse;
import com.example.tourify_system_be.entity.BookingTour;
import com.example.tourify_system_be.entity.Tour;
import com.example.tourify_system_be.entity.User;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-18T16:14:35+0700",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 22.0.1 (Oracle Corporation)"
)
@Component
public class TourBookingMapperImpl implements TourBookingMapper {

    @Override
    public BookingTourResponse toBookingTourResponse(BookingTour bookingTour) {
        if ( bookingTour == null ) {
            return null;
        }

        BookingTourResponse.BookingTourResponseBuilder bookingTourResponse = BookingTourResponse.builder();

        bookingTourResponse.userId( bookingTourUserUserId( bookingTour ) );
        bookingTourResponse.userName( bookingTourUserUserName( bookingTour ) );
        bookingTourResponse.tourId( bookingTourTourTourId( bookingTour ) );
        bookingTourResponse.tourName( bookingTourTourTourName( bookingTour ) );
        bookingTourResponse.thumbnail( bookingTourTourThumbnail( bookingTour ) );
        bookingTourResponse.bookingId( bookingTour.getBookingId() );
        bookingTourResponse.adultNumber( bookingTour.getAdultNumber() );
        bookingTourResponse.childNumber( bookingTour.getChildNumber() );
        bookingTourResponse.dayStart( bookingTour.getDayStart() );
        bookingTourResponse.dayEnd( bookingTour.getDayEnd() );
        bookingTourResponse.totalPrice( bookingTour.getTotalPrice() );
        bookingTourResponse.status( bookingTour.getStatus() );
        bookingTourResponse.createdAt( bookingTour.getCreatedAt() );

        return bookingTourResponse.build();
    }

    private String bookingTourUserUserId(BookingTour bookingTour) {
        if ( bookingTour == null ) {
            return null;
        }
        User user = bookingTour.getUser();
        if ( user == null ) {
            return null;
        }
        String userId = user.getUserId();
        if ( userId == null ) {
            return null;
        }
        return userId;
    }

    private String bookingTourUserUserName(BookingTour bookingTour) {
        if ( bookingTour == null ) {
            return null;
        }
        User user = bookingTour.getUser();
        if ( user == null ) {
            return null;
        }
        String userName = user.getUserName();
        if ( userName == null ) {
            return null;
        }
        return userName;
    }

    private String bookingTourTourTourId(BookingTour bookingTour) {
        if ( bookingTour == null ) {
            return null;
        }
        Tour tour = bookingTour.getTour();
        if ( tour == null ) {
            return null;
        }
        String tourId = tour.getTourId();
        if ( tourId == null ) {
            return null;
        }
        return tourId;
    }

    private String bookingTourTourTourName(BookingTour bookingTour) {
        if ( bookingTour == null ) {
            return null;
        }
        Tour tour = bookingTour.getTour();
        if ( tour == null ) {
            return null;
        }
        String tourName = tour.getTourName();
        if ( tourName == null ) {
            return null;
        }
        return tourName;
    }

    private String bookingTourTourThumbnail(BookingTour bookingTour) {
        if ( bookingTour == null ) {
            return null;
        }
        Tour tour = bookingTour.getTour();
        if ( tour == null ) {
            return null;
        }
        String thumbnail = tour.getThumbnail();
        if ( thumbnail == null ) {
            return null;
        }
        return thumbnail;
    }
}
