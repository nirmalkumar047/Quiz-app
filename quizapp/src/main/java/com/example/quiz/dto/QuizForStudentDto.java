package com.example.quiz.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuizForStudentDto {
    private Long id;
    private String title;
    private String category;
    private String code;
    private List<QuestionForStudentDto> questions;
}


