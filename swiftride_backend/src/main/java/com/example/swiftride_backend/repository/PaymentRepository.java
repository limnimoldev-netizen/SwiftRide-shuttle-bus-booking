package com.example.swiftride_backend.repository;

import org.springframework.stereotype.Repository;
import com.example.swiftride_backend.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
}