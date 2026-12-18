package com.lcwd.electronic.store.services.impl;


import com.lcwd.electronic.store.dtos.LoginRequest;
import com.lcwd.electronic.store.dtos.LoginResponse;
import com.lcwd.electronic.store.entities.RefreshToken;
import com.lcwd.electronic.store.security.JwtService;
import com.lcwd.electronic.store.services.AuthService;
import com.lcwd.electronic.store.services.RefreshTokenService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;


    public LoginResponse login(LoginRequest request){
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String accessToken = jwtService.generateToken(userDetails);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(userDetails.getUsername());
        return new LoginResponse(
                accessToken,
                refreshToken.getToken()
        );
    }

    public LoginResponse refreshToken(String refreshToken){
        RefreshToken verifiedToken = refreshTokenService.verifyRefreshToken(
                refreshToken
        );
        UserDetails userDetails = User.builder()
                .username(
                        verifiedToken.getUser().getEmail()
                )
                .password(
                        verifiedToken.getUser().getPassword()
                )
                .roles(
                        verifiedToken.getUser().getRoles()
                                .stream()
                                .map(role -> role.getRoleName())
                                .toArray(String[]::new)
                )
                .build();

        String newAccessToken = jwtService.generateToken(userDetails);
        RefreshToken newRefreshToken = refreshTokenService.rotateRefreshToken(
                verifiedToken
        );
        return
                new LoginResponse(
                        newAccessToken,
                        newRefreshToken.getToken()
                );
    }
    public void logout( String refreshToken){
        refreshTokenService.revokeRefreshToken(refreshToken);
    }
}

