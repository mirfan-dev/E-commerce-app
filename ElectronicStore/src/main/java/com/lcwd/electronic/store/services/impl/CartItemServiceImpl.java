package com.lcwd.electronic.store.services.impl;

import com.lcwd.electronic.store.entities.CartItem;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.CartItemRepository;
import com.lcwd.electronic.store.services.CartItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CartItemServiceImpl implements CartItemService {

    private final CartItemRepository cartItemRepository;


    @Override
    public CartItem updateCartItem(String userId, String cartItemId, CartItem cartItem) throws Exception {

        CartItem item=findCartItemById(cartItemId);

        User userCartItem= item.getCart().getUser();

        if(userCartItem.getUserId().equals(userId)){
            item.setQuantity(cartItem.getQuantity());
            item.setMrpPrice(item.getQuantity()*item.getProduct().getMrpPrice());
            item.setSellingPrice(item.getQuantity() * item.getProduct().getSellingPrice());
            return cartItemRepository.save(item);
        }

        throw new Exception("You can't update this cartItem");
    }

    @Override
    public void removeCartItem(String userId, String cartItemId) throws Exception {

        CartItem item = findCartItemById(cartItemId);
        User userCartItem = item.getCart().getUser();
        if (userCartItem.getUserId().equals(userId)) {
            cartItemRepository.delete(item);
        } else {
            throw new Exception("You can't delete this item");
        }
    }

    @Override
    public CartItem findCartItemById(String id)  {
        return cartItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CartItem not found with id "+id));
    }
}
