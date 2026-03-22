import React from 'react';
import { FaEnvelope, FaFacebookF, FaPlaneDeparture, FaSignOutAlt, FaTwitter, FaYoutube } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './NavBar.css'
import Action from './Action-creator/Action';

const NavBar = () => {
  const select = useSelector((store) => store.infoLogReducer.loggedInUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  return (
    <div className="landing">
      <div className="top-bar">
        <div className="contact-info">
          <FaEnvelope className="icon" />
          <span>For Further Inquires : <span>shubhamjha.sj04@gmail.com</span></span>
        </div>
        <div className="social-icons">
          <FaFacebookF />
          <FaTwitter />
          <FaYoutube />
        </div>
      </div>
      <nav className="navbar">
        <div className="logo">
          <FaPlaneDeparture className="icon" />
          <span>Library Management</span>
        </div>
        <ul className="nav-links">
            <li>
                <button className="navbar-link" onClick={() => navigate('/home')}>
                Home
                </button>
            </li>
            <li>
                <button className="navbar-link" onClick={() => navigate('/dashboard')}>
                Dashboard
                </button>
            </li>
            <li>
                <button className="navbar-link" onClick={() => navigate('/manageAccount')}>
                Manage Books
                </button>
            </li>
            <li>
                <button className="navbar-link" onClick={() => navigate('/borrow/return')}>
                Borrow/Return
                </button>
            </li>
            <li>
                <button className="navbar-link" onClick={() => navigate('/history')}>
                History
                </button>
            </li>
        </ul>
        <div className="nav-right">
          <p>{select.email}</p>
          <FaSignOutAlt className="logout-icon" />
          <button className="book-btn" onClick={()=>{dispatch(Action.LogOutAction()),navigate('/')}}>Log Out</button>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
