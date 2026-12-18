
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

    // CREATE
    public BookingSeat create(BookingSeat bookingSeat) {
        return repository.save(bookingSeat);
    }

    // GET ALL
    public List<BookingSeat> getAll() {
        return repository.findAll();
    }

    // GET BY ID
    public BookingSeat getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // UPDATE
    public BookingSeat update(Long id, BookingSeat newData) {

        BookingSeat existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setBookingId(newData.getBookingId());
        existing.setSeatId(newData.getSeatId());
        existing.setTripId(newData.getTripId());
        existing.setPassengerId(newData.getPassengerId());
        existing.setPrice(newData.getPrice());

        return repository.save(existing);
    }

    // DELETE
    public void delete(Long id) {
        repository.deleteById(id);
    }
}
