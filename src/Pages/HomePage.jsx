import React from 'react'
import NavBar from '../layout/NavBar'
import HeroSection from '../Component/Homepage/HeroSection'
import ProductSection from '../Component/Homepage/ProductSection'
import FeaturedProducts from '../Component/Homepage/FeaturedProducts'
import Footer from '../layout/Footer'
import GammingBanner from '../Component/Homepage/GammingBanner'
import SubscriptionSection from '../Component/Homepage/SubscriptionSection'

const HomePage = () => {
  return (
    < >
      <NavBar/>
      <HeroSection/>
      <ProductSection/>
      <FeaturedProducts/>
      <GammingBanner/>
      <SubscriptionSection/>
      <Footer/>
    </>
  )
}

export default HomePage