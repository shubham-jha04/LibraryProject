import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Action from './Action-creator/Action';
import './LogIn.css';

const LogIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogIn = (e) => {
    e.preventDefault();

    fetch("http://localhost:5999/LogIn",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({email,password})
    })
    .then(res=>res.json())
    .then(data=>{
      if(data.message === "Login Successfully" && data.user){
        dispatch(Action.LogInAction(data.user));
        navigate('/home');
      }else{
        alert(data.message);
      }
    })
    .catch(err=>{
      console.error(err);
      alert("Server Error");
    })
    setEmail('');
    setPassword('');
  };

  return (
    <div className="container">
      <div className="video-section">
        <video className="video" autoPlay loop >
          <source
            src="/invideo-ai-1080 Anime Girl Reading a Book 2025-07-25.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay">
          <h2>Find Your Quiet Space</h2>
          <p>
            Discover a peaceful sanctuary where knowledge meets tranquility.
            Your journey into learning begins here.
          </p>
        </div>
      </div>

      <div className="form-section">
        <div className="form-card">
          <h2>Log In</h2>
          <p className="subtext">Access your account and pick up where you left off</p>

          <form onSubmit={handleLogIn} className="form">
              <input
                id="login-email"
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                id="login-password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            <button
              type="submit"
              disabled={!email || !password}
              className="submit-button"
            >
              Log In
            </button>
          </form>

          <p className="login-redirect">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="redirect-button"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
