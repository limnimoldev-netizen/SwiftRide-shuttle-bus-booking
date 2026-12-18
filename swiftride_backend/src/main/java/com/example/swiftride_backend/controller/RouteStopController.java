
package com.example.swiftride_backend.controller;

import com.example.swiftride_backend.model.RouteStop;
import com.example.swiftride_backend.service.RouteStopService;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/route-stops")
@CrossOrigin(origins = "http://localhost:3000")
public class RouteStopController {

    private final RouteStopService service;

    public RouteStopController(RouteStopService service) {
        this.service = service;
    }

    @GetMapping
    public List<RouteStop> getAllStops() {
        return service.getAllStops();
    }

    @GetMapping("/{id}")
    public RouteStop getStopById(@PathVariable Long id) {
        return service.getStopById(id);
    }

    @GetMapping("/route/{routeId}")
    public List<RouteStop> getStopsByRoute(
            @PathVariable Long routeId) {
        return service.getStopsByRoute(routeId);
    }

    @PostMapping
    public RouteStop createStop(@RequestBody RouteStop routeStop) {
        return service.createStop(routeStop);
    }

    @PutMapping("/{id}")
    public RouteStop updateStop(
            @PathVariable Long id,
            @RequestBody RouteStop routeStop) {
        return service.updateStop(id, routeStop);
    }

    @DeleteMapping("/{id}")
    public String deleteStop(@PathVariable Long id) {
        service.deleteStop(id);
        return "Route stop deleted successfully";
    }
}
