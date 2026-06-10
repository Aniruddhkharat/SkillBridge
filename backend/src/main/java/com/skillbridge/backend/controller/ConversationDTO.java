package com.skillbridge.backend.controller;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ConversationDTO {

    private Long id;

    private String otherUserName;

    private String otherUserEmail;

    private String otherUserPhoto;

    private String lastMessage;

    private Integer unreadCount;
}