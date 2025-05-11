
import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import './Layout.css'; // Import the CSS file for styling

const Layout = () => {
  return (
    <div className="app-layout">
    <Navbar />
    <main>
      <Outlet />
    </main>
    <Footer />
  </div>
  );
};

export default Layout;