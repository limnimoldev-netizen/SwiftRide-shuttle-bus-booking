package com.example.swiftride_backend.repository;

import org.springframework.stereotype.Repository;
import com.example.swiftride_backend.model.Trip;
import org.springframework.data.jpa.repository.JpaRepository;

@Repository     
public interface TripRepository
        extends JpaRepository<Trip, Long> {

}