import { NavLink, Outlet, useNavigate } from "react-router-dom";
import logo from "../../assets/FitSphere-Logo.png";
import "../../styles/admin/AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("admin");
    navigate("/fitsphere-admin");
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-mark">
            <img src={logo} alt="FitSphere" />
          </span>
        </div>

        <p className="admin-nav-label">WORKSPACE</p>

        <nav aria-label="Admin navigation">
          <NavLink to="/admin/dashboard">
            <span>01</span>Dashboard
          </NavLink>
          <NavLink to="/admin/products">
            <span>02</span>Manage Products
          </NavLink>
          <NavLink to="/admin/categories">
            <span>03</span>Manage Categories
          </NavLink>
          <NavLink to="/admin/enquiries">
            <span>04</span>Manage Enquiries
          </NavLink>
          <NavLink to="/admin/gallery">
            <span>05</span>Manage Gallery
          </NavLink>
          <NavLink to="/admin/website-content">
            <span>06</span>Manage Website Content
          </NavLink>
          <NavLink to="/admin/orders">
            <span>07</span>Manage Orders
          </NavLink>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <span aria-hidden="true">↗</span>
          Sign out
        </button>
      </aside>

      <div className="admin-layout-content">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;
