package com.example.tourify_system_be.mapper;

import com.example.tourify_system_be.dto.request.ReportRequest;
import com.example.tourify_system_be.dto.response.ReportResponse;
import com.example.tourify_system_be.entity.ReportTour;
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
public class ReportTourMapperImpl implements ReportTourMapper {

    @Override
    public ReportTour toEntity(ReportRequest request, Tour tour, User user) {
        if ( request == null && tour == null && user == null ) {
            return null;
        }

        ReportTour.ReportTourBuilder reportTour = ReportTour.builder();

        if ( request != null ) {
            reportTour.reasonCode( request.getReasonCode() );
            reportTour.description( request.getDescription() );
        }
        reportTour.tour( tour );
        reportTour.user( user );
        reportTour.status( "PENDING" );
        reportTour.createdAt( java.time.LocalDateTime.now() );
        reportTour.updatedAt( java.time.LocalDateTime.now() );

        return reportTour.build();
    }

    @Override
    public ReportResponse toDto(ReportTour reportTour) {
        if ( reportTour == null ) {
            return null;
        }

        ReportResponse.ReportResponseBuilder reportResponse = ReportResponse.builder();

        reportResponse.tourId( reportTourTourTourId( reportTour ) );
        reportResponse.tourName( reportTourTourTourName( reportTour ) );
        reportResponse.userId( reportTourUserUserId( reportTour ) );
        reportResponse.userName( reportTourUserUserName( reportTour ) );
        reportResponse.reportId( reportTour.getReportId() );
        reportResponse.reasonCode( reportTour.getReasonCode() );
        reportResponse.description( reportTour.getDescription() );
        reportResponse.status( reportTour.getStatus() );
        reportResponse.createdAt( reportTour.getCreatedAt() );
        reportResponse.updatedAt( reportTour.getUpdatedAt() );

        return reportResponse.build();
    }

    private String reportTourTourTourId(ReportTour reportTour) {
        if ( reportTour == null ) {
            return null;
        }
        Tour tour = reportTour.getTour();
        if ( tour == null ) {
            return null;
        }
        String tourId = tour.getTourId();
        if ( tourId == null ) {
            return null;
        }
        return tourId;
    }

    private String reportTourTourTourName(ReportTour reportTour) {
        if ( reportTour == null ) {
            return null;
        }
        Tour tour = reportTour.getTour();
        if ( tour == null ) {
            return null;
        }
        String tourName = tour.getTourName();
        if ( tourName == null ) {
            return null;
        }
        return tourName;
    }

    private String reportTourUserUserId(ReportTour reportTour) {
        if ( reportTour == null ) {
            return null;
        }
        User user = reportTour.getUser();
        if ( user == null ) {
            return null;
        }
        String userId = user.getUserId();
        if ( userId == null ) {
            return null;
        }
        return userId;
    }

    private String reportTourUserUserName(ReportTour reportTour) {
        if ( reportTour == null ) {
            return null;
        }
        User user = reportTour.getUser();
        if ( user == null ) {
            return null;
        }
        String userName = user.getUserName();
        if ( userName == null ) {
            return null;
        }
        return userName;
    }
}
