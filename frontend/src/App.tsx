import { useState } from 'react'
import './App.css'
// import Jokes from './components/JokesScreen'
import Homepage from './components/Homepage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './auth/Login'
import SignUp from './auth/SignUp'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Homepage />}>
          </Route>
          <Route path='/Login' element={<Login />}>
          </Route>
          <Route path='/SignUp' element={<SignUp />}>
          </Route>
        </Routes>
      </BrowserRouter>
      {/* <Homepage/> */}
    </>
  )
}

export default App
