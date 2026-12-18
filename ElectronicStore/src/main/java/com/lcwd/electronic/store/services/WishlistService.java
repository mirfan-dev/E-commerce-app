package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Wishlist;

public interface WishlistService {

    Wishlist createWishlist(UserDto user);

    Wishlist getWishlistByUserId(UserDto user);

    Wishlist addProductToWishList(UserDto user, ProductDto product);
}
