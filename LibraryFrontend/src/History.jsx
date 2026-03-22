import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import './History.css'

const History = () => {
    const [historyData,setHistoryData] = useState([]);
    const [returnDate,setReturnDate] = useState('');
    const loggedInUser = useSelector((store)=>store.infoLogReducer.loggedInUser)
    useEffect(() => {
      if (!loggedInUser?.email) return;

      fetch(`http://localhost:5999/borrow/return/borrow?email=${encodeURIComponent(loggedInUser.email)}`)
        .then(res => {
          if (!res.ok) throw new Error("Failed to fetch History");
          return res.json();
        })
        .then(data => setHistoryData(data.borrowedBooks || []))
        .catch(err => console.error(err));
    }, [loggedInUser]);

    const filteredHistoryData = [...historyData]
    .sort((a,b)=>{
        if(returnDate==='Submission Date') return new Date(a.submissionDate) - new Date(b.submissionDate);
        if(returnDate==='Borrowed Date') return new Date(a.borrowDate) - new Date(b.borrowDate);
        return 0;
    })
    const formatDate = (dateStr) =>{
      return new Date(dateStr).toISOString().split('T')[0];
    }
  return (
    <div className="history-wrapper">
      <div className="filter-select">
        <select value={returnDate} onChange={(e) => setReturnDate(e.target.value)}>
          <option value="">Sort By</option>
          <option value="Submission Date">Submission Date</option>
          <option value="Borrowed Date">Borrowed Date</option>
        </select>
      </div>
      
      <div className="history-list">
        {filteredHistoryData.map((i, index) => (
          <div className="history-card" key={index}>
            <h3>{i.title}</h3>
            <p><strong>Author:</strong> {i.author}</p>
            <p><strong>Borrowed Date:</strong> {formatDate(i.borrowedDate)}</p>
            <p><strong>Return Date:</strong> {formatDate(i.submissionDate)}</p>
            <p><strong>User:</strong> {loggedInUser.email}</p>
          </div>
        ))}
      </div>
    </div>
      
  )
}

export default History
