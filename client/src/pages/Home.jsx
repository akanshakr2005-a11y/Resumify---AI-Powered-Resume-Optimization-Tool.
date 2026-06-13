import React from 'react'
import Banner from '../components/home/Banner'
import Hero from '../components/home/Hero'
import Features from '../components/home/Featuress'
import Example from '../components/home/Features2'
import FeaturesList from '../components/home/Features3'
import Testimonial from '../components/home/Testimonial'
import CallToAction from '../components/home/CallToAction'
import Footer from '../components/home/Footer'


const Home=()=>{
  return (
    
    <div>
    <Banner />
    <Hero />
    <Features/>
    <Example />
    <FeaturesList />
    <Testimonial />
    <CallToAction/>
    <Footer/>
    </div>
    
  )
}

export default Home