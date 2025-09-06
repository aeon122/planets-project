import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../auth';

export default function Register(){
  const [username,setUsername]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState(null);
  const nav = useNavigate();
  const { setUsername: setUserCtx } = useAuth();

  const submit = async e => {
    e.preventDefault();
    setError(null);
    try {
      const r = await API.post('/auth/register', { username, email, password });
      setUserCtx(r.data.user.username);
      nav('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{maxWidth:600, margin:'50px auto', padding:20, border:'1px solid #ddd'}}>
      <h2>Register to Planet Forum</h2>
      <form onSubmit={submit}>
        <div><label>Username</label><br/>
          <input value={username} onChange={e=>setUsername(e.target.value)} required />
        </div>
        <div><label>Email</label><br/>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </div>
        <div><label>Password</label><br/>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </div>
        {error && <div style={{color:'red'}}>{error}</div>}
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
