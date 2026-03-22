import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Action from './Action-creator/Action';
import { useNavigate } from 'react-router-dom';
import './BorrowReturn.css'

const BorrowReturn = () => {
    const bookShow = useSelector((store)=>store.bookReducer)
    const dispatch = useDispatch();
    const navigate = useNavigate();
  return (
    <div>
        <h2 style={{ color: 'white', textAlign: 'center' }}>Available</h2>
        <div className="book-list">
        {bookShow.filter(book => book.available).length === 0 ? (
            <p style={{ color: 'white', textAlign: 'center' }}>No Available books.</p>
        ) : (
            bookShow
            .filter(book => book.available)
            .map((i, index) => (
                <div key={`available-${index}`} className="book-card">
                {i.img && <img src={i.img} alt={i.book} />}
                <li>{i.book}</li>
                <p>{i.author}</p>
                <p>{i.category}</p>
                <button
                    onClick={() => {
                    dispatch(Action.borrowBook(i));
                    navigate('./borrow');
                    }}
                >
                    Borrow
                </button>
                </div>
            ))
        )}
        </div>
        <h2 style={{ color: 'white', textAlign: 'center' }}>Unavailable</h2>
        <div className="book-list">
        {bookShow.filter(book => !book.available).length === 0 ? (
            <p style={{ color: 'white', textAlign: 'center' }}>No Unavailable books.</p>
        ) : (
            bookShow
            .filter(book => !book.available)
            .map((i, index) => (
                <div key={`unavailable-${index}`} className="book-card">
                {i.img && <img src={i.img} alt={i.book} />}
                <li>{i.book}</li>
                <p>{i.author}</p>
                <p>{i.category}</p>
                </div>
            ))
        )}
        </div>

    </div>
  )
}

export default BorrowReturn
