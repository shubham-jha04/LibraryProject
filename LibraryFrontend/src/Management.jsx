import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Management.css'
const Management = () => {
    const navigate = useNavigate();
  return (
    <div className='action-section'>
      <div className='action-box'>
        <h1>What you want to change</h1>
        <div className='action-buttons'>
          <button onClick={()=>navigate('/addBook')}>Add Book</button>
          <button onClick={()=>navigate('/checkAvailaibility')}>Unavailable Book</button>
        </div>
      </div>
    </div>
  )
}

export default Management
