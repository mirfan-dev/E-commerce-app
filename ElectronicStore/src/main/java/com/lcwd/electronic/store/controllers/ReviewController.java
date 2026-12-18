package com.lcwd.electronic.store.controllers;

import com.lcwd.electronic.store.dtos.ApiResponse;
import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Review;
import com.lcwd.electronic.store.request.CreateReviewRequest;
import com.lcwd.electronic.store.services.ProductService;
import com.lcwd.electronic.store.services.ReviewService;
import com.lcwd.electronic.store.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/review")
public class ReviewController {

    private final ReviewService reviewService;
    private final UserService userService;
    private final ProductService productService;


    @GetMapping("/{productId}")
    public ResponseEntity<List<Review>> getReviewByProductId(
            @PathVariable String productId
    ){
        List<Review> reviews=reviewService.getReviewByProductId(productId);
        return new ResponseEntity<>(reviews, HttpStatus.OK);
    }

    @PostMapping("/product/{productId}")
    public ResponseEntity<Review> writeReview(
            @RequestBody CreateReviewRequest request,
            @PathVariable String productId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {

        UserDto user=userService.findUserByJwtToken(jwt);
        ProductDto product=productService.get(productId);

        Review review=reviewService.createReview(request,user,product);

        return new ResponseEntity<>(review,HttpStatus.OK);
    }

    @PatchMapping("/{reviewId}")
    public ResponseEntity<Review> updateReview(
            @RequestBody CreateReviewRequest request,
            @PathVariable String reviewId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);
        Review review = reviewService.updateReview(
                reviewId,
                request,
                user.getUserId()
        );
        return new ResponseEntity<>(review,HttpStatus.OK);

    }
    @DeleteMapping("/{reviewId}")
    public ResponseEntity<ApiResponse> deleteReview(
            @PathVariable String reviewId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);
        reviewService.deleteReview(reviewId,user.getUserId());
        ApiResponse response=new ApiResponse();
        return new ResponseEntity<>(response,HttpStatus.OK);
    }


}
