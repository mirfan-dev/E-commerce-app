package com.lcwd.electronic.store.repositories;

import com.lcwd.electronic.store.entities.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CouponRepository extends JpaRepository<Coupon,String> {

    Optional<Coupon> findByCode(String code);
}
