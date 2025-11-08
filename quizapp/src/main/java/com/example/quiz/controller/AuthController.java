package com.example.quiz.controller;

import com.example.quiz.model.User;
import com.example.quiz.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService; // Lombok will generate the constructor automatically

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        User saved = authService.register(user);
        saved.setPassword(null);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        User u = authService.login(req.getEmail(), req.getPassword());
        if (u == null)
            return ResponseEntity.status(401).body("Invalid credentials");
        u.setPassword(null);
        return ResponseEntity.ok(u);
    }
}

/* 👇 Simple POJO instead of record (Java 8 compatible) */
class LoginRequest {
    private String email;
    private String password;

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
