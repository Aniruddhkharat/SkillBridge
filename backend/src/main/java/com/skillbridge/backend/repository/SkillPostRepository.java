package com.skillbridge.backend.repository;

import com.skillbridge.backend.entity.SkillPost;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SkillPostRepository
        extends JpaRepository<SkillPost, Long> {

    long countByUserEmail(String email);
}