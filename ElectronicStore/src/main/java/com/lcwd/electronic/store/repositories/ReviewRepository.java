package com.lcwd.electronic.store.repositories;

import com.lcwd.electronic.store.entities.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review,String> {

    List<Review> findByProductId(String productId);
}
