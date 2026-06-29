package com.example.tourify_system_be.mapper;

import com.example.tourify_system_be.dto.request.CreditCardRequest;
import com.example.tourify_system_be.dto.response.CreditCardResponse;
import com.example.tourify_system_be.entity.CreditCard;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-18T16:14:34+0700",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 22.0.1 (Oracle Corporation)"
)
@Component
public class CreditCardMapperImpl implements CreditCardMapper {

    @Override
    public CreditCardResponse toCreditCardResponse(CreditCard creditCard) {
        if ( creditCard == null ) {
            return null;
        }

        CreditCardResponse.CreditCardResponseBuilder creditCardResponse = CreditCardResponse.builder();

        creditCardResponse.cardID( creditCard.getCardID() );
        creditCardResponse.cardNumber( creditCard.getCardNumber() );
        creditCardResponse.cardHolderName( creditCard.getCardHolderName() );
        creditCardResponse.expiryTime( creditCard.getExpiryTime() );
        creditCardResponse.cardType( creditCard.getCardType() );

        return creditCardResponse.build();
    }

    @Override
    public CreditCard toCreditCard(CreditCardResponse creditCardResponse) {
        if ( creditCardResponse == null ) {
            return null;
        }

        CreditCard.CreditCardBuilder creditCard = CreditCard.builder();

        creditCard.cardID( creditCardResponse.getCardID() );
        creditCard.cardNumber( creditCardResponse.getCardNumber() );
        creditCard.cardHolderName( creditCardResponse.getCardHolderName() );
        creditCard.expiryTime( creditCardResponse.getExpiryTime() );
        creditCard.cardType( creditCardResponse.getCardType() );

        return creditCard.build();
    }

    @Override
    public CreditCard toCreditCard(CreditCardRequest creditCardRequest) {
        if ( creditCardRequest == null ) {
            return null;
        }

        CreditCard.CreditCardBuilder creditCard = CreditCard.builder();

        creditCard.cardNumber( creditCardRequest.getCardNumber() );
        creditCard.cardHolderName( creditCardRequest.getCardHolderName() );
        creditCard.expiryTime( creditCardRequest.getExpiryTime() );
        creditCard.cardType( creditCardRequest.getCardType() );

        return creditCard.build();
    }
}
