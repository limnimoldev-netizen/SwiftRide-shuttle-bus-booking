
package com.example.swiftride_backend.controller;

import com.example.swiftride_backend.model.BookingSeat;
import com.example.swiftride_backend.service.BookingSeatService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/booking-seats")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingSeatController {

    private final BookingSeatService service;

    public BookingSeatController(BookingSeatService service) {
        this.service = service;
    }

    // CREATE
    @PostMapping
    public BookingSeat create(@RequestBody BookingSeat bookingSeat) {
        return service.create(bookingSeat);
    }

    // GET ALL
    @GetMapping
    public List<BookingSeat> getAll() {
        return service.getAll();
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<BookingSeat> getById(@PathVariable Long id) {

        BookingSeat result = service.getById(id);

        if (result == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(result);
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<BookingSeat> update(
            @PathVariable Long id,
            @RequestBody BookingSeat bookingSeat) {

        BookingSeat result = service.update(id, bookingSeat);

        if (result == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(result);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.noContent().build();
    }
}
