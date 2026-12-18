package com.lcwd.electronic.store.services.impl;


import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Cart;
import com.lcwd.electronic.store.entities.Coupon;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.CartRepository;
import com.lcwd.electronic.store.repositories.CouponRepository;
import com.lcwd.electronic.store.repositories.UserRepository;
import com.lcwd.electronic.store.services.CouponService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CouponServiceImpl implements CouponService {

    private final CouponRepository couponRepository;
    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;


    @Override
    public Cart applyCoupon(String couponCode, double orderValue, UserDto user1) throws Exception {

        User user= modelMapper.map(user1,User.class);

        Coupon coupon=couponRepository.findByCode(couponCode).get();
        Cart cart=cartRepository.findByUser_UserId(user.getUserId())
                .orElseThrow(()->new ResourceNotFoundException("Cart not found with this userId "+user.getUserId()));

        if(coupon==null){
            throw new Exception("Coupon not valid");
        }
        if(user.getUsedCoupan().contains(coupon)){
            throw new Exception("Coupon all ready used");
        }
        if (orderValue < coupon.getMinimumOrderValue()) {
            throw new Exception("Order value is less than the minimum required to apply this coupon. "+coupon.getMinimumOrderValue());
        }
        if(coupon.isActive() &&
                LocalDate.now().isAfter(coupon.getValidityStartDate())&&
                LocalDate.now().isBefore(coupon.getValidityEndDate())){
            user.getUsedCoupan().add(coupon);
            userRepository.save(user);

            double discountPrice= (cart.getTotalSellingPrice()*coupon.getDiscountPercentage())/100;
            cart.setTotalSellingPrice(cart.getTotalSellingPrice()-discountPrice);
            cart.setCoupanCode(couponCode);
            cartRepository.save(cart);
            return cart;
        }

        throw new Exception("Coupon not valid");
    }

    @Override
    public Cart removeCoupon(String couponCode,UserDto user1) throws Exception {

        User user= modelMapper.map(user1,User.class);

        Coupon coupon=couponRepository.findByCode(couponCode).get();

        if(coupon==null){
            throw new Exception("Coupon not valid");
        }
        Cart cart=cartRepository.findByUser_UserId(user.getUserId())
                .orElseThrow(()->new ResourceNotFoundException("Cart not found with this userId "+user.getUserId()));
        double discountPrice= (cart.getTotalSellingPrice()*coupon.getDiscountPercentage())/100;
        cart.setTotalSellingPrice(cart.getTotalSellingPrice()+discountPrice);
        cart.setCoupanCode(null);

        return cartRepository.save(cart);
    }

    @Override
    public Coupon findCouponById(String couponId)  {
        return couponRepository.findById(couponId)
                .orElseThrow(() ->new ResourceNotFoundException("Coupon not found with given id "+couponId));
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public Coupon createCoupon(Coupon coupon) {

        coupon.setId(UUID.randomUUID().toString());
        return couponRepository.save(coupon);
    }

    @Override
    public List<Coupon> findAllCoupon() {
        return couponRepository.findAll();
    }

    @Override
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteCoupon(String couponId)  {

        findCouponById(couponId);
        couponRepository.deleteById(couponId);

    }
}
