
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Automatically attach the correct authentication token
API.interceptors.request.use(
  (config) => {
    const customerToken = sessionStorage.getItem("customerToken");
    const adminToken = sessionStorage.getItem("adminToken");

    const url = config.url || "";
    const method = (config.method || "get").toLowerCase();

    // Customer API requests
    const isCustomerRequest =
      url.startsWith("/customers") ||
      url.startsWith("customers") ||
      (
        (url === "/orders" || url === "orders") &&
        method === "post"
      ) ||
      url.startsWith("/orders/my-orders") ||
      url.startsWith("orders/my-orders");

    // Attach customer token
    if (isCustomerRequest && customerToken) {
      config.headers.Authorization = `Bearer ${customerToken}`;
    }
    // Attach admin token for other requests
    else if (adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
