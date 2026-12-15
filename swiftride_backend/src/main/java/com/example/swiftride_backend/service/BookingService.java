package com.example.swiftride_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.swiftride_backend.model.Booking;
import com.example.swiftride_backend.repository.BookingRepository;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;

    public BookingService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // Get all bookings
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // Create a new booking
    public Booking createBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    // Update a booking
    public Booking updateBooking(Long id, Booking bookingDetails) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Booking not found with id " + id));

        booking.setUserId(bookingDetails.getUserId());
        booking.setTripId(bookingDetails.getTripId());
        booking.setBookingReference(bookingDetails.getBookingReference());
        booking.setBookingSource(bookingDetails.getBookingSource());
        booking.setBookingDate(bookingDetails.getBookingDate());
        booking.setTotalPrice(bookingDetails.getTotalPrice());
        booking.setStatus(bookingDetails.getStatus());

        return bookingRepository.save(booking);
    }

    // Delete a booking
    public void deleteBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Booking not found with id " + id));

        bookingRepository.delete(booking);
    }
}