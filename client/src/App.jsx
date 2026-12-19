
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/layout/navbar.jsx";
import Footer from "./components/layout/Footer";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Products from "./pages/public/Products";
import CategoryProducts from "./pages/public/CategoryProducts";
import ProductDetails from "./pages/public/ProductDetails";
import Services from "./pages/public/Services";
import Gallery from "./pages/public/Gallery";
import Blog from "./pages/public/Blog";
import Contact from "./pages/public/Contact";
import CustomerLogin from "./pages/public/customerLogin";
import CustomerRegister from "./pages/public/CustomerRegister";
import MyProfile from "./pages/public/MyProfile";
import Checkout from "./pages/public/Checkout";
import MyOrders from "./pages/public/MyOrders";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLayout from "./components/layout/AdminLayout";
import ManageProducts from "./pages/admin/ManageProducts.jsx";
import ManageCategories from "./pages/admin/ManageCategories";
import ManageEnquiries from "./pages/admin/ManageEnquiries";
import ManageGallery from "./pages/admin/ManageGallery";
import ManageWebsiteContent from "./pages/admin/ManageWebsiteContent.jsx";
import ManageOrders from "./pages/admin/ManageOrders";

import "./App.css";

// Admin Protection
function RequireAdmin() {
  return sessionStorage.getItem("adminToken") ? (
    <Outlet />
  ) : (
    <Navigate to="/fitsphere-admin" replace />
  );
}

// Customer Protection
function RequireCustomer() {
  return sessionStorage.getItem("customerToken") ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}

function AppLayout() {
  const { pathname } = useLocation();

  const showPublicLayout = !pathname.startsWith("/admin/");

  return (
    <>
      {showPublicLayout && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories/:id" element={<CategoryProducts />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />

        {/* Customer Authentication */}
        <Route path="/login" element={<CustomerLogin />} />
        <Route path="/register" element={<CustomerRegister />} />

        {/* Customer Protected Routes */}
        <Route element={<RequireCustomer />}>
          <Route path="/my-profile" element={<MyProfile />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/my-orders" element={<MyOrders />} />
        </Route>

        {/* Admin Login */}
        <Route path="/fitsphere-admin" element={<AdminLogin />} />

        {/* Admin Protected Routes */}
        <Route element={<RequireAdmin />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/products" element={<ManageProducts />} />
            <Route path="/admin/ManageProducts" element={<ManageProducts />} />
            <Route path="/admin/categories" element={<ManageCategories />} />
            <Route path="/admin/enquiries" element={<ManageEnquiries />} />
            <Route path="/admin/gallery" element={<ManageGallery />} />
            <Route path="/admin/orders" element={<ManageOrders />} />
            <Route
              path="/admin/website-content"
              element={<ManageWebsiteContent />}
            />
          </Route>
        </Route>
      </Routes>

      {showPublicLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
