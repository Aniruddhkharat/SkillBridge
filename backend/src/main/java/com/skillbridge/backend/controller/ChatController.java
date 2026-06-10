package com.skillbridge.backend.controller;

import com.skillbridge.backend.entity.Conversation;
import com.skillbridge.backend.entity.Message;
import com.skillbridge.backend.entity.User;

import com.skillbridge.backend.repository.ConversationRepository;
import com.skillbridge.backend.repository.MessageRepository;
import com.skillbridge.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*")
public class ChatController {

    @Autowired
    private ConversationRepository conversationRepository;

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/conversations")
    public List<ConversationDTO> getConversations(
            Authentication authentication
    ) {

        String currentUser =
                authentication.getName();

        List<Conversation> conversations =
                conversationRepository.findAll();

        List<ConversationDTO> result =
                new ArrayList<>();

        for (Conversation conv : conversations) {

            if (!conv.getUser1().equals(currentUser)
                    && !conv.getUser2().equals(currentUser)) {
                continue;
            }

            String otherEmail =
                    conv.getUser1().equals(currentUser)
                            ? conv.getUser2()
                            : conv.getUser1();

            User otherUser =
                    userRepository
                            .findByEmail(otherEmail)
                            .orElse(null);

            ConversationDTO dto =
                    new ConversationDTO();

            dto.setId(conv.getId());

            dto.setLastMessage(
                    conv.getLastMessage()
            );

            dto.setUnreadCount(
                    conv.getUser1().equals(currentUser)
                            ? conv.getUnreadUser1()
                            : conv.getUnreadUser2()
            );

            if (otherUser != null) {

                dto.setOtherUserName(
                        otherUser.getName()
                );

                dto.setOtherUserPhoto(
                        otherUser.getProfilePhoto()
                );

                dto.setOtherUserEmail(
                        otherUser.getEmail()
                );
            }

            result.add(dto);
        }

        return result;
    }

    @GetMapping("/{conversationId}")
    public List<Message> getMessages(
            @PathVariable Long conversationId
    ) {

        return messageRepository
                .findByConversationIdOrderByTimestampAsc(
                        conversationId
                );
    }

    @PostMapping("/{conversationId}")
    public Message sendMessage(
            @PathVariable Long conversationId,
            @RequestBody Message message,
            Authentication authentication
    ) {

        String senderEmail =
                authentication.getName();

        User sender =
                userRepository
                        .findByEmail(senderEmail)
                        .orElse(null);

        message.setConversationId(
                conversationId
        );

        message.setSenderEmail(
                senderEmail
        );

        if (sender != null) {

            message.setSenderName(
                    sender.getName()
            );
        }

        message.setTimestamp(
                LocalDateTime.now()
        );

        message.setIsRead(false);

        Message savedMessage =
                messageRepository.save(message);

        Conversation conversation =
                conversationRepository
                        .findById(conversationId)
                        .orElseThrow();

        conversation.setLastMessage(
                message.getText()
        );

        conversation.setLastMessageSender(
                senderEmail
        );

        conversation.setLastMessageTime(
                LocalDateTime.now()
        );

        if (conversation.getUser1().equals(senderEmail)) {

            conversation.setUnreadUser2(
                    conversation.getUnreadUser2() + 1
            );

        } else {

            conversation.setUnreadUser1(
                    conversation.getUnreadUser1() + 1
            );
        }

        conversationRepository.save(conversation);

        return savedMessage;
    }
}