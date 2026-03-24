import React from 'react'
import Login from './Components/login'
import { Route, Router, Routes } from 'react-router-dom'
import NotFOund from './Components/NotFOund'
import SignUp from './Components/SignUp'
import Home from './pages/Home'

const App = () => {
  return (
    <div>
     <Routes>
      <Route path='/' element={<Login/>}  />
      <Route path='/signup' element={<SignUp/>}  />
      <Route path='/home' element={<Home/>}  />
      <Route path='*' element={<NotFOund/>} />
     </Routes>
    </div>
  )
}

export default App