package com.example.swiftride_backend.service;

import com.example.swiftride_backend.entity.Payment;
import com.example.swiftride_backend.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;

    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    // READ ALL
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    // READ BY ID
    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Payment not found"));
    }

    // CREATE
    public Payment createPayment(Payment payment) {
        return paymentRepository.save(payment);
    }

    // UPDATE
    public Payment updatePayment(Long id, Payment newPayment) {

        Payment payment = getPaymentById(id);

        payment.setBookingId(newPayment.getBookingId());
        payment.setAmount(newPayment.getAmount());
        payment.setPaymentMethod(newPayment.getPaymentMethod());
        payment.setTransactionReference(
                newPayment.getTransactionReference());
        payment.setPaidAt(newPayment.getPaidAt());
        payment.setStatus(newPayment.getStatus());

        return paymentRepository.save(payment);
    }

    // DELETE
    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }
}   