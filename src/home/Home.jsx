import React from 'react'
import Slider from '../components/slider/Slider'
import Tour_Card from '../components/tour_card/Tour_card'
// import { tourPackages } from '../utils/packageData'
import NeedATaxiSection from '../components/taxi/NeedATaxiSection'
import Section from '../components/section/Section'
import Banner from '../components/banner/Banner'
import Trip from '../components/trip/Trip'



const Home = () => {
  return (
    <>
    <Slider/>
    <Banner/>
    <div className='container mx-auto p-4'> 
      <Tour_Card />
      
    </div>
    <NeedATaxiSection/>
    <Trip/>
    
    <Section/>
    </>
  )
}

export default Home
