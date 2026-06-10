package com.skillbridge.backend.repository;

import com.skillbridge.backend.entity.Notification;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    List<Notification>
    findByReceiverEmailOrderByCreatedAtDesc(
            String receiverEmail
    );

    Long countByReceiverEmailAndIsRead(
            String receiverEmail,
            Boolean isRead
    );
}