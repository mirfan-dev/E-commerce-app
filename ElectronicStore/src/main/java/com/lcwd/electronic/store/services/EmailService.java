package com.lcwd.electronic.store.services;

public interface EmailService {
    void sendOtpEmail(String toEmail,String otp);

    public void sendResetOtp(String email, String otp);
}
