package com.skillbridge.backend.controller;

import com.skillbridge.backend.repository.UserRepository;
import com.skillbridge.backend.repository.SkillPostRepository;
import com.skillbridge.backend.repository.ExchangeRequestRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/stats")
public class StatsController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SkillPostRepository skillPostRepository;

    @Autowired
    private ExchangeRequestRepository exchangeRequestRepository;

    @GetMapping
    public Map<String, Object> getStats() {

        Map<String, Object> stats = new HashMap<>();

        stats.put(
                "users",
                userRepository.count()
        );

        stats.put(
                "skills",
                skillPostRepository.count()
        );

        stats.put(
                "requests",
                exchangeRequestRepository.count()
        );

        stats.put(
                "rating",
                4.9
        );

        return stats;
    }
}