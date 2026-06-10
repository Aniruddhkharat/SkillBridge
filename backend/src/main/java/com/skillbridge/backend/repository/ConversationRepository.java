package com.skillbridge.backend.repository;

import com.skillbridge.backend.entity.Conversation;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ConversationRepository
        extends JpaRepository<Conversation, Long> {

    List<Conversation> findByUser1OrUser2(
            String user1,
            String user2
    );
}