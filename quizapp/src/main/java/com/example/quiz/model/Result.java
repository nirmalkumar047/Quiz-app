package com.example.quiz.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Result {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne private User student;
    @ManyToOne private Quiz quiz;
    private int score;
    private int totalQuestions;
    private LocalDateTime attemptedAt;
}
