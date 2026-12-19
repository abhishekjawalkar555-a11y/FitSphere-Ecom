import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/admin/AdminLogin.css"

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/admin/login", {
        email,
        password,
      });

      const result = response.data.data || response.data;

      sessionStorage.setItem("adminToken", result.token);
      sessionStorage.setItem("admin", JSON.stringify(result.admin));

      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "invalid email or password!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="admin-login-page">
      <h1>FitSphere Admin Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p>{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
export default AdminLogin;
