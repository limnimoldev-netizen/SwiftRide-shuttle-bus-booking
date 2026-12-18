package com.example.swiftride_backend.repository;

import com.example.swiftride_backend.model.Trip;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TripRepository
        extends JpaRepository<Trip, Long> {

}