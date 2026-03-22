import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import Action from './Action-creator/Action';
import './AddBook.css'

const AddBook = () => {
    const[bookName,setBookName] = useState('');
    const[authorName,setAuthorName] = useState('');
    const[bookImage,setBookImage] = useState('');
    const[bookCategory,setBookCategory] = useState('');
    const dispatch = useDispatch();

    const addBook = (e) => {
        e.preventDefault();
        if(!bookName || !bookImage || !bookCategory || !authorName){
          return alert('fill the credential');
        }
        const newBook = {
            book:bookName,
            author:authorName,
            img:bookImage,
            category:bookCategory,
            available:true
        }
        dispatch(Action.AddBookToLib(newBook));
        setBookCategory('');
        setBookImage('');
        setBookName('');
        setAuthorName('');
    }
  return (
    <div className='addBook-wrapper'>
      <div className='addBook-container'>
        <input type="text" placeholder='Book Name' value={bookName} onChange={(e)=>setBookName(e.target.value)}/>
        <input type="text" placeholder='Author Name' value={authorName} onChange={(e)=>setAuthorName(e.target.value)}/>
        <input type="text" placeholder='Book Image URL' value={bookImage} onChange={(e)=>setBookImage(e.target.value)}/>
        <input type="text" placeholder='Category' value={bookCategory} onChange={(e)=>setBookCategory(e.target.value)}/>
        <button onClick={addBook}>Add Book to Library</button>
      </div>
    </div>
  )
}

export default AddBook
