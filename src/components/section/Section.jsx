import React from 'react'
import { PhoneCall } from 'lucide-react';
import './Section.css'; // Import your CSS file for styling



const Section = () => {
  return (
<div className="bg-gray-700 flex items-center justify-center min-h-screen p-4   ">
<div className="container mx-auto max-w-5xl p-8 md:p-12 bg-gray-800 rounded-xl shadow-2xl text-white flex flex-col">
  <div className="text-center md:text-left mb-10">
    <p className="text-red-500 font-semibold text-sm uppercase tracking-wider mb-2">ARE YOU READY TO TRAVEL</p>
    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-500 mb-4 leading-tight">
      Choose Our Tour Types<br className="hidden md:block" /> &amp; Enjoy Now
    </h1>
    <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto md:mx-0 mb-8">
      Are you prepared to embark on an unforgettable journey, ready to explore new horizons,
      experience diverse cultures, savor breathtaking landscapes, and create cherished memories that
      will last a lifetime? The world awaits your discovery!
    </p>
    <a href="tel:+919983078901" className="btn-custom-green inline-flex items-center bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg text-lg shadow-md">
      <span className="mr-3">📞</span> +91-9983078901
    </a>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
    <div className="tour-card bg-gray-700 p-6 rounded-xl shadow-lg flex flex-col items-center text-center transition-all duration-300 ease-in-out">
      <div className="emoji-icon text-orange-400 mb-4">
        🐘
      </div>
      <h3 className="text-xl font-semibold text-white mb-1">Wildlife</h3>
      <p className="text-gray-400 text-sm">Explore diverse fauna.</p>
    </div>
    <div className="tour-card bg-gray-700 p-6 rounded-xl shadow-lg flex flex-col items-center text-center transition-all duration-300 ease-in-out">
      <div className="emoji-icon text-orange-400 mb-4">
        🪂
      </div>
      <h3 className="text-xl font-semibold text-white mb-1">Paragliding Tours</h3>
      <p className="text-gray-400 text-sm">Soar through the skies.</p>
    </div>
    <div className="tour-card bg-gray-700 p-6 rounded-xl shadow-lg flex flex-col items-center text-center transition-all duration-300 ease-in-out">
      <div className="emoji-icon text-orange-400 mb-4">
        🥾
      </div>
      <h3 className="text-xl font-semibold text-white mb-1">Adventure Tours</h3>
      <p className="text-gray-400 text-sm">Thrilling experiences await.</p>
    </div>
    <div className="tour-card bg-gray-700 p-6 rounded-xl shadow-lg flex flex-col items-center text-center transition-all duration-300 ease-in-out">
      <div className="emoji-icon text-orange-400 mb-4">
        🪁
      </div>
      <h3 className="text-xl font-semibold text-white mb-1">Hang Gliding Tours</h3>
      <p className="text-gray-400 text-sm">Ride the wind currents.</p>
    </div>
  </div>
</div>

</div>

  )
}

export default Section