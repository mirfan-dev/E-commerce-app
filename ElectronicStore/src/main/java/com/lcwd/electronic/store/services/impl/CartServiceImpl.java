package com.lcwd.electronic.store.services.impl;


import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Cart;
import com.lcwd.electronic.store.entities.CartItem;
import com.lcwd.electronic.store.entities.Product;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.CartItemRepository;
import com.lcwd.electronic.store.repositories.CartRepository;
import com.lcwd.electronic.store.services.CartService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.UUID;


@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ModelMapper modelMapper;


    @Override
    public CartItem addCartItem(UserDto user1, ProductDto product1, String size, Integer quantity) {

        User user= modelMapper.map(user1,User.class);
        Product product=modelMapper.map(product1,Product.class);
        Cart cart=findUserCart(user1);
        CartItem isPresent= cartItemRepository.findByCartAndProductAndSize(cart,product,size);
        if(isPresent == null){
            CartItem cartItem = new CartItem();
            cartItem.setId(UUID.randomUUID().toString());
            cartItem.setProduct(product);
            cartItem.setQuantity(quantity);
            cartItem.setUserId(user.getUserId());
            cartItem.setSize(size);

            Double totalPrice= quantity * product.getSellingPrice();
            cartItem.setSellingPrice(totalPrice);
            cartItem.setMrpPrice(quantity*product.getSellingPrice());

            cart.getCartItems().add(cartItem);
            cartItem.setCart(cart);

            return cartItemRepository.save(cartItem);
        }
        return isPresent;
    }


    @Override
    public Cart findUserCart(UserDto user1) {

        User user= modelMapper.map(user1,User.class);

        Cart cart=cartRepository.findByUser_UserId(user.getUserId())
                .orElseThrow(()->new ResourceNotFoundException("Cart not found with this userId "+user.getUserId()));
        Double totalPrice=0.0;
        Double totalDiscountedPrice=0.0;
        Integer totalItem=0;

        for (CartItem cartItem: cart.getCartItems()){
            totalPrice=totalPrice+cartItem.getMrpPrice();
            totalDiscountedPrice=totalDiscountedPrice+cartItem.getSellingPrice();
            totalItem=totalItem+cartItem.getQuantity();
        }
        cart.setTotalMrpPrice(totalPrice);
        cart.setTotalSellingPrice(totalDiscountedPrice);
        cart.setTotalItem(totalItem);
        cart.setDiscount(calculateDiscountPercentage(totalPrice,totalDiscountedPrice));
        return cart;
    }

    private Double calculateDiscountPercentage(Double mrpPrice, Double sellingPrice) {

        if(mrpPrice <=0){
            return 0.0;
        }
        Double discount=mrpPrice-sellingPrice;
        Double discountPercentage= (discount/mrpPrice)*100;

        return discountPercentage;
    }
}
