package com.lcwd.electronic.store.repositories;

import com.lcwd.electronic.store.entities.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface WishlistRepository extends JpaRepository<Wishlist,String> {

    Optional<Wishlist> findByUser_UserId(String userId);
}
