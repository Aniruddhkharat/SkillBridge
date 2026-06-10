package com.skillbridge.backend.entity;

import jakarta.persistence.*;

import lombok.*;

@Entity
@Table(name = "skill_posts")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class SkillPost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(length = 3000)
    private String description;

    private String category;

    private String userEmail;

    private String userName;

    @Column(columnDefinition = "LONGTEXT")
    private String profilePhoto;

    private Double rating;
}