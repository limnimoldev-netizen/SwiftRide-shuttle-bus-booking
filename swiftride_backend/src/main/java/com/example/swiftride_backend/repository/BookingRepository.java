package com.example.swiftride_backend.repository;

import org.springframework.stereotype.Repository;
import com.example.swiftride_backend.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {   //long for the id of the booking entity
    
}


    