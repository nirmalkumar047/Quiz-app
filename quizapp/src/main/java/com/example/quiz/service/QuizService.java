package com.example.quiz.service;
import com.example.quiz.dto.QuestionForStudentDto;

import com.example.quiz.dto.*;
import com.example.quiz.model.*;
import com.example.quiz.repo.*;

import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.RandomStringUtils;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.example.quiz.dto.AnswerDto;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepo;
    private final QuestionRepository questionRepo;
    private final UserRepository userRepo;
    private final ResultRepository resultRepo;

    public Map<String, Object> createQuiz(QuizUploadDto dto) {
        User teacher = userRepo.findById(dto.getTeacherId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Teacher not found"));

        if (teacher.getRole() != Role.TEACHER) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "User is not a teacher");
        }

        Quiz quiz = Quiz.builder()
                .title(dto.getTitle())
                .category(dto.getCategory())
                .teacher(teacher)
                .createdAt(LocalDateTime.now())
                .build();

        String code = generateUniqueCode();
        quiz.setCode(code);
        quiz = quizRepo.save(quiz);

        final Quiz savedQuiz = quiz; // ✅ fix for lambda

        List<Question> questions = dto.getQuestions().stream().map(qdto -> {
            return Question.builder()
                    .quiz(savedQuiz)
                    .text(qdto.getText())
                    .optionA(qdto.getOptionA())
                    .optionB(qdto.getOptionB())
                    .optionC(qdto.getOptionC())
                    .optionD(qdto.getOptionD())
                    .correctOption(qdto.getCorrectOption())
                    .build();
        }).collect(Collectors.toList());

        questionRepo.saveAll(questions);
        quiz.setQuestions(questions);
        quizRepo.save(quiz);

        Map<String, Object> result = new HashMap<>();
        result.put("quizId", quiz.getId());
        result.put("code", quiz.getCode());
        return result;
    }


    private String generateUniqueCode() {
        String code;
        do {
            code = RandomStringUtils.randomAlphanumeric(6).toUpperCase();
        } while (quizRepo.existsByCode(code));
        return code;
    }

    public QuizForStudentDto getQuizForStudent(String code) {
        Quiz quiz = quizRepo.findByCode(code)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz not found"));

        List<QuestionForStudentDto> qlist = quiz.getQuestions().stream().map(q ->
                new QuestionForStudentDto(q.getId(), q.getText(),
                        q.getOptionA(), q.getOptionB(),
                        q.getOptionC(), q.getOptionD())
        ).collect(Collectors.toList());

        return new QuizForStudentDto(quiz.getId(), quiz.getTitle(), quiz.getCategory(), quiz.getCode(), qlist);
    }

    public Map<String, Object> submitAnswers(String code, SubmitAnswersDto dto) {
        Quiz quiz = quizRepo.findByCode(code)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Quiz not found"));

        User student = userRepo.findById(dto.getStudentId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));

        Map<Long, String> answerMap = new HashMap<>();
        for (AnswerDto a : dto.getAnswers()) {
            answerMap.put(a.getQuestionId(), a.getSelectedOption());
        }

        int score = 0;
        int total = quiz.getQuestions().size();

        for (Question q : quiz.getQuestions()) {
            String given = answerMap.get(q.getId());
            if (given != null && given.equalsIgnoreCase(q.getCorrectOption())) {
                score++;
            }
        }

        Result res = Result.builder()
                .quiz(quiz)
                .student(student)
                .score(score)
                .totalQuestions(total)
                .attemptedAt(LocalDateTime.now())
                .build();

        resultRepo.save(res);

        Map<String, Object> result = new HashMap<>();
        result.put("score", score);
        result.put("total", total);
        return result;
    }
}
