import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as auth from '../services/auth';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      const res = await auth.register({ email, password, name });
      setMessage(res.verifyUrl ? `Verification URL (dev): ${res.verifyUrl}` : 'Account created; check your email');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setMessage(err?.error || 'Registration failed');
    }
  };

  return (
    <div className="view-fade auth-page">
      <h1>Create account</h1>
      <form onSubmit={handle} className="auth-form">
        <input placeholder="Full name (optional)" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        {message && <div className="message">{message}</div>}
        <button className="primary-btn" type="submit">Create account</button>
      </form>
    </div>
  );
};

export default Register;