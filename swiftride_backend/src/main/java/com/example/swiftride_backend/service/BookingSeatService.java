package com.example.swiftride_backend.service;

import com.example.swiftride_backend.model.BookingSeat;
import com.example.swiftride_backend.repository.BookingSeatRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingSeatService {

    private final BookingSeatRepository repository;

    public BookingSeatService(BookingSeatRepository repository) {
        this.repository = repository;
    }

    public List<BookingSeat> getAllBookingSeats() {
        return repository.findAll();
    }

    public BookingSeat getBookingSeatById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking seat not found: " + id));
    }

    public BookingSeat createBookingSeat(BookingSeat seat) {
        return repository.save(seat);
    }

    public BookingSeat updateBookingSeat(Long id, BookingSeat updatedSeat) {
        BookingSeat existing = getBookingSeatById(id);
        existing.setBookingId(updatedSeat.getBookingId());
        existing.setSeatNumber(updatedSeat.getSeatNumber());
        existing.setStatus(updatedSeat.getStatus());
        return repository.save(existing);
    }

    public void deleteBookingSeat(Long id) {
        repository.delete(getBookingSeatById(id));
    }
}
