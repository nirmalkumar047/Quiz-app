# 🧠 Quiz App — Spring Boot + React + MySQL

A full-stack quiz application where **teachers can create quizzes** and **students can join using unique quiz codes**.  
Built using **Spring Boot (Backend)**, **React (Frontend)**, and **MySQL (Database)**.

---

## 🚀 Features

### 👩‍🏫 For Teachers:
- Register / Login as a teacher  
- Create new quizzes with title, category, and multiple questions  
- Automatically generate unique **quiz codes**  
- View all created quizzes  

### 👨‍🎓 For Students:
- Enter quiz code to join  
- Attempt quiz questions one by one  
- Submit answers and view score immediately  
- Get total marks and performance summary  

---

## 🧩 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React.js (Vite) |
| **Backend** | Spring Boot (Java 17) |
| **Database** | MySQL |
| **Build Tools** | Maven |
| **ORM** | Hibernate / JPA |
| **Security** | Spring Security (JWT ready structure) |
| **API Format** | RESTful JSON APIs |

---

## 🏗️ Project Architecture

React (Frontend)
↓ REST API calls via Axios
Spring Boot (Backend)
↓
Spring Data JPA → MySQL Database

> Teachers and Students interact through separate UIs, both connected to the same REST backend.

---

## ⚙️ Installation & Setup

### 🧠 1. Clone the Repository
```bash
git clone https://github.com/your-username/quiz-app.git
cd quiz-app


⚡ 2. Backend Setup (Spring Boot)

mvn spring-boot:run




🧠 Sample JSON for Quiz Upload (Teacher)
{
  "title": "Programming Quiz",
  "category": "Computer Science",
  "questions": [
    {
      "text": "Which language is used for Android development?",
      "optionA": "Kotlin",
      "optionB": "Swift",
      "optionC": "Python",
      "optionD": "Ruby",
      "correctOption": "A"
    },
    {
      "text": "Which keyword is used to inherit a class in Java?",
      "optionA": "this",
      "optionB": "super",
      "optionC": "extends",
      "optionD": "implements",
      "correctOption": "C"
    }
  ]
}
