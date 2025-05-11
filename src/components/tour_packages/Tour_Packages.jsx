import React from 'react'
import Trip from '../trip/Trip'
import Tour_card from '../tour_card/Tour_card'

const Tour_Packages = () => {
  return (
    <>
   <div className="container flex flex-col">
  <h1>Our Exciting Tour Packages</h1>
  <div className="intro-text">
    <p>Discover unforgettable journeys with our carefully crafted tour packages. Whether you seek adventure, relaxation, cultural immersion, or exploring vibrant cities, we have an option just for you.</p>
    <p>Browse through our selection and find your next dream vacation. Click "Learn More" to get started!</p>
  </div>
 <Tour_card/>
</div>
<Trip/>
</>

  )
}

export default Tour_Packages
