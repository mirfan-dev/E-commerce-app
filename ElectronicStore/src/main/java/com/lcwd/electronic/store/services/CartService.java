package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Cart;
import com.lcwd.electronic.store.entities.CartItem;

public interface CartService {


    public CartItem addCartItem(UserDto user, ProductDto product, String size, Integer quantity);

        public Cart findUserCart(UserDto user);

}
