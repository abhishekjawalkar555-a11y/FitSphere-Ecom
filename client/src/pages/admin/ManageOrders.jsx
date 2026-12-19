import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/ManageOrders.css";

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const config = {
    headers: {
      Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
    },
  };

  //fetch all orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await API.get("/orders", config);
      setOrders(response.data.orders || []);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error fetching orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  //update order or payment status
  const handleStatusChange = async (orderId, field, value) => {
    try {
      await API.patch(`/orders/${orderId}/status`, { [field]: value }, config);

      setMessage(`Order updated successfully!`);
      fetchOrders();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error updating order");
    }
  };

  //delete order
  const handleDelete = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) {
      return;
    }

    try {
      await API.delete(`/orders/${orderId}`, config);
      setMessage("Order deleted successfully!");
      fetchOrders();
    } catch (error) {
      setMessage(error.response?.data?.message || "Error deleting order");
    }
  };

  return (
    <div className="manage-orders-page">
      <div className="manage-orders-header">
        <h1>Manage Orders</h1>
        <p>View and manage FitSphere customer orders.</p>
      </div>

      {message && <p className="order-message">{message}</p>}

      <div className="orders-list-container">
        <h2>All Customer Orders</h2>

        {loading ? (
          <p>Loading orders...</p>
        ) : (
          <div className="orders-table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order Number</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Total Amount</th>
                  <th>Payment Status</th>
                  <th>Order Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {orders.length > 0 ? (
                  orders.map((order) => (
                    <tr key={order._id}>
                      <td>{order.orderNumber}</td>

                      <td>
                        <strong>{order.customerName}</strong>
                        <br />
                        {order.customerEmail}
                        <br />
                        {order.customerPhone}
                      </td>

                      <td>{order.product?.name || "Product unavailable"}</td>

                      <td>{order.quantity}</td>

                      <td>₹{order.totalAmount}</td>

                      <td>
                        <select
                          value={order.paymentStatus}
                          onChange={(e) =>
                            handleStatusChange(
                              order._id,
                              "paymentStatus",
                              e.target.value,
                            )
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Completed">Completed</option>
                          <option value="Not Required">Not Required</option>
                          <option value="Failed">Failed</option>
                          <option value="Refunded">Refunded</option>
                        </select>
                      </td>

                      <td>
                        <select
                          value={order.orderStatus}
                          onChange={(e) =>
                            handleStatusChange(
                              order._id,
                              "orderStatus",
                              e.target.value,
                            )
                          }
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Processing">Processing</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>

                      <td>
                        <button
                          className="delete-order-btn"
                          onClick={() => handleDelete(order._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="empty-orders">
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageOrders;
