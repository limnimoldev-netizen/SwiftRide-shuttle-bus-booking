
package com.example.swiftride_backend.service;

import com.example.swiftride_backend.model.RouteStop;
import com.example.swiftride_backend.repository.RouteStopRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RouteStopService {

    private final RouteStopRepository repository;

    public RouteStopService(RouteStopRepository repository) {
        this.repository = repository;
    }

    public List<RouteStop> getAllStops() {
        return repository.findAll();
    }

    public List<RouteStop> getStopsByRoute(Long routeId) {
        return repository.findByRouteIdOrderByStopOrderAsc(routeId);
    }

    public RouteStop getStopById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Route stop not found"));
    }

    public RouteStop createStop(RouteStop routeStop) {
        return repository.save(routeStop);
    }

    public RouteStop updateStop(Long id, RouteStop updatedStop) {

        RouteStop existing = getStopById(id);

        existing.setRouteId(updatedStop.getRouteId());
        existing.setStopName(updatedStop.getStopName());
        existing.setStopOrder(updatedStop.getStopOrder());
        existing.setArrivalOffsetMins(
                updatedStop.getArrivalOffsetMins()
        );

        return repository.save(existing);
    }

    public void deleteStop(Long id) {
        repository.deleteById(id);
    }
}
