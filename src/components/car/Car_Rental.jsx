import React from 'react'

const Car_Rental = () => {
  return (
    <div>
    <div>
 <section id="cars" className="py-16 bg-gray-100">
   <div className="container mx-auto px-6 flex flex-col">
     <h2 className="text-4xl font-bold text-center mb-4 text-pink-600 reveal">Our Fleet of Cars</h2>
     <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto reveal">Choose from a variety of cars, from compact hatchbacks for city tours to spacious SUVs for family trips.</p>
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
       <div className="car-card bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-500 reveal">
         <img src="https://i.pinimg.com/1200x/0e/0d/a2/0e0da2818b70f0eed5f478bd4a893b13.jpg" alt="Sedan Car" className="w-full h-56 object-cover transition-transform duration-300" />
         <div className="p-6">
           <h3 className="text-2xl font-semibold text-indigo-700 mb-2">Comfort Sedan</h3>
           <p className="text-gray-600 mb-4 text-sm">Maruti Suzuki Dzire or similar</p>
           <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2" /><path d="M19 18v-2a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v2" /><path d="M5 18v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" /><path d="M12 12a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2" /><path d="M16 12a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2" /></svg>5 Seats</span>
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1={12} x2={12} y1={9} y2={13} /></svg>Manual</span>
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><circle cx={12} cy={12} r={10} /><path d="M12 6v6l4 2" /></svg>Diesel</span>
           </div>
           <div className="flex justify-between items-center">
             <p className="text-2xl font-bold text-pink-600">₹2500<span className="text-sm font-normal text-gray-500">/day</span></p>
             <a href="#contact" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-5 rounded-lg transition duration-300">Contact for Book </a>
           </div>
         </div>
       </div>
       <div className="car-card bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-500 reveal" style={{transitionDelay: '0.2s'}}>
         <img src="https://imgd.aeplcdn.com/1056x594/n/c6es93a_1572125.jpg?q=80" alt="SUV Car" className="w-full h-56 object-cover transition-transform duration-300" />
         <div className="p-6">
           <h3 className="text-2xl font-semibold text-indigo-700 mb-2">Spacious SUV</h3>
           <p className="text-gray-600 mb-4 text-sm">Suzuki Ertiga</p>
           <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2" /><path d="M19 18v-2a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v2" /><path d="M5 18v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" /><path d="M12 12a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2" /><path d="M16 12a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2" /></svg>7 Seats</span>
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1={12} x2={12} y1={9} y2={13} /></svg>Automatic</span>
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><circle cx={12} cy={12} r={10} /><path d="M12 6v6l4 2" /></svg>Petrol</span>
           </div>
           <div className="flex justify-between items-center">
             <p className="text-2xl font-bold text-pink-600">₹4500<span className="text-sm font-normal text-gray-500">/day</span></p>
             <a href="#contact" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-5 rounded-lg transition duration-300">Contact for Book </a>
           </div>
         </div>
       </div>
       <div className="car-card bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-500 reveal" style={{transitionDelay: '0.4s'}}>
         <img src="https://w0.peakpx.com/wallpaper/89/425/HD-wallpaper-toyota-etios-studio-2018-cars-compact-cars-2018-toyota-etios-japanese-cars-toyota.jpg" alt="Hatchback Car" className="w-full h-56 object-cover transition-transform duration-300" />
         <div className="p-6">
           <h3 className="text-2xl font-semibold text-indigo-700 mb-2">City Hatchback</h3>
           <p className="text-gray-600 mb-4 text-sm">Toyota Etios</p>
           <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2" /><path d="M19 18v-2a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v2" /><path d="M5 18v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" /><path d="M12 12a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2" /><path d="M16 12a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2" /></svg>5 Seats</span>
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1={12} x2={12} y1={9} y2={13} /></svg>Manual</span>
             <span className="flex items-center"><svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-1 text-pink-500"><circle cx={12} cy={12} r={10} /><path d="M12 6v6l4 2" /></svg>Petrol</span>
           </div>
           <div className="flex justify-between items-center">
             <p className="text-2xl font-bold text-pink-600">₹2000<span className="text-sm font-normal text-gray-500">/day</span></p>
             <a href="#contact" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-5 rounded-lg transition duration-300">Contact for Book </a>
           </div>
         </div>
       </div>
     </div>
     {/* <div className="text-center mt-12 reveal">
       <a href="#" className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-300 text-lg">View All Cars</a>
     </div> */}
   </div>
 </section>
 <section id="whyus" className="py-16 bg-white">
   <div className="container mx-auto px-6 flex flex-col">
     <h2 className="text-4xl font-bold text-center mb-4 text-indigo-600 reveal">Why JaipurWheels?</h2>
     <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto reveal">We are committed to providing you with the best car rental experience in Jaipur.</p>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
       <div className="text-center p-6 reveal">
         <div className="text-pink-500 mb-4 inline-block">
           <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><path d="M16.2 7.8 11.4 12l4.8 4.2" /><path d="M7.8 12h4.4" /></svg>
         </div>
         <h3 className="text-xl font-semibold mb-2">Competitive Pricing</h3>
         <p className="text-gray-600">Get the best rates for a wide range of vehicles, ensuring value for your money.</p>
       </div>
       <div className="text-center p-6 reveal" style={{transitionDelay: '0.2s'}}>
         <div className="text-indigo-500 mb-4 inline-block">
           <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 7.6 16 5 12 5s-6.7 2.6-8.5 6.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2" /><circle cx={7} cy={17} r={2} /><path d="M9 17h6" /><circle cx={17} cy={17} r={2} /></svg>
         </div>
         <h3 className="text-xl font-semibold mb-2">Wide Vehicle Selection</h3>
         <p className="text-gray-600">From compact cars to luxury sedans and SUVs, find the perfect vehicle for your needs.</p>
       </div>
       <div className="text-center p-6 reveal" style={{transitionDelay: '0.4s'}}>
         <div className="text-green-500 mb-4 inline-block">
           <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
         </div>
         <h3 className="text-xl font-semibold mb-2">Easy &amp; Secure Booking</h3>
         <p className="text-gray-600">Our online booking process is simple, fast, and secure, with transparent pricing.</p>
       </div>
       <div className="text-center p-6 reveal" style={{transitionDelay: '0.6s'}}>
         <div className="text-yellow-500 mb-4 inline-block">
           <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><circle cx={12} cy={12} r={10} /><path d="M12 6v6l4 2" /><path d="M12 18a6 6 0 0 0 6-6h-6Z" /></svg>
         </div>
         <h3 className="text-xl font-semibold mb-2">24/7 Customer Support</h3>
         <p className="text-gray-600">Our dedicated team is available round the clock to assist you with any queries.</p>
       </div>
       <div className="text-center p-6 reveal" style={{transitionDelay: '0.8s'}}>
         <div className="text-purple-500 mb-4 inline-block">
           <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2Z" /><path d="m9 12 2 2 4-4" /></svg>
         </div>
         <h3 className="text-xl font-semibold mb-2">Well-Maintained Cars</h3>
         <p className="text-gray-600">All our vehicles are regularly serviced and maintained for your safety and comfort.</p>
       </div>
       <div className="text-center p-6 reveal" style={{transitionDelay: '1s'}}>
         <div className="text-teal-500 mb-4 inline-block">
           <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx={12} cy={10} r={3} /></svg>
         </div>
         <h3 className="text-xl font-semibold mb-2">Convenient Locations</h3>
         <p className="text-gray-600">Pick up and drop off your car at multiple convenient locations across Jaipur.</p>
       </div>
     </div>
   </div>
 </section>
</div>

     
   </div>
  )
}

export default Car_Rental
