import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LoginPage = () => {
  const { signin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = signin({ email, password });
    if (ok) {
      if (remember) localStorage.setItem('skillbloom_remember', 'true');
      navigate('/');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-page">
      <div className="login-panel">
        <h2>LOGIN</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <span className="icon">✉️</span>
            <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="input-group">
            <span className="icon">🔒</span>
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <label className="remember">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me
          </label>

          {error && <div className="error">{error}</div>}

          <button className="primary">LOGIN</button>

          <div className="social-text">Or login with</div>
          <div className="socials">
            <button type="button" className="social fb">Facebook</button>
            <button type="button" className="social google">Google</button>
          </div>

          <div className="signup-link">Not a member? <button type="button" className="link-like" onClick={() => navigate('/signup')}>Sign up now</button></div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
