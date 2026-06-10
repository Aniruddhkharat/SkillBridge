package com.skillbridge.backend.controller;

import com.skillbridge.backend.entity.SkillPost;
import com.skillbridge.backend.entity.User;

import com.skillbridge.backend.repository.SkillPostRepository;
import com.skillbridge.backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")

public class SkillPostController {

    @Autowired
    private SkillPostRepository skillPostRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public List<SkillPost> getAllPosts() {

        return skillPostRepository.findAll();
    }

    @PostMapping
    public SkillPost createPost(
            @RequestBody SkillPost post,
            Authentication authentication
    ) {

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow();

        post.setUserEmail(user.getEmail());

        post.setUserName(user.getName());

        post.setProfilePhoto(user.getProfilePhoto());

        post.setRating(user.getRating());

        return skillPostRepository.save(post);
    }
}