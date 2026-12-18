package com.example.swiftride_backend.repository;

import com.example.swiftride_backend.model.Bus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BusRepository extends JpaRepository<Bus, Long> {

}