// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import './App.css';

// Pages
import Home from './home/Home';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import Gallery from './components/gallery/Gallery';
import TourPackages from './components/tour_packages/Tour_Packages';
// import Destination from './components/destination/Destination';
// import Activities from './components/activities/Activities';

// import Booking from './components/booking/Booking';

// Layout
import Layout from './home/Layout';
import Car_Rental from './components/car/Car_Rental';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        {/* <Route path="about" element={<About />} /> */}
        <Route path="contact" element={<Contact />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="tour-packages" element={<TourPackages />} />
      
        <Route path="car-rantal" element={<Car_Rental/>}/>
        {/* <Route path="booking" element={<Booking />} /> */}

        {/* Optional: 404 Not Found Page */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Route>
    </Routes>
  );
}

export default App;
