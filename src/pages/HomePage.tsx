import React from 'react'
import HeroSection from '../HomePage/HeroSection'
import Categories from '../HomePage/Categories'
import Navbar from '../components/navbar/Navbar'

const HomePage = () => {
  return (
    <div>
      <Navbar />
        <HeroSection/>
      <Categories/>
    </div>
  )
}

export default HomePage

