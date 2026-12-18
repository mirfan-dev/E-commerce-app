package com.lcwd.electronic.store.services;


import com.lcwd.electronic.store.dtos.LoginRequest;
import com.lcwd.electronic.store.dtos.LoginResponse;

public interface AuthService {

    public LoginResponse login(LoginRequest request);

    public LoginResponse refreshToken(String refreshToken);

    public void logout( String refreshToken);
}

