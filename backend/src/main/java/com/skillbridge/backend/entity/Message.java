package com.skillbridge.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "messages")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long conversationId;

    private String senderEmail;

    private String senderName;

    @Column(length = 5000)
    private String text;

    private LocalDateTime timestamp;

    private Boolean isRead = false;

    private String messageType = "TEXT";
}