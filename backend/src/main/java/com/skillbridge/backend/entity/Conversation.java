package com.skillbridge.backend.entity;

import jakarta.persistence.*;

import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "conversations")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Conversation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String user1;

    private String user2;

    @Column(length = 2000)
    private String lastMessage;

    private String lastMessageSender;

    private LocalDateTime lastMessageTime;

    private Integer unreadUser1 = 0;

    private Integer unreadUser2 = 0;
}