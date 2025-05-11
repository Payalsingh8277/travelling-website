import React from 'react'
import './Banner.css' // Import the CSS file for styling

const Banner = () => {
  return (
    <div className='bg-[#f8f5f0] text-[#333] overflow-x-hidden'>
  <div className="max-w-[1100px] mx-auto my-12 px-4 flex flex-col md:flex-row gap-6 md:gap-10">
  {/* Content Section */}
  <div className="flex-1 bg-white border border-[#e0d8cc] rounded-lg shadow-lg p-6 md:p-8 transition-all duration-400 transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer opacity-0 animate-fadeInMoveUp delay-200">
    <h2 className="text-3xl text-[#d1891b] font-bold mb-5">Welcome to JAIPUR</h2>
    <div className="text-[#555] space-y-4 text-base">
      <p>Rajasthan's beautiful Pink City Jaipur was the stronghold of a clan of rulers whose three hill forts and series of palaces in the city are important attractions.</p>
      <p>Known as the Pink City because of the colour of the stone used exclusively in the walled city. Jaipur's bazaars sell embroidered leather shoes, blue pottery, tie and dye scarves and other exotic wares. Western Rajasthan itself forms a convenient circuit, in the heart of the Thar desert which has shaped its history, lifestyles and architecture.</p>
    </div>
    <div className="mt-6 flex flex-wrap gap-4">
      <a href="#" className="bg-blue-600 text-white py-2 px-4 rounded-md font-medium transition-transform hover:bg-blue-800 hover:-translate-y-1">Jaipur</a>
      <a href="#" className="bg-blue-600 text-white py-2 px-4 rounded-md font-medium transition-transform hover:bg-blue-800 hover:-translate-y-1">Tourist Places Timings</a>
    </div>
  </div>
  {/* Image Section */}
  <div className="flex-1 flex flex-col items-center justify-center opacity-0 animate-fadeInMoveUp delay-400">
    <div className="bg-white border border-[#e0d8cc] rounded-md shadow-lg p-4 w-full max-w-md transition-all duration-400 transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer">
      <img src="https://images.pexels.com/photos/1583339/pexels-photo-1583339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Puppets for sale in the walled pink city" className="w-full h-auto rounded mb-3" />
      <p className="text-sm text-gray-600 text-center">Puppets for sale in the walled pink city</p>
    </div>
    <ul className="flex justify-center mt-5 space-x-2">
      <li className="w-2.5 h-2.5 bg-[#d1891b] rounded-full" />
      <li className="w-2.5 h-2.5 bg-gray-300 rounded-full" />
      <li className="w-2.5 h-2.5 bg-gray-300 rounded-full" />
      <li className="w-2.5 h-2.5 bg-gray-300 rounded-full" />
    </ul>
  </div>
</div>

    </div>
  )
}

export default Banner
