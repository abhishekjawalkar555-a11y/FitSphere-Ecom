
import { Link } from "react-router-dom";
import logo from "../../assets/FitSphere-Logo.png";
import "../../styles/public/Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-section">
                    <h2>FitSphere</h2>
                    <p>
                        Your trusted destination for quality sports
                        and fitness equipment.
                    </p>
                    <img className="footer-logo" src={logo} alt="FitSphere logo" />
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/gallery">Gallery</Link>
                    <Link to="/blog">Blog</Link>
                    <Link to="/contact">Contact Us</Link>
                </div>

                <div className="footer-section">
                    <h3>Contact Us</h3>
                    <p>Email: info@fitsphere.com</p>
                    <p>Phone: +91 9876543210</p>
                    <p>Address: FC Road, Shivajinagar, Pune, Maharashtra , 411005 , India.</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} FitSphere.
                    All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
