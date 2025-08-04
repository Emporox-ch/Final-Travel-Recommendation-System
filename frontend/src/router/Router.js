import React from 'react'
import { Route, Routes, Navigate} from 'react-router-dom'
import Home from './../pages/Home';
import Tours from '../pages/Tours';
import TourDetails from './../pages/TourDetails';
import Login from './../pages/Login';
import Register from './../pages/Register';
import SearchResultList from '../pages/SearchResultList';
import Thankyou from '../pages/Thankyou';
import Recommendation from '../pages/Recommendation';
import Admin from '../pages/Admin';
import MyBookings from '../pages/MyBookings';
import AboutPage from "../pages/AboutPage"

const Routers = () => {
  return (
   <Routes>
    <Route path='/' element={<Navigate to ='/home'/>} />
    <Route path='/home' element={<Home/>} />
    <Route path='/tour' element={<Tours/>} />
    <Route path='/tour/:id' element={<TourDetails/>} />
    <Route path='/login' element={<Login/>} />
    <Route path='/register' element={<Register/>} />
    <Route path='/thank-you' element={<Thankyou />} />
    <Route path='/tours/search' element={<SearchResultList/>} />
    <Route path='/Recommendation' element={<Recommendation />} />
    <Route path='/admin' element={<Admin />} />
    <Route path='/my-bookings' element={<MyBookings />} />
    <Route path='/about' element={<AboutPage />} />
   </Routes>
  )
}

export default Routers