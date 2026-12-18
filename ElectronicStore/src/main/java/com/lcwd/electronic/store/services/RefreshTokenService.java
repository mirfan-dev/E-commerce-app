package com.lcwd.electronic.store.services;


import com.lcwd.electronic.store.entities.RefreshToken;

public interface RefreshTokenService {

    public RefreshToken createRefreshToken(String email);

    public RefreshToken rotateRefreshToken(RefreshToken oldRefreshToken);

    public void revokeRefreshToken(String token);

    public RefreshToken verifyRefreshToken(String token);
}
