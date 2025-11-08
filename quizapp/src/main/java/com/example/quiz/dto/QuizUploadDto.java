package com.example.quiz.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuizUploadDto {
    private String title;
    private String category;
    private Long teacherId;
    private List<QuestionDto> questions;
}
