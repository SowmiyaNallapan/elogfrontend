import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { GraduationCap, Eye, EyeOff } from 'lucide-react';
import "../styles/login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggingIn(true);

    setTimeout(() => {
      setIsLoggingIn(false);
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="login-container">
      {/* Header Section */}
      <header className="brand-header">
        <div className="logo-box">
          <GraduationCap size={42} color="white" strokeWidth={2} />
        </div>
        <h1 className="brand-name">EduManage</h1>
        <p className="brand-tagline">School ERP Portal</p>
      </header>

      {/* Main Login Card */}
      <div className="login-card">
        <div className="card-header">
          <h2>Welcome back</h2>
          <p>Enter your credentials to access your account</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>Select Role</label>
            <select className="form-input select-role">
              <option>Administrator</option>
              <option>Teacher</option>
              {/* <option>Student</option> */}
            </select>
          </div>

          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="sample@gmail.com" 
              className="form-input"
              required 
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                className="form-input password-input"
                required 
              />
              <button 
                type="button" 
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className={`submit-btn ${isLoggingIn ? 'loading' : ''}`}
            disabled={isLoggingIn}
          >
            {isLoggingIn ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="demo-credentials">
          <span className="demo-label">Demo Credentials</span>
          <p>Use any <span>email</span> and <span>password</span> with your selected role to login.</p>
        </div>
      </div>

      <footer className="login-footer">
        © 2024 EduManage. All rights reserved.
      </footer>
    </div>
  );
};

export default Login;