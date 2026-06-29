package com.example.tourify_system_be.mapper;

import com.example.tourify_system_be.dto.request.PlaceCreateRequest;
import com.example.tourify_system_be.dto.request.PlaceUpdateRequest;
import com.example.tourify_system_be.dto.response.PlaceResponse;
import com.example.tourify_system_be.entity.Place;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-18T16:14:35+0700",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 22.0.1 (Oracle Corporation)"
)
@Component
public class PlaceMapperImpl implements PlaceMapper {

    @Override
    public PlaceResponse toPlaceResponse(Place place) {
        if ( place == null ) {
            return null;
        }

        PlaceResponse.PlaceResponseBuilder placeResponse = PlaceResponse.builder();

        placeResponse.placeId( place.getPlaceId() );
        placeResponse.placeName( place.getPlaceName() );
        placeResponse.placeDescription( place.getPlaceDescription() );
        placeResponse.image( place.getImage() );
        placeResponse.gpsCoordinates( place.getGpsCoordinates() );
        placeResponse.rating( place.getRating() );

        return placeResponse.build();
    }

    @Override
    public Place toPlace(PlaceCreateRequest request) {
        if ( request == null ) {
            return null;
        }

        Place.PlaceBuilder place = Place.builder();

        place.placeName( request.getPlaceName() );
        place.placeDescription( request.getPlaceDescription() );
        place.image( request.getImage() );
        place.gpsCoordinates( request.getGpsCoordinates() );
        place.rating( request.getRating() );

        return place.build();
    }

    @Override
    public Place toPlace(PlaceUpdateRequest request) {
        if ( request == null ) {
            return null;
        }

        Place.PlaceBuilder place = Place.builder();

        place.placeName( request.getPlaceName() );
        place.placeDescription( request.getPlaceDescription() );
        place.image( request.getImage() );
        place.gpsCoordinates( request.getGpsCoordinates() );
        place.rating( request.getRating() );

        return place.build();
    }
}
