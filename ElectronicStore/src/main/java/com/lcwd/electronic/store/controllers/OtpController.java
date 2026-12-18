package com.lcwd.electronic.store.controllers;


import com.lcwd.electronic.store.dtos.ResetPasswordRequest;
import com.lcwd.electronic.store.services.OtpService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("auth/otp")
public class OtpController {
    private final OtpService otpService;

    @PostMapping("/send")
    public ResponseEntity<String> sendOtp(@RequestParam String email){
        otpService.generateAndSendOtp(email);
        return ResponseEntity.ok(
                "OTP send successfully"
        );
    }

    @PostMapping("/resend-reset-otp")
    public ResponseEntity<String> sendOtpForPasswordReset(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");

        otpService.sendResetOtp(email);

        return ResponseEntity.ok("Password reset OTP sent successfully");
    }

    @PostMapping("/verify")
    public ResponseEntity<String> verifyOtp(@RequestParam String email, @RequestParam String otp){
        otpService.verifyOtp(email,otp);
        return ResponseEntity.ok(
                "Otp verified successfully"
        );
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        otpService.resetPassword(request.getEmail(), request.getOtp(), request.getNewPassword());
        return ResponseEntity.ok("Password changed successfully");
    }
}

