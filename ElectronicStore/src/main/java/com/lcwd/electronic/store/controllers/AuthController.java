package com.lcwd.electronic.store.controllers;

import com.lcwd.electronic.store.dtos.LoginRequest;
import com.lcwd.electronic.store.dtos.LoginResponse;
import com.lcwd.electronic.store.services.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authenticationService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request){
        return ResponseEntity.ok(
                authenticationService.login(request)
        );
    }

    @PostMapping("/refresh")
    public ResponseEntity<LoginResponse> refreshToken(@RequestParam
                                                      String refreshToken){
        return ResponseEntity.ok(
                authenticationService.refreshToken(refreshToken));
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logout(@RequestParam String refreshToken){
        authenticationService.logout(refreshToken);
        return ResponseEntity.ok(
                "Logout Successful!"
        );
    }
}

