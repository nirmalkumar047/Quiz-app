import React, {useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

export default function QuizPage(){
  const { code } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();
  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '30px',
      backgroundColor: '#f9f9f9',
      borderRadius: '10px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    title: {
      color: '#2c3e50',
      textAlign: 'center',
      marginBottom: '30px'
    },
    question: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
    },
    options: {
      marginTop: '15px',
      marginLeft: '20px'
    },
    label: {
      display: 'block',
      padding: '10px 15px',
      margin: '8px 0',
      cursor: 'pointer',
      borderRadius: '5px',
      transition: 'background-color 0.2s',
      ':hover': {
        backgroundColor: '#f0f0f0'
      }
    },
    questionText: {
      fontSize: '16px',
      fontWeight: '500',
      marginBottom: '15px',
      lineHeight: '1.4'
    },
    optionLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    button: {
      backgroundColor: '#3498db',
      color: 'white',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '16px',
      marginTop: '20px',
      display: 'block',
      margin: '20px auto',
      ':hover': {
        backgroundColor: '#2980b9'
      }
    }
  };
  useEffect(()=>{
    async function load(){
      try{
        const res = await api.get(`/student/quiz/${code}`);
        setQuiz(res.data);
      }catch(e){ alert('Quiz not found'); navigate('/'); }
    }
    load();
  }, [code]);

  function onSelect(qid, opt){
    setAnswers(prev => ({ ...prev, [qid]: opt }));
  }

  async function handleSubmit(){
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if(!user) return alert('Please login or register first and store your user in localStorage via Student Login.');
    const answersArr = quiz.questions.map(q => ({ questionId: q.id, selectedOption: answers[q.id] || "" }));
    try{
      const res = await api.post(`/student/quiz/${code}/submit`, { studentId: user.id, answers: answersArr });
      localStorage.setItem('lastResult', JSON.stringify({ ...res.data, quizTitle: quiz.title }));
      navigate('/result');
    }catch(e){ alert('Submit failed: '+e?.response?.data || e.message) }
  }

  if(!quiz) return <div>Loading...</div>;

  return (
    <div style={{padding:20}}>
      <h2>{quiz.title} ({quiz.code})</h2>
      {quiz.questions.map(q => (
        <div key={q.id} style={{marginBottom:12, borderBottom:'1px solid #ddd', paddingBottom:8}}>
          <div><strong>{q.text}</strong></div>
          <div>
            <label><input type="radio" name={q.id} onChange={()=>onSelect(q.id,'A')} checked={answers[q.id]==='A'} /> A. {q.optionA}</label><br/>
            <label><input type="radio" name={q.id} onChange={()=>onSelect(q.id,'B')} checked={answers[q.id]==='B'} /> B. {q.optionB}</label><br/>
            <label><input type="radio" name={q.id} onChange={()=>onSelect(q.id,'C')} checked={answers[q.id]==='C'} /> C. {q.optionC}</label><br/>
            <label><input type="radio" name={q.id} onChange={()=>onSelect(q.id,'D')} checked={answers[q.id]==='D'} /> D. {q.optionD}</label>
          </div>
        </div>
      ))}

      <button onClick={handleSubmit}>Submit Answers</button>
    </div>
  )
}
