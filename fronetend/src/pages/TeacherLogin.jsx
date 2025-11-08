import React, {useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function TeacherLogin(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const navigate = useNavigate();
  
  async function handleRegister(){
    try{
      const res = await api.post('/auth/register', { name, email, password, role: "TEACHER" });
      alert('Registered. Your id: ' + res.data.id);
    }catch(e){ alert('Error: ' + e?.response?.data || e.message) }
  }

  async function handleLogin(){
    try{
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      navigate('/teacher/dashboard');
    }catch(e){ alert('Login failed') }
  }

  return (
    <div style={{padding:20}} className='login'>
      <h2>Teacher - Register / Login</h2>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /><br/>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button onClick={handleRegister}>Register</button>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
