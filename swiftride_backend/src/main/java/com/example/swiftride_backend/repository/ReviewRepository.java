package com.example.swiftride_backend.repository;

import org.springframework.stereotype.Repository;
import com.example.swiftride_backend.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface ReviewRepository
        extends JpaRepository<Review, Long> {

}