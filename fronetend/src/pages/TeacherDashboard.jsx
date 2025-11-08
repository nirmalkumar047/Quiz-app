import React, { useState, useEffect } from 'react';
import api from '../api';

export default function TeacherDashboard() {
  const [jsonText, setJsonText] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user) setTeacherId(user.id);
  }, []);

  async function handleCreate() {
    try {
      const payload = JSON.parse(jsonText);
      payload.teacherId = Number(teacherId);

      // ✅ Correct endpoint path
      const res = await api.post('/teacher/upload-quiz', payload);

      setResult(res.data);
    } catch (e) {
      console.error('Upload error:', e);
      alert('Invalid JSON or error: ' + (e?.response?.data || e.message));
    }
  }

  function handleLogout() {
    localStorage.removeItem('user');
    setTeacherId('');
    setJsonText('');
    setResult(null);
    window.location.href = '/';
  }

  return (
    <div style={{ padding: 20, marginLeft: 100}}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Teacher Dashboard</h2>
        <button onClick={handleLogout} style={{ padding: '6px 12px' }}>Logout</button>
      </div>

      <div style={{ marginTop: 12 }}>
        <label>Your user id: </label>
        <input value={teacherId} onChange={e => setTeacherId(e.target.value)} />
      </div>

      <div style={{ marginTop: 10 }}>
        <textarea
          rows={12}
          cols={80}
          value={jsonText}
          onChange={e => setJsonText(e.target.value)}
          placeholder="Paste quiz JSON (see sample below)"
        ></textarea>
      </div>

      <div style={{ marginTop: 10 }}>
        <button onClick={handleCreate}>Create Quiz & Generate Code</button>
      </div>

      {result && (
        <div style={{ marginTop: 12 }}>
          <h3>Quiz created!</h3>
          <div>QuizId: {result.quizId}</div>
          <div>Code: <b>{result.code}</b></div>
        </div>
      )}

      <div style={{ marginTop: 20 }}>
        <h4>Sample JSON format</h4>
        <pre>
          {JSON.stringify(
            {
              title: "Basic Math Quiz",
              category: "Mathematics",
              questions: [
                {
                  text: "What is 2+2?",
                  optionA: "1",
                  optionB: "4",
                  optionC: "22",
                  optionD: "2",
                  correctOption: "B"
                }
              ]
            },
            null,
            2
          )}
        </pre>
      </div>
    </div>
  );
}
