import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Login from './Login';
import Signup from './Signup';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login, signup, isLoading, error, setError } = useAuth();

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError(null); // Clear any existing errors
  };

  const handleLogin = async (credentials) => {
    const result = await login(credentials);
    if (result.success) {
      console.log('Login successful');
      // You can redirect or update UI here
    }
  };

  const handleSignup = async (userData) => {
    const result = await signup(userData);
    if (result.success) {
      console.log('Signup successful');
      // You can redirect or update UI here
    }
  };

  return (
    <div className="auth-wrapper">
      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="close-error">×</button>
        </div>
      )}
      
      {isLogin ? (
        <Login onToggleMode={toggleMode} onLogin={handleLogin} />
      ) : (
        <Signup onToggleMode={toggleMode} onSignup={handleSignup} />
      )}
      
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
        </div>
      )}
    </div>
  );
};

export default Auth;

