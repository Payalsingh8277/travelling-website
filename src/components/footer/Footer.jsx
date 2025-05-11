import React from 'react';
import {
    Twitter,
    MapPin,
    Mail,
    Link,
    Facebook,
    Instagram,
    Linkedin,
    Youtube
} from 'lucide-react';
import './footer.css'; // Import the CSS file for styling

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    {/* About Us Section */}
                    <div className="footer-section">
                        <h3 className="footer-heading">ABOUT US</h3>
                        <p className="footer-text">
                            We are a small company based in San Francisco which delivers outstanding
                            adventure travel experiences.
                        </p>
                        <div className="footer-awards">
                            {/* Replace with your actual logo/image */}
                            {/* <img src="/path/to/award-icon.png" alt="Awards" className="award-icon" /> */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="award-icon"
                            >
                                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H7" />
                                <path d="M12 17l-4-4 4-4" />
                                <path d="M12 7l4 4-4 4" />
                            </svg>
                        </div>
                    </div>

                    {/* From the Blog Section */}
                    <div className="footer-section">
                        <h3 className="footer-heading">FROM THE BLOG</h3>
                        <div className="footer-blog-posts">
                            <div className="footer-blog-post">
                                {/* Replace with your actual blog image */}
                                {/* <img src="/path/to/blog-post-1.jpg" alt="Blog Post 1" className="blog-image" /> */}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="blog-image"
                                >
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                    <path d="M7.8 2v20" />
                                    <path d="M7.8 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                                    <path d="M12 8h4" />
                                    <path d="M16 12h-4" />
                                    <path d="M13 16h3" />
                                </svg>
                                <div>
                                    <h4 className="blog-title">Before You Go</h4>
                                    <p className="blog-date">July 17, 2015</p>
                                </div>
                            </div>
                            <div className="footer-blog-post">
                                {/* Replace with your actual blog image */}
                                {/* <img src="/path/to/blog-post-2.jpg" alt="Blog Post 2" className="blog-image" /> */}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="blog-image"
                                >
                                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                                    <polyline points="17 21 17 13 7 13 7 21" />
                                    <polyline points="7 3 7 8 15 8" />
                                </svg>
                                <div>
                                    <h4 className="blog-title">Costa Rica Parks</h4>
                                    <p className="blog-date">June 20, 2015</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Latest Tweets Section */}
                    <div className="footer-section">
                        <h3 className="footer-heading">LATEST TWEETS</h3>
                        <div className="footer-tweets">
                            <p>Please verify the settings in the Twitter widget.</p>
                            {/* Placeholder for Twitter widget.  */}
                        </div>
                    </div>

                    {/* Contact Us Section */}
                    <div className="footer-section">
                        <h3 className="footer-heading">CONTACT US</h3>
                        <div className="footer-contact-info">
                            <div className="footer-contact-item">
                                <MapPin className="contact-icon" />
                                <span className="contact-text">777 Franklin St, San Francisco</span>
                            </div>
                            <div className="footer-contact-item">
                                {/* <Phone className="contact-icon" /> */}
                                <span className="contact-text">+1-420-240-6000</span>
                            </div>
                            <div className="footer-contact-item">
                                <Mail className="contact-icon" />
                                <span className="contact-text">contact@adventuretours.com</span>
                            </div>
                            <div className="footer-contact-item">
                                <Link className="contact-icon" />
                                <span className="contact-text">adventure.tours</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        &copy; Adventure Tours, 2024. Made with love and care by ThemeDelight
                    </p>
                    <div className="footer-social-links">
                        <button className="social-icon-button">
                            <Facebook className="social-icon" />
                            <span className="sr-only">Facebook</span>
                        </button>
                        <button className="social-icon-button">
                            <Instagram className="social-icon" />
                            <span className="sr-only">Instagram</span>
                        </button>
                        <button className="social-icon-button">
                            <Linkedin className="social-icon" />
                            <span className="sr-only">LinkedIn</span>
                        </button>
                        <button className="social-icon-button">
                            <Youtube className="social-icon" />
                            <span className="sr-only">YouTube</span>
                        </button>
                    </div>
                    <div className="footer-legal-links">
                        <a href="#" className="legal-link">Terms & Conditions</a>
                        <a href="#" className="legal-link">Cookies</a>
                        <a href="#" className="legal-link">Privacy Policy</a>
                    </div>
                </div>
            </div>
            <div className="footer-scroll-top">
                <button
                    onClick={() => {
                        // Handle scroll to top
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="scroll-top-button"
                    aria-label="Scroll to Top"
                >
                    {/* Up Arrow Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="scroll-top-icon">
                        <path d="M12 19V5" />
                        <path d="M5 12l7-7 7 7" />
                    </svg>
                </button>
            </div>
        </footer>
    );
};

export default Footer;
