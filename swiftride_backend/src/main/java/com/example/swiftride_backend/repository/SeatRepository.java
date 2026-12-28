
package com.example.swiftride_backend.repository;

import com.example.swiftride_backend.model.Seat;
import org.springframework.data.jpa.repository.JpaRepository;


import java.util.List;


public interface SeatRepository extends JpaRepository<Seat, Long> {

    // Find seats by bus ID
    List<Seat> findByBusId(Long busId);
}
