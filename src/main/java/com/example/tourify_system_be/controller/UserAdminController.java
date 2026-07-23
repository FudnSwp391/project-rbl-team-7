package com.example.tourify_system_be.controller;

import com.example.tourify_system_be.dto.request.APIResponse;
import com.example.tourify_system_be.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/useradmins")
@RequiredArgsConstructor
public class UserAdminController {

    private final UserService userService;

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
     * Lấy danh sách công ty tour đang chờ duyệt
     */
    @GetMapping("/pending-companies")
    public ResponseEntity<APIResponse<java.util.List<com.example.tourify_system_be.dto.response.PendingCompanyResponse>>> getPendingCompanies(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorization) {

        java.util.List<com.example.tourify_system_be.dto.response.PendingCompanyResponse> pendingCompanies = userService.getPendingCompanies(authorization);

        APIResponse<java.util.List<com.example.tourify_system_be.dto.response.PendingCompanyResponse>> body = APIResponse.<java.util.List<com.example.tourify_system_be.dto.response.PendingCompanyResponse>>builder()
                .code(0)
                .message("Fetched pending companies successfully")
                .result(pendingCompanies)
                .build();

        return ResponseEntity.ok(body);
    }

    /**
     * Duyệt tài khoản công ty tour
     */
    @PutMapping("/{id}/approve")
    public ResponseEntity<APIResponse<Void>> approveCompany(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorization,
            @PathVariable("id") String userId) {

        userService.approveSubCompany(authorization, userId);

        APIResponse<Void> body = APIResponse.<Void>builder()
                .code(0)
                .message("Company has been approved successfully")
                .build();

        return ResponseEntity.ok(body);
    }

    /**
     * Từ chối tài khoản công ty tour
     */
    @PutMapping("/{id}/reject")
    public ResponseEntity<APIResponse<Void>> rejectCompany(
            @RequestHeader(HttpHeaders.AUTHORIZATION) String authorization,
            @PathVariable("id") String userId) {

        userService.rejectSubCompany(authorization, userId);

        APIResponse<Void> body = APIResponse.<Void>builder()
                .code(0)
                .message("Company has been rejected successfully")
                .build();

        return ResponseEntity.ok(body);
    }
}
