import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import bgImage from './assets/dark-bg.png'

const App = () => {
  return (
    <div
      className="bg-contain min-h-screen"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/login' element={<LoginPage />}></Route>
        <Route path='/profile' element={<ProfilePage />}></Route>
      </Routes>
    </div>
  )
}

export default App
