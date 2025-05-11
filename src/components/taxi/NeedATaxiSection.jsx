import React from 'react';

const NeedATaxiSection = () => {
  return (
    <section className="relative w-full px-5 py-20 text-white text-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 bg-cover bg-center z-0" style={{
        backgroundImage: "url('https://jaipurtravels.co.in/assets/img/home/cta-bg.jpg')"
      }}>
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-3xl font-bold uppercase mb-5">NEED A TAXI?</h1>
        <p className="text-base sm:text-sm leading-relaxed mb-8">
          Reserve a Jaipur Taxi service for a Rajasthan tour. A Tourist Taxi in Jaipur is the need of the hour
          for all tourists who come to Jaipur for Rajasthan Tour Packages. Our Services are available at any time
          of the day.
        </p>
        <a
          href="#"
          className="inline-block bg-white text-green-600 font-bold uppercase text-sm sm:text-xs py-3 px-6 rounded-full border-2 border-white hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-300 ease-in-out transform hover:-translate-y-1"
        >
          Connect With Us
        </a>
      </div>
    </section>
  );
};

export default NeedATaxiSection;
