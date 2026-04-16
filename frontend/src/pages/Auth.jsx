import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api/api';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      let response;
      if (isLogin) {
        response = await authApi.login(email, password);
      } else {
        response = await authApi.signup(name, email, password);
      }
      localStorage.setItem('amazon_user', JSON.stringify(response.data));
      window.location.href = '/'; // Refresh to update app state
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed');
    }
  };

  return (
    <div className="auth-page" style={{ background: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '40px' }}>
      <Link to="/" style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '30px', color: 'black' }}>amazon<span style={{ color: '#f3a847' }}>.in</span></Link>
      
      <div className="auth-card" style={{ border: '1px solid #ddd', padding: '30px', width: '350px', borderRadius: '4px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '400', marginBottom: '20px' }}>{isLogin ? 'Sign-In' : 'Create Account'}</h1>
        
        {error && <div style={{ color: '#c40000', fontSize: '12px', border: '1px solid #c40000', padding: '10px', marginBottom: '15px', borderRadius: '2px' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div style={{ marginBottom: '15px' }}>
              <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Your Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '7px', border: '1px solid #a6a6a6', borderRadius: '3px' }} required />
            </div>
          )}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '7px', border: '1px solid #a6a6a6', borderRadius: '3px' }} required />
          </div>
          <div style={{ marginBottom: '25px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '7px', border: '1px solid #a6a6a6', borderRadius: '3px' }} required />
          </div>
          <button className="btn-primary" style={{ height: '30px', borderRadius: '3px', fontSize: '13px' }}>
            {isLogin ? 'Sign-In' : 'Continue'}
          </button>
        </form>

        <p style={{ fontSize: '12px', marginTop: '20px', lineHeight: '1.5' }}>
          By continuing, you agree to Amazon's <span style={{ color: '#0066c0' }}>Conditions of Use</span> and <span style={{ color: '#0066c0' }}>Privacy Notice</span>.
        </p>

        <hr style={{ border: '0.5px solid #eee', margin: '20px 0' }} />
        
        <p style={{ fontSize: '13px', textAlign: 'center' }}>
          {isLogin ? "New to Amazon?" : "Already have an account?"}
        </p>
        <button 
          onClick={() => setIsLogin(!isLogin)}
          style={{ width: '100%', marginTop: '10px', height: '30px', background: '#e7e9ec', border: '1px solid #adb1b8', borderRadius: '3px', cursor: 'pointer', fontSize: '13px' }}
        >
          {isLogin ? 'Create your Amazon account' : 'Sign-In'}
        </button>
      </div>
    </div>
  );
};

export default Auth;
