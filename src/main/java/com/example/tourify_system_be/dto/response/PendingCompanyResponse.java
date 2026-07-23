package com.example.tourify_system_be.dto.response;

import lombok.*;
import lombok.experimental.FieldDefaults;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)
public class PendingCompanyResponse {
    String userId;
    String userName;
    String firstName;
    String lastName;
    String email;
    String phoneNumber;
    String address;
    String verificationLink;
    String website;
    String description;
    LocalDateTime createdAt;
}
