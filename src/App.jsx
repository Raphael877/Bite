import React from 'react'
import Header from './Component/Header.jsx'
import Hero from './Component/Hero.jsx'
import Sponsors from './Component/Sponsors.jsx'
import Use from './Component/Use.jsx'
import Review from './Component/Review.jsx'
import Shop from './Component/Shop.jsx'
import Why from './Component/Why.jsx'
import Best from './Component/Best.jsx'
import Quote from './Component/Quote.jsx'
import Footer from './Component/Footer.jsx'
import './App.css'

const App = () => {
  return (
    <div className='app'>
      <Header />
      <Hero />
      <Sponsors />
      <hr></hr>
      <Use />
      <Review />
      <Shop />
      <Why />
      <Best />
      <Quote />
      <Footer />
    </div>
  )
}

export default App
