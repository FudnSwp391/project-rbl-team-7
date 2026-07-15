package com.example.tourify_system_be.controller;

import com.example.tourify_system_be.dto.request.APIResponse;
import com.example.tourify_system_be.entity.SubCompanyDetails;
import com.example.tourify_system_be.repository.ISubCompanyDetailsRepository;
import com.example.tourify_system_be.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/useradmins")
@RequiredArgsConstructor
public class UserAdminController {

    private final UserService userService;
    private final ISubCompanyDetailsRepository subCompanyDetailsRepository;

    /**
     * Khoá tài khoản (chỉ ADMIN).
     */
    @PutMapping("/{id}/lock")
    public ResponseEntity<APIResponse<Void>> lockAccount(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorization,
            @PathVariable("id") String userId) {

        userService.lockAccount(authorization, userId);

        APIResponse<Void> body = APIResponse.<Void>builder()
                .code(0)
                .message("User has been locked successfully")
                .build();

        return ResponseEntity.ok(body);
    }

    /**
     * Mở khoá tài khoản (chỉ ADMIN).
     */
    @PutMapping("/{id}/unlock")
    public ResponseEntity<APIResponse<Void>> unlockAccount(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorization,
            @PathVariable("id") String userId) {

        userService.unlockAccount(authorization, userId);

        APIResponse<Void> body = APIResponse.<Void>builder()
                .code(0)
                .message("User has been unlocked successfully")
                .build();

        return ResponseEntity.ok(body);
    }

    /**
     * Duyệt đối tác (chỉ ADMIN).
     */
    @PutMapping("/{id}/approve-partner")
    public ResponseEntity<APIResponse<Void>> approvePartner(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorization,
            @PathVariable("id") String userId) {

        userService.changeUserToPartner(userId);

        APIResponse<Void> body = APIResponse.<Void>builder()
                .code(0)
                .message("Đối tác đã được duyệt thành công!")
                .build();

        return ResponseEntity.ok(body);
    }

    /**
     * Lấy thông tin chứng từ chờ duyệt (chỉ ADMIN).
     */
    @GetMapping("/{id}/partner-details")
    public ResponseEntity<APIResponse<Map<String, String>>> getPartnerDetails(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorization,
            @PathVariable("id") String userId) {
        
        SubCompanyDetails details = subCompanyDetailsRepository.findById(userId).orElse(null);
        Map<String, String> result = new HashMap<>();
        if (details != null) {
            result.put("taxId", details.getTaxId());
            result.put("businessLicenseUrl", details.getBusinessLicenseUrl());
        }
        
        return ResponseEntity.ok(APIResponse.<Map<String, String>>builder()
                .code(0)
                .result(result)
                .build());
    }
}
