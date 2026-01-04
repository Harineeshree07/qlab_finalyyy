import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as auth from '../services/auth';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const authCtx = useAuth() || {};
  const { setUser } = authCtx;

  const handle = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const data = await auth.login({ email, password });
      if (setUser) setUser(data.user || null);
      navigate('/');
    } catch (err) {
      setError(err?.error || 'Login failed');
    }
  };

  return (
    <div className="view-fade auth-page">
      <h1>Login</h1>
      <form onSubmit={handle} className="auth-form">
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        {error && <div className="error">{error}</div>}
        <button className="primary-btn" type="submit">Sign in</button>
      </form>
    </div>
  );
};

export default Login;