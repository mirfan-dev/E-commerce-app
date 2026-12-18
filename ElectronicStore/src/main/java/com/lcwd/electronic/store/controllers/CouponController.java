package com.lcwd.electronic.store.controllers;


import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Cart;
import com.lcwd.electronic.store.entities.Coupon;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.services.CartService;
import com.lcwd.electronic.store.services.CouponService;
import com.lcwd.electronic.store.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/coupons")
@RequiredArgsConstructor
public class CouponController {


    private final CouponService couponService;
    private final UserService userService;
    private final CartService cartService;

    @PostMapping
    public ResponseEntity<Cart> applyCoupon(
            @RequestParam String apply,
            @RequestParam String code,
            @RequestParam double orderValue,
            @RequestHeader("Authorization") String jwt

    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);

        Cart cart;

        if(apply.equals("true")){
            cart=couponService.applyCoupon(code,orderValue,user);
        }else {
            cart=couponService.removeCoupon(code,user);
        }
        return new ResponseEntity<>(cart, HttpStatus.CREATED);
    }

    @PostMapping("/admin/create")
    public ResponseEntity<Coupon> createCoupon(
            @RequestBody Coupon coupon
    ){
        Coupon coupon1=couponService.createCoupon(coupon);
        return new ResponseEntity<>(coupon1,HttpStatus.CREATED);
    }

    @DeleteMapping("/{couponId}")
    public ResponseEntity<?> deleteCoupon(@PathVariable String couponId){
        couponService.deleteCoupon(couponId);
        return ResponseEntity.ok("Coupon deleted successfully");
    }

    @GetMapping
    public ResponseEntity<List<Coupon>> getAllCoupon(){
        List<Coupon> coupons=couponService.findAllCoupon();
        return ResponseEntity.ok(coupons);
    }

}
