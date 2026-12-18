
package com.example.swiftride_backend.service;

import com.example.swiftride_backend.model.Bus;
import com.example.swiftride_backend.repository.BusRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BusService {

    private final BusRepository busRepository;

    public BusService(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    // CREATE BUS
    public Bus createBus(Bus bus) {
        return busRepository.save(bus);
    }

    // GET ALL BUSES
    public List<Bus> getAllBuses() {
        return busRepository.findAll();
    }

    // GET BUS BY ID
    public Bus getBusById(Long id) {
        return busRepository.findById(id).orElse(null);
    }

    // UPDATE BUS
    public Bus updateBus(Long id, Bus newBus) {

        Bus existingBus = busRepository.findById(id).orElse(null);

        if (existingBus == null) {
            return null;
        }

        existingBus.setBusNumber(newBus.getBusNumber());
        existingBus.setBusName(newBus.getBusName());
        existingBus.setTotalSeats(newBus.getTotalSeats());
        existingBus.setStatus(newBus.getStatus());

        return busRepository.save(existingBus);
    }

    // DELETE BUS
    public void deleteBus(Long id) {
        busRepository.deleteById(id);
    }
}
