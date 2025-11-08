package com.example.quiz.dto;
import lombok.*;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubmitAnswersDto {
    private Long studentId;
    private List<AnswerDto> answers;
}


