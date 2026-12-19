package com.lcwd.electronic.store.entities;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
public class OtpVerification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;

    // Email verification
    private String otp;
    private LocalDateTime expiresAt;
    private boolean verified = false;
    private int attempts = 0;

    // Password reset
    private String resetOtp;
    private LocalDateTime resetOtpExpiredAt;
    private boolean resetOtpVerified = false;
    private int resetAttempts = 0;
}




