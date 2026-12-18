package com.lcwd.electronic.store.controllers;


import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Wishlist;
import com.lcwd.electronic.store.services.ProductService;
import com.lcwd.electronic.store.services.UserService;
import com.lcwd.electronic.store.services.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;
    private final UserService userService;
    private final ProductService productService;


    @GetMapping
    public ResponseEntity<Wishlist> getWishlistByUserId(
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);
        Wishlist wishlist=wishlistService.getWishlistByUserId(user);
        return new ResponseEntity<>(wishlist, HttpStatus.OK);

    }

    @PostMapping("/add-product/{productId}")
    public ResponseEntity<Wishlist> addProductToWishlist(
            @PathVariable String productId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);
        ProductDto product=productService.get(productId);

        Wishlist wishlist=wishlistService.addProductToWishList(user,product);

        return new ResponseEntity<>(wishlist,HttpStatus.CREATED);
    }
}
