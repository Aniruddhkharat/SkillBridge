package com.skillbridge.backend.controller;

import com.skillbridge.backend.entity.ExchangeRequest;
import com.skillbridge.backend.entity.Conversation;
import com.skillbridge.backend.entity.Notification;
import com.skillbridge.backend.entity.User;

import com.skillbridge.backend.repository.ExchangeRequestRepository;
import com.skillbridge.backend.repository.ConversationRepository;
import com.skillbridge.backend.repository.NotificationRepository;
import com.skillbridge.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class ExchangeRequestController {

    @Autowired
    private ExchangeRequestRepository requestRepository;

    @Autowired
    private ConversationRepository conversationRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ExchangeRequest createRequest(
            @RequestBody ExchangeRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        request.setSenderEmail(email);

        User sender = userRepository
                .findByEmail(email)
                .orElseThrow();

        request.setSenderName(sender.getName());

        request.setStatus("PENDING");

        Notification notification = new Notification();

        notification.setReceiverEmail(
                request.getReceiverEmail()
        );

        notification.setMessage(
                sender.getName()
                        + " sent you a skill exchange request"
        );

        notification.setCreatedAt(
                LocalDateTime.now()
        );

        notificationRepository.save(notification);

        return requestRepository.save(request);
    }

    @GetMapping
    public List<ExchangeRequest> getMyRequests(
            Authentication authentication
    ) {

        return requestRepository.findByReceiverEmail(
                authentication.getName()
        );
    }

    @PutMapping("/{id}/accept")
    public ExchangeRequest acceptRequest(
            @PathVariable Long id
    ) {

        ExchangeRequest request =
                requestRepository.findById(id)
                        .orElseThrow();

        request.setStatus("ACCEPTED");

        Conversation conversation =
                new Conversation();

        conversation.setUser1(
                request.getSenderEmail()
        );

        conversation.setUser2(
                request.getReceiverEmail()
        );

        conversation.setUnreadUser1(0);
        conversation.setUnreadUser2(0);

        conversationRepository.save(conversation);

        return requestRepository.save(request);
    }

    @PutMapping("/{id}/reject")
    public ExchangeRequest rejectRequest(
            @PathVariable Long id
    ) {

        ExchangeRequest request =
                requestRepository.findById(id)
                        .orElseThrow();

        request.setStatus("REJECTED");

        return requestRepository.save(request);
    }
}