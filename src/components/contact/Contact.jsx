import React from 'react'
import './contact.css'; // Import your CSS file for styles

const Contact = () => {
  return (
<>
<section id="contact" className="py-20 bg-cover bg-center relative" style={{backgroundImage: 'url("https://placehold.co/1920x800/4f46e5/c7d2fe?text=Get+In+Touch")'}}>
  <div className="absolute inset-0 bg-indigo-900 opacity-75 " /> 
  <div className="container mx-auto px-6 text-center relative z-10 flex flex-col">
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 reveal">Get In Touch or Book Your Ride</h2>
    <p className="text-xl text-indigo-200 mb-10 max-w-3xl mx-auto reveal">Have questions? Need assistance? Or ready to book your car? Fill out the form below or reach out to us directly. We're here to help!</p>
    <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md p-8 md:p-10 rounded-xl shadow-2xl reveal  ">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start ">
        <form id="contactForm" className="space-y-6 text-left">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-gray-100 mb-1">Full Name</label>
            <input type="text" id="contact-name" name="name" required className="w-full p-3 rounded-md bg-white/80 text-gray-700 focus:ring-2 focus:ring-pink-500 border-transparent placeholder-gray-500" placeholder="Your Full Name" />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-gray-100 mb-1">Email Address</label>
            <input type="email" id="contact-email" name="email" required className="w-full p-3 rounded-md bg-white/80 text-gray-700 focus:ring-2 focus:ring-pink-500 border-transparent placeholder-gray-500" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-100 mb-1">Subject</label>
            <input type="text" id="contact-subject" name="subject" required className="w-full p-3 rounded-md bg-white/80 text-gray-700 focus:ring-2 focus:ring-pink-500 border-transparent placeholder-gray-500" placeholder="e.g., Booking Inquiry" />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-gray-100 mb-1">Message</label>
            <textarea id="contact-message" name="message" rows={4} required className="w-full p-3 rounded-md bg-white/80 text-gray-700 focus:ring-2 focus:ring-pink-500 border-transparent placeholder-gray-500" placeholder="Your message or booking details..." defaultValue={""} />
          </div>
          <button type="submit" className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300 transform hover:scale-105 pulse-button">Send Message / Book</button>
        </form>
        <div className="text-left text-gray-100 space-y-6 pt-0 md:pt-2">
          <div>
            <h3 className="text-2xl font-semibold text-white mb-3">Contact Details</h3>
            <p className="flex items-start mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-3 mt-1 text-pink-400 flex-shrink-0"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx={12} cy={10} r={3} /></svg>
              <span>123, MI Road, Near Panch Batti Circle, Jaipur, Rajasthan 302001, India</span>
            </p>
            <p className="flex items-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-pink-400 flex-shrink-0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              <a href="tel:+919876543210" className="hover:text-pink-300 transition duration-300">+91 98765 43210</a>
            </p>
            <p className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-pink-400 flex-shrink-0"><rect width={20} height={16} x={2} y={4} rx={2} /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
              <a href="mailto:info@jaipurwheels.com" className="hover:text-pink-300 transition duration-300">info@jaipurwheels.com</a>
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Business Hours</h3>
            <p>Monday - Sunday: 9:00 AM - 7:00 PM</p>
            <p>Online Booking: 24/7 Available</p>
          </div>
          <div className="mt-4">
         
            <a href="https://www.google.com/maps/search/?api=1&query=MI+Road+Jaipur" target="_blank" rel="noopener noreferrer" className="inline-block">
              <img src="https://placehold.co/300x200/cbd5e1/4338ca?text=View+on+Map" alt="Map to JaipurWheels" className="rounded-lg shadow-md hover:opacity-90 transition-opacity duration-300" />
            </a>
          </div>
        </div>
      </div>
    </div>
    <div id="form-submission-message" className="mt-6 text-lg" />
  </div>


</section>
<section className="py-16 bg-white"> 
  <div className="container mx-auto px-6 flex flex-col">
    <h2 className="text-4xl font-bold text-center mb-4 text-pink-600 reveal">What Our Customers Say</h2>
    <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto reveal">Hear from our satisfied renters who experienced Jaipur with JaipurWheels.</p>
    <div className="testimonial-slider reveal">
      <div className="testimonial-item bg-gray-50 p-8 rounded-xl shadow-lg"> 
        <div className="flex items-center mb-4">
          <img src="https://placehold.co/50x50/f87171/ffffff?text=AR" alt="Anjali R." className="w-12 h-12 rounded-full mr-4" />
          <div>
            <h4 className="font-semibold text-indigo-700">Anjali R.</h4>
            <p className="text-sm text-gray-500">Mumbai, Maharashtra</p>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed">"Amazing service! The car was clean and well-maintained. Exploring Jaipur was a breeze with JaipurWheels. Highly recommended!"</p>
      </div>
      <div className="testimonial-item bg-gray-50 p-8 rounded-xl shadow-lg">
        <div className="flex items-center mb-4">
          <img src="https://placehold.co/50x50/60a5fa/ffffff?text=VK" alt="Vikram K." className="w-12 h-12 rounded-full mr-4" />
          <div>
            <h4 className="font-semibold text-indigo-700">Vikram K.</h4>
            <p className="text-sm text-gray-500">Delhi</p>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed">"Booking was super easy and the staff was very helpful. We got a great deal on an SUV for our family trip. Will definitely use them again."</p>
      </div>
      <div className="testimonial-item bg-gray-50 p-8 rounded-xl shadow-lg">
        <div className="flex items-center mb-4">
          <img src="https://placehold.co/50x50/34d399/ffffff?text=SP" alt="Priya S." className="w-12 h-12 rounded-full mr-4" />
          <div>
            <h4 className="font-semibold text-indigo-700">Priya S.</h4>
            <p className="text-sm text-gray-500">Bengaluru, Karnataka</p>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed">"The best car rental experience I've had in India. Transparent pricing and excellent customer support. The car was perfect for city driving."</p>
      </div>
      <div className="testimonial-item bg-gray-50 p-8 rounded-xl shadow-lg">
        <div className="flex items-center mb-4">
          <img src="https://placehold.co/50x50/fbbf24/ffffff?text=RJ" alt="Rajesh J." className="w-12 h-12 rounded-full mr-4" />
          <div>
            <h4 className="font-semibold text-indigo-700">Rajesh J.</h4>
            <p className="text-sm text-gray-500">Jaipur, Rajasthan</p>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed">"As a local, I often recommend JaipurWheels to friends visiting. They always deliver quality cars and reliable service."</p>
      </div>
    </div>
  </div>
</section>

</>

  )
}

export default Contact
