package com.example.swiftride_backend.service;

import com.example.swiftride_backend.entity.Trip;
import com.example.swiftride_backend.repository.TripRepository;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TripService {

    private final TripRepository tripRepository;

    public TripService(TripRepository tripRepository) {
        this.tripRepository = tripRepository;
    }

    // GET ALL TRIPS
    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }

    // GET TRIP BY ID
    public Trip getTripById(Long id) {
        return tripRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Trip not found"
                    ));
    }

    // CREATE TRIP
    public Trip createTrip(Trip trip) {
        return tripRepository.save(trip);
    }

    // UPDATE TRIP
    public Trip updateTrip(Long id, Trip newTrip) {

        Trip trip = getTripById(id);

        trip.setRouteId(newTrip.getRouteId());
        trip.setBusId(newTrip.getBusId());
        trip.setDepartureTime(newTrip.getDepartureTime());
        trip.setArrivalTime(newTrip.getArrivalTime());
        trip.setPrice(newTrip.getPrice());
        trip.setStatus(newTrip.getStatus());

        return tripRepository.save(trip);
    }

    // DELETE TRIP
    public void deleteTrip(Long id) {

        Trip trip = getTripById(id);

        tripRepository.delete(trip);
    }
}