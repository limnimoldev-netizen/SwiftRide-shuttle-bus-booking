
package com.example.swiftride_backend.service;

import com.example.swiftride_backend.model.Seat;
import com.example.swiftride_backend.repository.SeatRepository;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class SeatService {

    private final SeatRepository seatRepository;

    public SeatService(SeatRepository seatRepository) {
        this.seatRepository = seatRepository;
    }

    // Get all seats
    public List<Seat> getAllSeats() {
        return seatRepository.findAll();
    }

    // Get seat by ID
    public Seat getSeatById(Long id) {
        return seatRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Seat not found"));
    }

    // Get seats by bus ID
    public List<Seat> getSeatsByBusId(Long busId) {
        return seatRepository.findByBusId(busId);
    }

    // Create seat
    public Seat createSeat(Seat seat) {
        return seatRepository.save(seat);
    }

    // Update seat
    public Seat updateSeat(Long id, Seat seat) {

        Seat existingSeat = getSeatById(id);

        existingSeat.setBusId(seat.getBusId());
        existingSeat.setSeatNumber(seat.getSeatNumber());
        existingSeat.setSeatType(seat.getSeatType());
        existingSeat.setIsActive(seat.getIsActive());

        return seatRepository.save(existingSeat);
    }

    // Delete seat
    public void deleteSeat(Long id) {

        Seat existingSeat = getSeatById(id);

        seatRepository.delete(existingSeat);
    }
}
