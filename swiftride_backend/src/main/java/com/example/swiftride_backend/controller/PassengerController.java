
package com.example.swiftride_backend.controller;

import com.example.swiftride_backend.model.Passenger;
import com.example.swiftride_backend.service.PassengerService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/passengers")
@CrossOrigin(origins = "*")
public class PassengerController {

    private final PassengerService passengerService;

    public PassengerController(PassengerService passengerService) {
        this.passengerService = passengerService;
    }

    @GetMapping
    public ResponseEntity<List<Passenger>> getAllPassengers() {
        return ResponseEntity.ok(
                passengerService.getAllPassengers()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Passenger> getPassengerById(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                passengerService.getPassengerById(id)
        );
    }

    @PostMapping
    public ResponseEntity<Passenger> createPassenger(
            @RequestBody Passenger passenger) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(passengerService.createPassenger(passenger));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Passenger> updatePassenger(
            @PathVariable Long id,
            @RequestBody Passenger passenger) {
        return ResponseEntity.ok(
                passengerService.updatePassenger(id, passenger)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePassenger(
            @PathVariable Long id) {
        passengerService.deletePassenger(id);
        return ResponseEntity.noContent().build();
    }
}
