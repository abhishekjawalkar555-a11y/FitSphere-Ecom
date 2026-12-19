
import { useEffect, useState } from "react";
import logo from "../../assets/FitSphere-Logo.png";
import instagramIcon from "../../assets/insta.jpeg";
import linkedinIcon from "../../assets/linkedin.jpeg";
import facebookIcon from "../../assets/fb.jpeg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/public/Navbar.css";

function Navbar() {
  const [categories, setCategories] = useState([]);

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const customer = (() => {
    const token = sessionStorage.getItem("customerToken");
    const customerData = sessionStorage.getItem("customer");

    if (!token || !customerData) {
      return null;
    }

    try {
      return JSON.parse(customerData);
    } catch (error) {
      console.error("Unable to read stored customer data:", error);
      return null;
    }
  })();

  // Fetch product categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/categories/active");
        setCategories(response.data.data || response.data);
      } catch (error) {
        console.error("Error fetching product categories:", error);
      }
    };

    fetchCategories();
  }, []);

  // Customer logout
  const handleLogout = () => {
    sessionStorage.removeItem("customerToken");
    sessionStorage.removeItem("customer");

    navigate("/");
  };
  const closeAccountMenu = (event) => {
    event.currentTarget.closest("details").open = false;
  };
  const customerName = customer?.name?.trim() || "Customer";

  return (
    <>
      {pathname === "/" && (
        <div className="home-announcement">
          <span>Train strong. Recover smart. Repeat.</span>

          <div
            className="home-social-icons"
            role="group"
            aria-label="Social media"
          >
            <img src={instagramIcon} alt="Instagram" />
            <img src={linkedinIcon} alt="LinkedIn" />
            <img src={facebookIcon} alt="Facebook" />
          </div>
        </div>
      )}

      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <img src={logo} alt="FitSphere Logo" />
            <span>FitSphere</span>
          </Link>

          <ul className="navbar-links">
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/about">About Us</Link>
            </li>

            <li className="dropdown">
              <Link to="/products">Products</Link>

              <ul className="dropdown-menu">
                <li>
                  <Link to="/products">All Products</Link>
                </li>

                {categories
                  .filter((category) => category.isActive !== false)
                  .map((category) => (
                    <li key={category._id}>
                      <Link to={`/categories/${category._id}`}>
                        {category.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </li>

            <li>
              <Link to="/services">Services</Link>
            </li>

            <li>
              <Link to="/gallery">Gallery</Link>
            </li>

            <li>
              <Link to="/blog">Blog</Link>
            </li>

            <li>
              <Link to="/contact">Contact Us</Link>
            </li>

            {/* Customer Account Links */}
            {customer ? (
              <li className="navbar-account-item">
                <details className="navbar-account">
                  <summary className="navbar-account-trigger">
                    <span className="navbar-account-avatar" aria-hidden="true">
                      {customerName.charAt(0).toUpperCase()}
                    </span>
                    <span>Welcome, {customerName}</span>
                  </summary>
                  <ul className="dropdown-menu account-menu">
                    <li>
                      <Link to="/my-profile" onClick={closeAccountMenu}>
                        My Profile
                      </Link>
                    </li>
                    <li>
                      <Link to="/my-orders" onClick={closeAccountMenu}>
                        My Orders
                      </Link>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="account-logout-btn"
                        onClick={(event) => {
                          closeAccountMenu(event);
                          handleLogout();
                        }}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </details>
              </li>
            ) : (
              <>
                <li>
                  <Link to="/login" className="navbar-login-link">
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="navbar-register-link">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
