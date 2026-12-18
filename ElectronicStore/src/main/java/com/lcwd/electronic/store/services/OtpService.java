package com.lcwd.electronic.store.services;

public interface OtpService {

    void generateAndSendOtp(String email);

    void verifyOtp(String email,String otp);

    void resetPassword(String email, String otp, String newPassword);

    public void sendResetOtp(String email);
}
