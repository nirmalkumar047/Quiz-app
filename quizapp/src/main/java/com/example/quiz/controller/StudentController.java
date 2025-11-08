package com.example.quiz.controller;

import com.example.quiz.dto.SubmitAnswersDto;
import com.example.quiz.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final QuizService quizService;

    // ✅ FIXED: explicit PathVariable name
    @GetMapping("/quiz/{code}")
    public ResponseEntity<?> getQuiz(@PathVariable("code") String code) {
        System.out.println("Fetching quiz with code: " + code);
        return ResponseEntity.ok(quizService.getQuizForStudent(code));
    }

    // ✅ FIXED: same fix for submit
    @PostMapping("/quiz/{code}/submit")
    public ResponseEntity<?> submitQuiz(@PathVariable("code") String code,
                                        @RequestBody SubmitAnswersDto dto) {
        return ResponseEntity.ok(quizService.submitAnswers(code, dto));
    }
}
