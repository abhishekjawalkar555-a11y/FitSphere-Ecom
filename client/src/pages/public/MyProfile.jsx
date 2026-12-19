
import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/public/MyProfile.css";

function MyProfile() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch customer profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/customers/profile");
        const customer = response.data.customer;

        setFormData({
          name: customer.name || "",
          email: customer.email || "",
          phone: customer.phone || "",
          address: customer.address || "",
          password: "",
        });
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load profile!"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update customer profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name || !formData.phone || !formData.address) {
      setError("Please fill in all required fields!");
      return;
    }

    if (formData.password && formData.password.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    }

    try {
      setSaving(true);

      const updateData = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
      };

      if (formData.password) {
        updateData.password = formData.password;
      }

      const response = await API.put("/customers/profile", updateData);

      const updatedCustomer = response.data.customer;

      // Update saved customer details
      sessionStorage.setItem(
        "customer",
        JSON.stringify({
          id: updatedCustomer._id,
          name: updatedCustomer.name,
          email: updatedCustomer.email,
          phone: updatedCustomer.phone,
          address: updatedCustomer.address,
        })
      );

      setFormData({
        name: updatedCustomer.name,
        email: updatedCustomer.email,
        phone: updatedCustomer.phone,
        address: updatedCustomer.address,
        password: "",
      });

      setSuccess("Profile updated successfully!");
    } catch (error) {
      setError(
        error.response?.data?.message || "Profile update failed!"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="profile-message">Loading profile...</div>;
  }

  return (
    <div className="my-profile-container">
      <div className="my-profile-card">
        <span className="profile-eyebrow">ACCOUNT SETTINGS</span>
        <h2>My Profile</h2>
        <p>View and update your account information.</p>

        {error && <div className="profile-error">{error}</div>}
        {success && <div className="profile-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="profile-field">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-field">
            <label>Email Address</label>
            <input
              type="email"
              value={formData.email}
              readOnly
            />
          </div>

          <div className="profile-field">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-field">
            <label>Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <div className="profile-field">
            <label>New Password (Optional)</label>
            <input
              type="password"
              name="password"
              placeholder="Enter new password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="profile-update-btn"
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default MyProfile;
