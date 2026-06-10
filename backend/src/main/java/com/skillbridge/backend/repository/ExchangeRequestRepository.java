package com.skillbridge.backend.repository;

import com.skillbridge.backend.entity.ExchangeRequest;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExchangeRequestRepository
        extends JpaRepository<ExchangeRequest, Long> {

    List<ExchangeRequest> findByReceiverEmail(String email);

    long countBySenderEmailOrReceiverEmail(
            String senderEmail,
            String receiverEmail
    );
}