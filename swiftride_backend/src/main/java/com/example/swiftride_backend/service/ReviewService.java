package com.example.swiftride_backend.service;

import com.example.swiftride_backend.entity.Review;
import com.example.swiftride_backend.repository.ReviewRepository;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    // GET ALL REVIEWS
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    // GET REVIEW BY ID
    public Review getReviewById(Long id) {
        return reviewRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Review not found"
                    ));
    }

    // CREATE REVIEW
    public Review createReview(Review review) {
        return reviewRepository.save(review);
    }

    // UPDATE REVIEW
    public Review updateReview(Long id, Review newReview) {

        Review review = getReviewById(id);

        review.setUserId(newReview.getUserId());
        review.setBookingId(newReview.getBookingId());
        review.setRating(newReview.getRating());
        review.setComment(newReview.getComment());

        return reviewRepository.save(review);
    }

    // DELETE REVIEW
    public void deleteReview(Long id) {
        Review review = getReviewById(id);
        reviewRepository.delete(review);
    }
}