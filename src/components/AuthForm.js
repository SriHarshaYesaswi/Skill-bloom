import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const AuthForm = ({ onClose }) => {
  const { signup, signin } = useAuth();
  const [mode, setMode] = useState('signin'); // or 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (mode === 'signup') {
      if (!name || !email || !password) return setError('Please enter name, email and password');
      signup({ name, email, password });
      onClose();
    } else {
      if (!email || !password) return setError('Please enter email and password');
      const ok = signin({ email, password });
      if (ok) onClose(); else setError('Invalid credentials');
    }
  };

  return (
    <div className="auth-modal">
      <div className="auth-panel">
        <button className="close" onClick={onClose}>✕</button>
        <h3>{mode === 'signup' ? 'Create account' : 'Sign in'}</h3>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          )}
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button type="submit">{mode === 'signup' ? 'Sign up' : 'Sign in'}</button>
            <button type="button" onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')}>{mode === 'signup' ? 'Have an account? Sign in' : 'Create account'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthForm;
