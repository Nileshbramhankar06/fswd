import React, { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please fill all fields!');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Welcome! ' + email);
    }, 1500);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="logo">⚡</div>
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        <div className="input-group">
          <span className="icon">📧</span>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <span className="icon">🔒</span>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span className="toggle" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? '🙈' : '👁️'}
          </span>
        </div>

        <div className="forgot">
          <a href="#">Forgot Password?</a>
        </div>

        <button className={`btn ${loading ? 'loading' : ''}`} onClick={handleLogin}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="signup">Don't have an account? <a href="#">Sign Up</a></p>
      </div>
    </div>
  );
}

export default App;