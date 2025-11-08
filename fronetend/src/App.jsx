import React from 'react'
import { Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="main">
      <h1>Quiz App</h1>
      <p>
        Welcome to the Quiz App! Teachers can create and manage quizzes,
        while students can join using a quiz code.
      </p>
      <div style={{ display: 'flex', gap: 10 }}>
        <Link to="/teacher/login"><button>Teacher Login / Register</button></Link>
        <Link to="/student/login"><button>Student Login / Enter Code</button></Link>
      </div>
    </div>
  )
}
