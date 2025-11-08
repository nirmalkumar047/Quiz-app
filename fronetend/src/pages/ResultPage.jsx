import React from 'react';

export default function ResultPage(){
  const r = JSON.parse(localStorage.getItem('lastResult') || 'null');
  if(!r) return <div>No result found</div>;
  const name = r.name || r.username || r.user || 'Friend';
  const score = Number(r.score) || 0;
  const total = Number(r.total) || 0;
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;

  let message;
  if (percent >= 90) message = 'Excellent work';
  else if (percent >= 75) message = 'Great job';
  else if (percent >= 50) message = 'Nice effort';
  else message = 'Keep practicing — you can improve';

  return (
    <div style={{ padding: 20 }}>
      <h2>Results - {r.quizTitle}</h2>
      <div style={{ marginBottom: 8 }}>
        Hi {name}, {message}!
      </div>
      <div>
        Score: {score} / {total} ({percent}%)
      </div>
    </div>
  ) 
}
