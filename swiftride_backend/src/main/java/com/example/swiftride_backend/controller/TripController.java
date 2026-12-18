package com.example.swiftride_backend.controller;

import com.example.swiftride_backend.model.Trip;
import com.example.swiftride_backend.service.TripService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin(origins = "http://localhost:3000")
public class TripController {

    private final TripService tripService;

    public TripController(TripService tripService) {
        this.tripService = tripService;
    }

    // GET ALL TRIPS
    @GetMapping
    public List<Trip> getAllTrips() {
        return tripService.getAllTrips();
    }

    // GET TRIP BY ID
    @GetMapping("/{id}")
    public Trip getTripById(@PathVariable Long id) {
        return tripService.getTripById(id);
    }

    // CREATE TRIP
    @PostMapping
    public Trip createTrip(@RequestBody Trip trip) {
        return tripService.createTrip(trip);
    }

    // UPDATE TRIP
    @PutMapping("/{id}")
    public Trip updateTrip(
            @PathVariable Long id,
            @RequestBody Trip trip) {

        return tripService.updateTrip(id, trip);
    }

    // DELETE TRIP
    @DeleteMapping("/{id}")
    public String deleteTrip(@PathVariable Long id) {

        tripService.deleteTrip(id);

        return "Trip deleted successfully";
    }
}