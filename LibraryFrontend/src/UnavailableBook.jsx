import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Action from './Action-creator/Action';
import { useNavigate } from 'react-router-dom';
import './UnavailableBook.css'
const UnavailableBook = () => {
    const books = useSelector((store)=>store.bookReducer)
    const unavailableBooks = books.filter((book) => !book.available);
    const dispatch = useDispatch();
  return (
    <div className='unavailable-book-list'>
      {unavailableBooks.map((book, index) => (
      <div key={index} className='book-card'>
        <img src={book.img} alt={book.book} />
        <li>{book.book}</li>
        <p>Author: {book.author}</p>
        <p>Category: {book.category}</p>
        <button onClick={() => dispatch(Action.AddAvailable(book))}>
          Make it Available
        </button>
      </div>
        ))}
    </div>
  )
}

export default UnavailableBook
