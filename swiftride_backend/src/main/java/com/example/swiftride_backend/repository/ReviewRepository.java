package com.example.swiftride_backend.repository;

import com.example.swiftride_backend.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReviewRepository
        extends JpaRepository<Review, Long> {

}