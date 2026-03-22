import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import Action from './Action-creator/Action';
import { useNavigate } from 'react-router-dom';
import './ManageBook.css'

const ManageBook = () => {
  const[name,setName] = useState('');
  const[libEmail,setLibEmail] = useState('');
  const[libPassword,setLibPassword] = useState('');
  const acc = useSelector((store)=>store.infoLogReducer.data)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const manageAccount = (e) =>{
    e.preventDefault();
    if(!name || !libEmail || !libPassword){
      return alert("Fill the credential");
    }
    fetch("http://localhost:5999/manageAccount",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        managerName:name,
        managerEmail:libEmail,
        managerPassword:libPassword
      })
    })
    .then(res=>res.json())
    .then(data=>{
      if(data.message === "Manager Account" && data.managerUser){
        dispatch(Action.ManageAccount(data.managerUser));
        navigate('/Management');
      }else{
        alert('Invalid credentials')
      }
    })
    .catch(err=>{
      console.error(err);
      alert("Server Error");
    })
    setName('');
    setLibEmail('');
    setLibPassword('');
  }
  return (
    <div className='manage-wrapper'>
      <div className='manage-container'>
        <h1>Management Account Id</h1>
        <input type="text" placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)}/>
        <input type="email" placeholder='Email' value={libEmail} onChange={(e)=>setLibEmail(e.target.value)}/>
        <input type="password" placeholder='Password' value={libPassword} onChange={(e)=>setLibPassword(e.target.value)}/>
        <button onClick={manageAccount}>Log In</button>
      </div>
    </div>
  )
}

export default ManageBook