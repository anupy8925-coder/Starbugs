
import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './Components/Navbar'
import Footer from './Components/Footer'

import Home from './Pages/Home'
import Menu from './Pages/Menu'
import Rewards from './Pages/Rewards'
import Shop from './Pages/Shop'
import GiftCards from './Pages/GiftCards'
import FindCafe from './Pages/FindCafe'
import SignIn from './Pages/SignIn'
import Join from './Pages/Join'


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/gift-cards" element={<GiftCards />} />
        <Route path="/find-cafe" element={<FindCafe />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/join" element={<Join />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
