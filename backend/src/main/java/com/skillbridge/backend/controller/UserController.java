package com.skillbridge.backend.controller;

import com.skillbridge.backend.entity.User;
import org.springframework.web.bind.annotation.PathVariable;

import com.skillbridge.backend.repository.UserRepository;
import com.skillbridge.backend.repository.SkillPostRepository;
import com.skillbridge.backend.repository.ExchangeRequestRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SkillPostRepository skillPostRepository;

    @Autowired
    private ExchangeRequestRepository exchangeRequestRepository;

    @GetMapping("/me")
    public User getCurrentUser(
            Authentication authentication
    ) {

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow();

        long skillsCount =
                skillPostRepository
                        .countByUserEmail(email);

        long exchangeCount =
                exchangeRequestRepository
                        .countBySenderEmailOrReceiverEmail(
                                email,
                                email
                        );

        user.setSkillsCount(skillsCount);

        user.setExchangeCount(exchangeCount);

        return user;
    }

    @PutMapping("/update")
    public User updateUser(
            Authentication authentication,
            @RequestBody User updatedUser
    ) {

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow();

        user.setName(updatedUser.getName());
        user.setBio(updatedUser.getBio());
        user.setAbout(updatedUser.getAbout());
        user.setLocation(updatedUser.getLocation());
        user.setProfilePhoto(updatedUser.getProfilePhoto());

        return userRepository.save(user);
    }

    @GetMapping("/profile/{email}")
    public User getUserProfile(
            @PathVariable String email
    ) {

        User user = userRepository
                .findByEmail(email)
                .orElseThrow();

        long skillsCount =
                skillPostRepository
                        .countByUserEmail(email);

        long exchangeCount =
                exchangeRequestRepository
                        .countBySenderEmailOrReceiverEmail(
                                email,
                                email
                        );

        user.setSkillsCount(skillsCount);

        user.setExchangeCount(exchangeCount);

        return user;
    }

    @PutMapping("/rate/{email}")
    public User rateUser(
            @PathVariable String email,
            @RequestParam Double rating
    ) {

        User user = userRepository
                .findByEmail(email)
                .orElseThrow();

        double current = user.getRating();

        double updated =
                (current + rating) / 2;

        user.setRating(updated);

        return userRepository.save(user);
    }
}