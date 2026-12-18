package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Cart;
import com.lcwd.electronic.store.entities.Coupon;
import com.lcwd.electronic.store.entities.User;

import java.util.List;

public interface CouponService {

    Cart applyCoupon(String couponCode, double orderValue, UserDto user) throws Exception;

    Cart removeCoupon(String couponCode,UserDto user) throws Exception;

    Coupon findCouponById(String couponId) ;

    Coupon createCoupon(Coupon coupon);

    List<Coupon> findAllCoupon();

    void deleteCoupon(String couponId) ;
}
