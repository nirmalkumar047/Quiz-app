package com.example.quiz.repo;
import com.example.quiz.model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface QuizRepository extends JpaRepository<Quiz, Long> {
    Optional<Quiz> findByCode(String code);
    boolean existsByCode(String code);
}
