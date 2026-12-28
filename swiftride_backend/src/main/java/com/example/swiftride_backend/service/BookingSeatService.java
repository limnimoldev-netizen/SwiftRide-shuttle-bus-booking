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

    public BookingSeat create(BookingSeat bookingSeat) {
        return repository.save(bookingSeat);
    }

    public List<BookingSeat> getAll() {
        return repository.findAll();
    }

    public BookingSeat getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public BookingSeat update(Long id, BookingSeat details) {
        BookingSeat bookingSeat = repository.findById(id).orElse(null);

        if (bookingSeat == null) {
            return null;
        }

        bookingSeat.setBookingId(details.getBookingId());
        bookingSeat.setSeatId(details.getSeatId());
        bookingSeat.setTripId(details.getTripId());
        bookingSeat.setPassengerId(details.getPassengerId());
        bookingSeat.setPrice(details.getPrice());

        return repository.save(bookingSeat);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}