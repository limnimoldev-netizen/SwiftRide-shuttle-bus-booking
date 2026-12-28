
package com.example.swiftride_backend.controller;

import com.example.swiftride_backend.model.Seat;
import com.example.swiftride_backend.service.SeatService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seats")
@CrossOrigin(origins = "http://localhost:3000")
public class SeatController {

    private final SeatService seatService;

    public SeatController(SeatService seatService) {
        this.seatService = seatService;
    }

    // GET: Get all seats
    @GetMapping
    public List<Seat> getAllSeats() {
        return seatService.getAllSeats();
    }

    // GET: Get seat by ID
    @GetMapping("/{id}")
    public Seat getSeatById(@PathVariable Long id) {
        return seatService.getSeatById(id);
    }

    // GET: Get seats by bus ID
    @GetMapping("/bus/{busId}")
    public List<Seat> getSeatsByBusId(
            @PathVariable Long busId) {
        return seatService.getSeatsByBusId(busId);
    }

    // POST: Create seat
    @PostMapping
    public Seat createSeat(@RequestBody Seat seat) {
        return seatService.createSeat(seat);
    }

    // PUT: Update seat
    @PutMapping("/{id}")
    public Seat updateSeat(
            @PathVariable Long id,
            @RequestBody Seat seat) {
        return seatService.updateSeat(id, seat);
    }

    // DELETE: Delete seat
    @DeleteMapping("/{id}")
    public String deleteSeat(@PathVariable Long id) {
        seatService.deleteSeat(id);
        return "Seat deleted successfully!";
    }
}
