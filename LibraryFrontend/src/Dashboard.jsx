import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import './Dashboard.css'
const Dashboard = () => {
  const bookShow = useSelector((store) => store.bookReducer)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [availability, setAvailability] = useState('')
  const [sortBy, setSortBy] = useState('')

  const filteredBooks = bookShow
    .filter((book) =>
      book.book.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
    )
    .filter((book) => (category ? book.category === category : true))
    .filter((book) =>
      availability === 'Available' ? book.available === true :
      availability === 'Unavailable' ? book.available === false : true
    )
    .sort((a, b) => {
      if (sortBy === 'Author Name') return a.author.localeCompare(b.author)
      if (sortBy === 'Book Name') return a.book.localeCompare(b.book)
      return 0
    })

  const resetFilters = () => {
    setSearch('')
    setAvailability('')
    setCategory('')
    setSortBy('')
  }

  return (
    <div className="dashboard-container">
      <h1>Library Dashboard</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title or author"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Classic">Classic</option>
          <option value="Fiction">Fiction</option>
          <option value="Science Fiction">Science Fiction</option>
          <option value="History">History</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Romance">Romance</option>
          <option value="Motivation">Motivation</option>
        </select>
        <select value={availability} onChange={(e) => setAvailability(e.target.value)}>
          <option value="">All Availabilities</option>
          <option value="Available">Available</option>
          <option value="Unavailable">Unavailable</option>
        </select>
      </div>

      <div className="sort-reset">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="Author Name">Author Name</option>
          <option value="Book Name">Book Name</option>
        </select>
        <button onClick={resetFilters}>Reset Filters</button>
      </div>

      <div className="book-list">
        {filteredBooks.map((i, index) => (
          <div key={index} className="book-card">
            <img src={i.img} alt={i.book} />
            <li>{i.book}</li>
            <p>{i.author}</p>
            <p>{i.category}</p>
          </div> 
        ))}
      </div>
      
    </div>
  )
}

export default Dashboard
