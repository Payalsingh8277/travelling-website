import React, { useState } from 'react';
import { Menu, Phone, User } from 'lucide-react';
import { Link } from 'react-router-dom'; // ✅ React Router Link
import './navbar.css';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { label: 'Home', to: '/' },
        { label: 'Tour Packages', to: '/tour-packages' },
        { label: 'Car Rental', to: '/car-rantal' },
        // { label: 'Gallery', to: '/gallery' },
        { label: 'About Us', to: '/about' },
        { label: 'Contact Us', to: '/contact' },
    ];

    return (
        <nav className="navbar">
            <div className="container">
                {/* Logo */}
                
                <div className="logo">
                    <Link to="/">Travinu</Link>
                </div>

                {/* Desktop Menu */}
                <div className="desktopMenu">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className="navItem"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* Right Side Buttons (Desktop) */}
                <div className="desktopButtons">
                    <Link to="/booking" className="startBookingButton">
                        <User className="icon" />
                        Start Booking
                    </Link>
                    <a href="tel:69868168" className="callAnytimeButton">
                        <Phone className="icon" />
                        Call Anytime (+91) 89469 17424
                    </a>
                </div>

                {/* Mobile Menu Trigger */}
                <div className="mobileMenuTrigger">
                    <button
                        className="mobileMenuButton"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <Menu className="menuIcon" />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="mobileMenu">
                    <div className="mobileMenuHeader">
                        <div className="logo">
                            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Travinu</Link>
                        </div>
                    </div>

                    <div className="mobileMenuItems">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                to={item.to}
                                className="mobileMenuItem"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <div className="mobileMenuBottom">
                        <Link to="/booking" className="mobileStartBookingButton" onClick={() => setIsMobileMenuOpen(false)}>
                            <User className="icon" />
                            Start Booking
                        </Link>
                        <a href="tel:69868168" className="mobileCallAnytimeButton">
                            <Phone className="icon" />
                            Call Anytime (69) -868 168
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
