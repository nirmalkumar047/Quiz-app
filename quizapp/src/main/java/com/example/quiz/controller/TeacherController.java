package com.example.quiz.controller;

import com.example.quiz.dto.QuizUploadDto;
import com.example.quiz.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/teacher")
@RequiredArgsConstructor
public class TeacherController {

    private final QuizService quizService;

    @PostMapping("/upload-quiz")
    public ResponseEntity<?> uploadQuiz(@RequestBody QuizUploadDto dto) {
        return ResponseEntity.ok(quizService.createQuiz(dto));
    }
}
