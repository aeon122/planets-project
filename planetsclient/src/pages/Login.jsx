import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../auth';

export default function Login(){
  const [username, setUsername] = useState('demo');
  const [password, setPassword] = useState('Purple-Rings!Planet#49281');
  const [error, setError] = useState(null);
  const nav = useNavigate();
  const { setUsername: setUserCtx } = useAuth();

  const submit = async e => {
    e.preventDefault();
    setError(null);
    try {
      const r = await API.post('/auth/login', { username, password });
      setUserCtx(r.data.user.username);
      nav('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{maxWidth:500, margin:'50px auto', padding:20, border:'1px solid #ddd'}}>
      <h2>Planet Forum — Login</h2>
      <form onSubmit={submit} autoComplete="off">
        <div><label>Username</label><br/>
          <input value={username} onChange={e=>setUsername(e.target.value)} required autoComplete="off" />
        </div>
        <div><label>Password</label><br/>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="new-password" />
        </div>
        {error && <div style={{color:'red'}}>{error}</div>}
        <button type="submit">Login</button>
      </form>
      <p>Or <Link to='/register'>Register</Link></p>
    </div>
  );
}
