import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Collection from './pages/Collection'
import Contact from './pages/Contact'
import Orders from './pages/Orders'
import Product from './pages/Product'
import PlaceOrder from './pages/PlaceOrder'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Navbar from './components/navbar'
const App = () => {
  return (
    <div className='pa-4 sm:px-[5vw] md:px-[7vw] lg:px[9vw]'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} /> 
        <Route path='/About' element={<About/>} /> 
        <Route path='/Collection' element={<Collection/>} /> 
        <Route path='/Contact' element={<Contact/>} /> 
        <Route path='/Orders' element={<Orders/>} /> 
        <Route path='/Product/:ProductID' element={<Product/>} /> 
        <Route path='/PlaceOrder' element={<PlaceOrder/>} /> 
        <Route path='/Login' element={<Login/>} /> 
        <Route path='/Cart' element={<Cart/>} /> 
    


      </Routes>
      
    </div>
  )
}

export default App
