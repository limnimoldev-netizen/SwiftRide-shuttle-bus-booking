package com.example.swiftride_backend.controller;

import com.example.swiftride_backend.model.BookingSeat;
import com.example.swiftride_backend.service.BookingSeatService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/booking-seats")
@CrossOrigin(origins = "*")
public class BookingSeatController {

    private final BookingSeatService service;

    public BookingSeatController(BookingSeatService service) {
        this.service = service;
    }

    @GetMapping
    public List<BookingSeat> getAllBookingSeats() {
        return service.getAllBookingSeats();
    }

    @GetMapping("/{id}")
    public BookingSeat getBookingSeatById(@PathVariable Long id) {
        return service.getBookingSeatById(id);
    }

    @PostMapping
    public BookingSeat createBookingSeat(@RequestBody BookingSeat seat) {
        return service.createBookingSeat(seat);
    }

    @PutMapping("/{id}")
    public BookingSeat updateBookingSeat(@PathVariable Long id, @RequestBody BookingSeat seat) {
        return service.updateBookingSeat(id, seat);
    }

    @DeleteMapping("/{id}")
    public String deleteBookingSeat(@PathVariable Long id) {
        service.deleteBookingSeat(id);
        return "Booking seat deleted successfully";
    }
}
