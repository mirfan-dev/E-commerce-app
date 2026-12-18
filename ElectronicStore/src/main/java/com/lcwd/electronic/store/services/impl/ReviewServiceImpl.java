package com.lcwd.electronic.store.services.impl;



import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Product;
import com.lcwd.electronic.store.entities.Review;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.ReviewRepository;
import com.lcwd.electronic.store.request.CreateReviewRequest;
import com.lcwd.electronic.store.services.ReviewService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final ModelMapper modelMapper;
    @Override
    public Review createReview(CreateReviewRequest request, UserDto user, ProductDto product1) {

        Product product = modelMapper.map(product1,Product.class);

        Review review=new Review();
        review.setUser(modelMapper.map(user, User.class));
        review.setId(UUID.randomUUID().toString());
        review.setProduct(product);
        review.setReviewText(request.getReviewText());
        review.setRating(request.getReviewRating());
        review.setImages(request.getProductImages());

        product.getReviews().add(review);
        return reviewRepository.save(review);
    }

    @Override
    public List<Review> getReviewByProductId(String productId) {
        return reviewRepository.findByProductId(productId);
    }

    @Override
    public Review updateReview(String reviewId, CreateReviewRequest request, String userId) {

        Review review=findReviewById(reviewId);
        if(review.getUser().getUserId().equals(userId)){
            review.setReviewText(request.getReviewText());
            review.setRating(request.getReviewRating());
            review.setImages(request.getProductImages());
            return reviewRepository.save(review);

        }
        throw new ResourceNotFoundException("You can't update this review");

    }

    @Override
    public void deleteReview(String reviewId, String userId) {

        Review review=findReviewById(reviewId);
        if (review.getUser().getUserId().equals(userId)){
            throw new ResourceNotFoundException("You can't delete this review");
        }
        reviewRepository.delete(review);

    }

    @Override
    public Review findReviewById(String reviewId)  {
        return reviewRepository.findById(reviewId)
                .orElseThrow(()->new ResourceNotFoundException("Review not found with given id "+reviewId));
    }
}
