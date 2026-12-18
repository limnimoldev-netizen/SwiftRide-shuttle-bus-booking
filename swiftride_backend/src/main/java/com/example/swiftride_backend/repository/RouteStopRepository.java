package com.example.swiftride_backend.repository;

import com.example.swiftride_backend.model.RouteStop;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;


public interface RouteStopRepository
        extends JpaRepository<RouteStop, Long> {

    List<RouteStop> findByRouteIdOrderByStopOrderAsc(Long routeId);
}