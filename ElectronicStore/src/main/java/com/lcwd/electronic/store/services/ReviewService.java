package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Product;
import com.lcwd.electronic.store.entities.Review;
import com.lcwd.electronic.store.request.CreateReviewRequest;

import java.util.List;

public interface ReviewService {

    Review createReview(CreateReviewRequest request,
                        UserDto user,
                        ProductDto product);

    List<Review> getReviewByProductId(String productId);

    Review updateReview(String reviewId,CreateReviewRequest request,String userId) ;


    void deleteReview(String reviewId,String userId) ;

    Review findReviewById(String reviewId) ;
}
