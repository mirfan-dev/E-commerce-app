package com.lcwd.electronic.store.controllers;

import com.lcwd.electronic.store.dtos.ApiResponse;
import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Cart;
import com.lcwd.electronic.store.entities.CartItem;
import com.lcwd.electronic.store.request.AddItemRequest;
import com.lcwd.electronic.store.services.CartItemService;
import com.lcwd.electronic.store.services.CartService;

import com.lcwd.electronic.store.services.ProductService;
import com.lcwd.electronic.store.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequiredArgsConstructor
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;
    private final CartItemService cartItemService;
    private final UserService userService;
    private final ProductService productService;

    @GetMapping
    public ResponseEntity<Cart> findUserCart(
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);

        Cart cart = cartService.findUserCart(user);
        return new ResponseEntity<>(cart, HttpStatus.OK);
    }

    @PutMapping("/add")
    public ResponseEntity<CartItem> addItemToCart(@RequestBody AddItemRequest request,
                                                  @RequestHeader("Authorization") String jwt) throws Exception {
        UserDto user= userService.findUserByJwtToken(jwt);
        ProductDto product =productService.get(request.getProductId());

        CartItem item = cartService.addCartItem(
                user,
                product,
                request.getSizes(),
                request.getQuantity()
        );

        ApiResponse response = new ApiResponse();
        response.setData("Item Added to Cart Successfully");

        return new ResponseEntity<>(item,HttpStatus.ACCEPTED);


    }

    @DeleteMapping("{cartItemId}")
    public ResponseEntity<ApiResponse> deleteCartItem(
            @PathVariable String cartItemId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user = userService.findUserByJwtToken(jwt);
        cartItemService.removeCartItem(user.getUserId(),cartItemId);
        ApiResponse response = new ApiResponse();
        response.setData("Item Remove from cart");
        return new ResponseEntity<>(response,HttpStatus.ACCEPTED);
    }

    @PutMapping("/item/{cartItemId}")
    public ResponseEntity<CartItem> updateCartItem(
            @PathVariable String cartItemId,
            @RequestBody CartItem cartItem,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user = userService.findUserByJwtToken(jwt);
        CartItem updateCartItem= null;

        if (cartItem.getQuantity()>0){
            updateCartItem = cartItemService.updateCartItem(
                    user.getUserId(),
                    cartItemId,
                    cartItem);
        }
        return new ResponseEntity<>(updateCartItem,HttpStatus.ACCEPTED);
    }

}
