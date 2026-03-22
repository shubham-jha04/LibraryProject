import React, { useEffect } from 'react'
import SignUp from './SignUp'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import LogIn from './LogIn'
import NavBar from './NavBar'
import Dashboard from './Dashboard'
import BorrowReturn from './BorrowReturn'
import Borrow from './Borrow'
import History from './History'
import Management from './Management'
import ManageBook from './ManageBook'
import AddBook from './AddBook'
import UnavailableBook from './UnavailableBook'
import { useSelector } from 'react-redux'
import Home from './Home'

const AppContent = () => {
  const location = useLocation();
  const loggedInUser = useSelector((store)=>store.infoLogReducer.loggedInUser);

  const hideNavOn = ['/','/LogIn'];
  const shouldShowNav = loggedInUser && !hideNavOn.includes(location.pathname);

  const showBackground = loggedInUser && !hideNavOn.includes(location.pathname);
  const backgroundStyle = showBackground?{
    backgroundImage: "url('/rafael-m-CTNHIGI2WcU-unsplash.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight:'100vh',
    backgroundAttachment:'fixed',
    width: '100%',
  }:{};

  const navigate = useNavigate();

  useEffect(()=>{
    navigate("/",{replace:true});
  },[]);
  return (
    <div style={backgroundStyle}>
      {shouldShowNav && <NavBar/>}
      <Routes>
        <Route path='/' element={<SignUp/>}/>
        <Route path='/LogIn' element={<LogIn/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/borrow/return' element={<BorrowReturn/>}/>
        <Route path='/borrow/return/borrow' element={<Borrow/>}/>
        <Route path='/history' element={<History/>}/>
        <Route path='/manageAccount' element={<ManageBook/>}/>
        <Route path='/management' element={<Management/>}/>
        <Route path='/addBook' element={<AddBook/>}/>
        <Route path='/checkAvailaibility' element={<UnavailableBook/>}/>
        <Route path='*' element={<Navigate to="/" replace/>}/>
      </Routes>
    </div>
  )
}

const App = () => {
  return(
    <BrowserRouter>
      <AppContent/>
    </BrowserRouter>
  )
}
export default App
