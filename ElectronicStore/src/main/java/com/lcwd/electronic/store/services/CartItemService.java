package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.entities.CartItem;

public interface CartItemService {

    CartItem updateCartItem(String userId, String cartItemId, CartItem cartItem) throws Exception;

    void removeCartItem(String userId, String cartItemId) throws Exception;

    CartItem findCartItemById(String id) ;
}
