package com.example.tourify_system_be.mapper;

import com.example.tourify_system_be.dto.request.TourCreateRequest;
import com.example.tourify_system_be.dto.response.TourResponse;
import com.example.tourify_system_be.dto.response.UserResponse;
import com.example.tourify_system_be.entity.Category;
import com.example.tourify_system_be.entity.Place;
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
public class TourMapperImpl implements TourMapper {

    @Override
    public TourResponse toResponse(Tour tour) {
        if ( tour == null ) {
            return null;
        }

        TourResponse.TourResponseBuilder tourResponse = TourResponse.builder();

        tourResponse.createdByUserName( tourManageByUserName( tour ) );
        tourResponse.placeName( tourPlacePlaceName( tour ) );
        tourResponse.categoryName( tourCategoryCategoryName( tour ) );
        tourResponse.managementBy( map( tour.getManageBy() ) );
        tourResponse.tourId( tour.getTourId() );
        tourResponse.tourName( tour.getTourName() );
        tourResponse.description( tour.getDescription() );
        tourResponse.duration( tour.getDuration() );
        tourResponse.price( tour.getPrice() );
        tourResponse.minPeople( tour.getMinPeople() );
        tourResponse.maxPeople( tour.getMaxPeople() );
        tourResponse.touristNumberAssigned( tour.getTouristNumberAssigned() );
        tourResponse.thumbnail( tour.getThumbnail() );
        tourResponse.status( tour.getStatus() );
        tourResponse.createdAt( tour.getCreatedAt() );

        return tourResponse.build();
    }

    @Override
    public Tour toEntity(TourCreateRequest request) {
        if ( request == null ) {
            return null;
        }

        Tour.TourBuilder tour = Tour.builder();

        tour.updatedAt( request.getUpdatedAt() );
        tour.createdAt( request.getCreatedAt() );
        tour.duration( request.getDuration() );
        tour.description( request.getDescription() );
        tour.price( request.getPrice() );
        tour.touristNumberAssigned( request.getTouristNumberAssigned() );
        tour.minPeople( request.getMinPeople() );
        tour.maxPeople( request.getMaxPeople() );
        tour.tourName( request.getTourName() );
        tour.thumbnail( request.getThumbnail() );
        tour.status( request.getStatus() );

        return tour.build();
    }

    @Override
    public UserResponse map(User user) {
        if ( user == null ) {
            return null;
        }

        UserResponse.UserResponseBuilder userResponse = UserResponse.builder();

        userResponse.userId( user.getUserId() );
        userResponse.role( user.getRole() );
        userResponse.userName( user.getUserName() );
        userResponse.firstName( user.getFirstName() );
        userResponse.lastName( user.getLastName() );
        userResponse.email( user.getEmail() );
        userResponse.phoneNumber( user.getPhoneNumber() );
        userResponse.gender( user.getGender() );
        userResponse.address( user.getAddress() );
        userResponse.createdAt( user.getCreatedAt() );
        userResponse.updatedAt( user.getUpdatedAt() );
        userResponse.dob( user.getDob() );
        userResponse.status( user.getStatus() );
        userResponse.socialLink( user.getSocialLink() );
        userResponse.avatar( user.getAvatar() );
        userResponse.background( user.getBackground() );

        return userResponse.build();
    }

    @Override
    public TourResponse toResponse1(Tour tour) {
        if ( tour == null ) {
            return null;
        }

        TourResponse.TourResponseBuilder tourResponse = TourResponse.builder();

        tourResponse.tourId( tour.getTourId() );
        tourResponse.tourName( tour.getTourName() );
        tourResponse.description( tour.getDescription() );
        tourResponse.duration( tour.getDuration() );
        tourResponse.price( tour.getPrice() );
        tourResponse.minPeople( tour.getMinPeople() );
        tourResponse.maxPeople( tour.getMaxPeople() );
        tourResponse.touristNumberAssigned( tour.getTouristNumberAssigned() );
        tourResponse.thumbnail( tour.getThumbnail() );
        tourResponse.status( tour.getStatus() );
        tourResponse.createdAt( tour.getCreatedAt() );

        return tourResponse.build();
    }

    @Override
    public TourResponse toTourResponse(Tour tour) {
        if ( tour == null ) {
            return null;
        }

        TourResponse.TourResponseBuilder tourResponse = TourResponse.builder();

        tourResponse.createdByUserName( tourManageByUserName( tour ) );
        tourResponse.placeName( tourPlacePlaceName( tour ) );
        tourResponse.categoryName( tourCategoryCategoryName( tour ) );
        tourResponse.tourId( tour.getTourId() );
        tourResponse.tourName( tour.getTourName() );
        tourResponse.description( tour.getDescription() );
        tourResponse.duration( tour.getDuration() );
        tourResponse.price( tour.getPrice() );
        tourResponse.minPeople( tour.getMinPeople() );
        tourResponse.maxPeople( tour.getMaxPeople() );
        tourResponse.touristNumberAssigned( tour.getTouristNumberAssigned() );
        tourResponse.thumbnail( tour.getThumbnail() );
        tourResponse.status( tour.getStatus() );
        tourResponse.createdAt( tour.getCreatedAt() );

        return tourResponse.build();
    }

    private String tourManageByUserName(Tour tour) {
        if ( tour == null ) {
            return null;
        }
        User manageBy = tour.getManageBy();
        if ( manageBy == null ) {
            return null;
        }
        String userName = manageBy.getUserName();
        if ( userName == null ) {
            return null;
        }
        return userName;
    }

    private String tourPlacePlaceName(Tour tour) {
        if ( tour == null ) {
            return null;
        }
        Place place = tour.getPlace();
        if ( place == null ) {
            return null;
        }
        String placeName = place.getPlaceName();
        if ( placeName == null ) {
            return null;
        }
        return placeName;
    }

    private String tourCategoryCategoryName(Tour tour) {
        if ( tour == null ) {
            return null;
        }
        Category category = tour.getCategory();
        if ( category == null ) {
            return null;
        }
        String categoryName = category.getCategoryName();
        if ( categoryName == null ) {
            return null;
        }
        return categoryName;
    }
}
