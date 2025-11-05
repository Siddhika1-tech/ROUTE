import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './home'
import Explore from './explore'
import Book from './book'
import About from './about'
import Contact from './contact'
import Wayfaris from './wayfaris'
import Navbar from './navbar'
export default function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
      <Route path='/' element={<Wayfaris/>}>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/explore' element={<Explore/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/book' element={<Book/>}/>
      </Route>
      </Routes>
    </div>
  )
}
