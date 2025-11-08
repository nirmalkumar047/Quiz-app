import React, {useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function StudentLogin(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [code,setCode]=useState('');
  const navigate = useNavigate();

  async function handleRegister(){
    try{
      const res = await api.post('/auth/register', { name, email, password, role:"STUDENT" });
      alert('Registered. Your id: ' + res.data.id);
    }catch(e){ alert('Error: ' + e?.response?.data || e.message) }
  }

  async function handleLogin(){
    try{
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      alert('Logged in');
    }catch(e){ alert('Login failed') }
  }

  function goToCode(){
    if(!code) return alert('Enter code');
    navigate(`/quiz/${code}`);
  }

  return (
    <div style={{padding:20}} className='login' id='login'>
      <h2 >Student</h2>
      <div>
        <button style={{ position: 'absolute', top: 10, right: 10 }} onClick={() => navigate(-1)}>Go Back</button>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /><br/>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
        <button className='login-actions' id='login-actions' onClick={handleRegister}>Register</button>
        <button  className='login-actions'  id='login-actions'  onClick={handleLogin}>Login</button>
      </div>

      <div style={{marginTop:20}}>
        <h4>Or enter exam code</h4>
        <input placeholder="Exam code" value={code} onChange={e=>setCode(e.target.value)} />
        <button onClick={goToCode}>Start Quiz</button>
      </div>
    </div>
  )
}
