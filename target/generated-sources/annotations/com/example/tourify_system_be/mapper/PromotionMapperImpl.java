package com.example.tourify_system_be.mapper;

import com.example.tourify_system_be.dto.response.PromotionResponse;
import com.example.tourify_system_be.entity.Promotion;
import com.example.tourify_system_be.entity.User;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-18T16:14:34+0700",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 22.0.1 (Oracle Corporation)"
)
@Component
public class PromotionMapperImpl implements PromotionMapper {

    @Override
    public PromotionResponse toPromotionResponse(Promotion promotion) {
        if ( promotion == null ) {
            return null;
        }

        PromotionResponse.PromotionResponseBuilder promotionResponse = PromotionResponse.builder();

        promotionResponse.createdByUserName( promotionCreateByUserName( promotion ) );
        promotionResponse.promotionId( promotion.getPromotionId() );
        promotionResponse.code( promotion.getCode() );
        promotionResponse.quantity( promotion.getQuantity() );
        promotionResponse.conditions( promotion.getConditions() );
        promotionResponse.discountPercent( promotion.getDiscountPercent() );
        promotionResponse.startTime( promotion.getStartTime() );
        promotionResponse.endTime( promotion.getEndTime() );
        promotionResponse.status( promotion.getStatus() );
        promotionResponse.description( promotion.getDescription() );
        promotionResponse.minPurchase( promotion.getMinPurchase() );

        return promotionResponse.build();
    }

    private String promotionCreateByUserName(Promotion promotion) {
        if ( promotion == null ) {
            return null;
        }
        User createBy = promotion.getCreateBy();
        if ( createBy == null ) {
            return null;
        }
        String userName = createBy.getUserName();
        if ( userName == null ) {
            return null;
        }
        return userName;
    }
}
