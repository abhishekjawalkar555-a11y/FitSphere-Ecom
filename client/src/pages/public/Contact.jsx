import { useState } from "react";
import API from "../../services/api";
import "../../styles/public/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    try {
      const response = await API.post("/enquiries", formData);

      setSuccess(response.data.message || "Enquiry submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit your enquiry. Please try again.",
      );
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        {/* Left Side - Contact Form */}
        <div className="contact-left">
          <h1>Get In Touch</h1>

          <p className="contact-subtitle">
            We'd love to hear from you. Send us a message!
          </p>

          {success && <p className="success-message">{success}</p>}

          {error && <p className="error-message">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
            />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Your Phone Number"
              required
            />

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="6"
              required
            />

            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Right Side - Map and Contact Information */}
        <div className="contact-right">
          <div className="contact-map">
            <iframe
              title="FitSphere Location"
              src="https://www.google.com/maps?q=Fergusson+College+Road,+Shivajinagar,+Pune,+Maharashtra+411004&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="contact-information">
            <h2>Contact Information</h2>

            <div className="contact-detail">
              <span>📍</span>
              <p>FC road , Shivajinagar , Pune , Maharashtra , India</p>
            </div>

            <div className="contact-detail">
              <span>📞</span>
              <p>+91 9876543210</p>
            </div>

            <div className="contact-detail">
              <span>✉️</span>
              <p>info@fitsphere.com</p>
            </div>

            <div className="contact-detail">
              <span>🕒</span>
              <p>
                <strong>Business Hours</strong>
                <br />
                Monday – Saturday: 10:00 AM – 9:00 PM
                <br />
                Sunday: 10:00 AM – 2:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
