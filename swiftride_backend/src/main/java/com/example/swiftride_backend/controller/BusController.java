
package com.example.swiftride_backend.controller;

import com.example.swiftride_backend.model.Bus;
import com.example.swiftride_backend.service.BusService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/buses")
@CrossOrigin(origins = "http://localhost:300")
public class BusController {

    private final BusService busService;

    public BusController(BusService busService) {
        this.busService = busService;
    }

    // CREATE BUS
    @PostMapping
    public Bus createBus(@RequestBody Bus bus) {
        return busService.createBus(bus);
    }

    // GET ALL BUSES
    @GetMapping
    public List<Bus> getAllBuses() {
        return busService.getAllBuses();
    }

    // GET BUS BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Bus> getBusById(@PathVariable Long id) {

        Bus bus = busService.getBusById(id);

        if (bus == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(bus);
    }

    // UPDATE BUS
    @PutMapping("/{id}")
    public ResponseEntity<Bus> updateBus(
            @PathVariable Long id,
            @RequestBody Bus newBus) {

        Bus updatedBus = busService.updateBus(id, newBus);

        if (updatedBus == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedBus);
    }

    // DELETE BUS
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBus(@PathVariable Long id) {

        busService.deleteBus(id);

        return ResponseEntity.noContent().build();
    }
}
