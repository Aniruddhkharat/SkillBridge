package com.skillbridge.backend.controller;

import com.skillbridge.backend.entity.Notification;

import com.skillbridge.backend.repository.NotificationRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")

public class NotificationController {

    @Autowired
    private NotificationRepository notificationRepository;

    @GetMapping
    public List<Notification> getNotifications(

            Authentication authentication
    ) {

        return notificationRepository
                .findByReceiverEmailOrderByCreatedAtDesc(
                        authentication.getName()
                );
    }

    @GetMapping("/count")
    public Long getUnreadCount(

            Authentication authentication
    ) {

        return notificationRepository
                .countByReceiverEmailAndIsRead(
                        authentication.getName(),
                        false
                );
    }

    @PutMapping("/{id}/read")
    public Notification markAsRead(

            @PathVariable Long id
    ) {

        Notification notification =
                notificationRepository
                        .findById(id)
                        .orElseThrow();

        notification.setIsRead(true);

        return notificationRepository.save(notification);
    }
}