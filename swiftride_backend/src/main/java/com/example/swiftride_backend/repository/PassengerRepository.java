
package com.example.swiftride_backend.repository;

import com.example.swiftride_backend.model.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;



public interface PassengerRepository
        extends JpaRepository<Passenger, Long> {
}
