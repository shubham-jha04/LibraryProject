import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Action from './Action-creator/Action'
import './Borrow.css'
import { useNavigate } from 'react-router-dom'

const Borrow = () => {
  const borrowBook = useSelector((store)=>store.borrowReducer.item)
  const borrowUser = useSelector((store) => store.infoLogReducer.loggedInUser);

  const [book, setBook] = useState(borrowBook.book)
  const [author, setAuthor] = useState(borrowBook.author)
  const [bookImg, setBookImg] = useState(borrowBook.img)
  const today = new Date().toISOString().split('T')[0];
  const [borrowDate, setBorrowDate] = useState(today)
  
  const [submissionDate, setSubmissionDate] = useState('');

  const navigate = useNavigate()

  const handleBorrow = (e) => {
    e.preventDefault()
    if(!book || !author || !borrowDate || !submissionDate){
      return alert('Fill the credential')
    }

    fetch("http://localhost:5999/borrow/return/borrow",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        email:borrowUser.email,
        reading:{
          title:book,
          author:author,
          borrowedDate:new Date(borrowDate),
          submissionDate:new Date(submissionDate)
        }
      })
    })
    .then(res=>res.json())
    .then(data=>{
      if(data.message==="Book borrowed successfully"){
        navigate('/borrow/return')
        setBorrowDate('');
        setSubmissionDate('')
      }else{
        alert("Book is Not Borrowed");
      }
    })
    .catch(err=>{
      console.error(err);
      alert("Server Error");
    })
    
  }

  return (
  <div className="borrow-wrapper">
    <div className="borrow-container">
      <div className="borrow-content">

        <div className="book-image">
          <img src={bookImg} alt={book} />
        </div>

        <div className="borrow-form">
          <div className="form-group">
            <label>Book</label>
            <input type="text" value={book} onChange={(e) => setBook(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Author</label>
            <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Borrow Date</label>
            <input type="date" className='date' value={borrowDate} onChange={(e) => setBorrowDate(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Submission Date</label>
            <input type="date" className='date' value={submissionDate} onChange={(e) => setSubmissionDate(e.target.value)} />
          </div>

          <button className="borrow-btn" onClick={handleBorrow}>Borrow</button>
        </div>
      </div>
    </div>
  </div>


  )
}

export default Borrow
