import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Action from './Action-creator/Action';
import './SignUp.css'
const SignUp = () => {
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!newEmail || !newPassword) {
      return alert('Fill it properly');
    }

    fetch("http://localhost:5999/",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        email:newEmail,
        password:newPassword
      })
    })
    .then(res=>res.json())
    .then(data=>{
      if(data.message === "Account Created"){
        alert("SignUp Successfully");
        navigate('/LogIn');
        setNewEmail('');
        setNewPassword('');
      }else{
        alert(data.message);
      }
    })
    .catch(error=>{
      console.error(error);
      alert("Server Error");
    })
  };

  return (
  <div className="container">
    <div className="video-section">
      <video className="video" autoPlay loop >
        <source src="/invideo-ai-1080 Anime Girl Reading a Book 2025-07-25.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="video-overlay">
        <h2>Find Your Quiet Space</h2>
        <p>
          Discover a peaceful sanctuary where knowledge meets tranquility. Your journey into learning begins here.
        </p>
      </div>
    </div>

    <div className="form-section">
      <div className="form-card">
        <h2>Create an Account</h2>
        <p className="subtext">Sign up to begin your learning journey</p>
        <form onSubmit={handleSignUp}>
          <input
            type="email"
            placeholder="Enter email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button type="submit">Sign Up</button>
        </form>
        <p className="login-redirect">
          Already have an account?{' '}
          <button
              type="button"
              onClick={() => navigate('/LogIn')}
              className="redirect-button"
            >
              Log In
            </button>
        </p>
      </div>
    </div>
  </div>

  );
};

export default SignUp;
