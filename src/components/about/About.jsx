import React from 'react';

const About = () => {
  return (
    <section id="aboutus" className="py-16 bg-gray-100 ">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <h2 className="text-4xl font-bold text-center mb-4 text-pink-600 reveal">
          About JaipurWheels
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto reveal">
          Your trusted partner for exploring the majestic Pink City with comfort,
          safety, and style. We are passionate about making your travel in Jaipur
          an unforgettable experience.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <img
              src="https://placehold.co/600x400/ec4899/ffffff?text=JaipurWheels+Team"
              alt="JaipurWheels Office or Team"
              className="rounded-xl shadow-xl w-full h-auto object-cover"
            />
          </div>
          <div className="reveal delay-200">
            <h3 className="text-2xl font-semibold text-indigo-700 mb-3">
              Our Story
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Founded with a love for Jaipur and a commitment to excellent
              service, JaipurWheels started as a small venture aiming to provide
              reliable and affordable car rentals. Today, we've grown into a
              preferred choice for tourists and locals alike, thanks to our
              dedication to customer satisfaction and our diverse fleet of
              well-maintained vehicles.
            </p>
            <h3 className="text-2xl font-semibold text-indigo-700 mb-3 mt-6">
              Our Mission
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              To be Jaipur's most trusted car rental service by offering
              exceptional value, a wide range of quality vehicles, and a seamless
              booking experience, ensuring every journey is a pleasure.
            </p>
            <h3 className="text-2xl font-semibold text-indigo-700 mb-3 mt-6">
              Our Vision
            </h3>
            <p className="text-gray-700 leading-relaxed">
              To continuously innovate and expand our services, making travel
              more accessible and enjoyable for everyone visiting or residing in
              Jaipur, while promoting sustainable tourism practices.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-indigo-600 mb-8 reveal">
            Meet Our Core Team (Example)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div
              className="bg-white p-6 rounded-xl shadow-lg reveal"
              style={{ transitionDelay: '0.1s' }}
            >
              <img
                src="https://placehold.co/150x150/a78bfa/ffffff?text=RK"
                alt="Team Member 1"
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-pink-200 object-cover"
              />
              <h4 className="text-xl font-semibold text-pink-600">Rohan Kumar</h4>
              <p className="text-gray-500 mb-2">Founder & CEO</p>
              <p className="text-sm text-gray-600">
                "Passionate about travel and dedicated to providing the best rental
                experience in Jaipur."
              </p>
            </div>

            {/* Team Member 2 */}
            <div
              className="bg-white p-6 rounded-xl shadow-lg reveal"
              style={{ transitionDelay: '0.3s' }}
            >
              <img
                src="https://placehold.co/150x150/818cf8/ffffff?text=SM"
                alt="Team Member 2"
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-indigo-200 object-cover"
              />
              <h4 className="text-xl font-semibold text-indigo-600">
                Sunita Mehra
              </h4>
              <p className="text-gray-500 mb-2">Operations Manager</p>
              <p className="text-sm text-gray-600">
                "Ensuring every car is in perfect condition and every customer is
                satisfied."
              </p>
            </div>

            {/* Team Member 3 */}
            <div
              className="bg-white p-6 rounded-xl shadow-lg reveal"
              style={{ transitionDelay: '0.5s' }}
            >
              <img
                src="https://placehold.co/150x150/f472b6/ffffff?text=AV"
                alt="Team Member 3"
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-pink-200 object-cover"
              />
              <h4 className="text-xl font-semibold text-pink-600">Amit Verma</h4>
              <p className="text-gray-500 mb-2">Customer Relations Head</p>
              <p className="text-sm text-gray-600">
                "Here to help you with all your queries and ensure a smooth journey."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
