package com.lcwd.electronic.store.services.impl;

import com.lcwd.electronic.store.entities.OtpVerification;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.OtpVerificationRepository;
import com.lcwd.electronic.store.repositories.UserRepository;
import com.lcwd.electronic.store.services.EmailService;
import com.lcwd.electronic.store.services.OtpService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class OtpServiceImpl implements OtpService {

    private final OtpVerificationRepository otpRepository;
    private final EmailService emailService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    private final SecureRandom secureRandom = new SecureRandom();

    private static final int MAX_ATTEMPTS = 3;

    private String generateOtp() {
        return String.format(
                "%06d",
                secureRandom.nextInt(1_000_000)
        );
    }

    private User findUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found")
                );
    }

    // Send signup OTP
    @Override
    public void generateAndSendOtp(String email) {

        findUser(email);

        String otp = generateOtp();

        OtpVerification verification = new OtpVerification();
        verification.setEmail(email);
        verification.setOtp(passwordEncoder.encode(otp));
        verification.setExpiresAt(LocalDateTime.now().plusMinutes(5));
        verification.setVerified(false);
        verification.setAttempts(0);

        otpRepository.save(verification);

        emailService.sendOtpEmail(email, otp);
    }

    // Send password reset OTP
    @Override
    public void sendResetOtp(String email) {

        findUser(email);

        String otp = generateOtp();

        OtpVerification verification = new OtpVerification();
        verification.setEmail(email);
        verification.setResetOtp(passwordEncoder.encode(otp));
        verification.setResetOtpExpiredAt(
                LocalDateTime.now().plusMinutes(5)
        );
        verification.setResetOtpVerified(false);
        verification.setAttempts(0);

        otpRepository.save(verification);

        emailService.sendResetOtp(email, otp);
    }

    // Verify signup OTP
    @Override
    public void verifyOtp(String email, String otp) {

        OtpVerification verification = otpRepository
                .findTopByEmailAndOtpIsNotNullOrderByIdDesc(email)
                .orElseThrow(() ->
                        new RuntimeException("OTP not found")
                );

        if (verification.isVerified()) {
            throw new RuntimeException("OTP already verified");
        }

        if (verification.getExpiresAt() == null ||
                !LocalDateTime.now().isBefore(
                        verification.getExpiresAt())) {
            throw new RuntimeException("OTP expired");
        }

        if (verification.getAttempts() >= MAX_ATTEMPTS) {
            throw new RuntimeException("Maximum OTP attempts exceeded");
        }

        if (otp == null ||
                !passwordEncoder.matches(otp, verification.getOtp())) {

            verification.setAttempts(verification.getAttempts() + 1);
            otpRepository.save(verification);

            throw new RuntimeException("Invalid OTP");
        }

        verification.setVerified(true);
        otpRepository.save(verification);

        // Update the user's email verification status here
        // if your User entity has a verification field.
    }

    // Reset password
    @Override
    public void resetPassword(
            String email,
            String otp,
            String newPassword) {

        User user = findUser(email);

        OtpVerification verification = otpRepository
                .findTopByEmailAndResetOtpIsNotNullOrderByIdDesc(email)
                .orElseThrow(() ->
                        new RuntimeException("Reset OTP not found")
                );

        if (verification.isResetOtpVerified()) {
            throw new RuntimeException("OTP already used");
        }

        if (verification.getResetOtpExpiredAt() == null ||
                !LocalDateTime.now().isBefore(
                        verification.getResetOtpExpiredAt())) {
            throw new RuntimeException("OTP expired");
        }

        if (verification.getAttempts() >= MAX_ATTEMPTS) {
            throw new RuntimeException("Maximum OTP attempts exceeded");
        }

        if (otp == null ||
                !passwordEncoder.matches(
                        otp, verification.getResetOtp())) {

            verification.setAttempts(verification.getAttempts() + 1);
            otpRepository.save(verification);

            throw new RuntimeException("Invalid OTP");
        }

        if (newPassword == null || newPassword.isBlank()) {
            throw new RuntimeException("New password is required");
        }

        user.setPassword(passwordEncoder.encode(newPassword));

        verification.setResetOtpVerified(true);

        userRepository.save(user);
        otpRepository.save(verification);
    }
}