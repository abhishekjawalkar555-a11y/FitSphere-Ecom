
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import "../../styles/public/MyOrders.css";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await API.get("/orders/my-orders");
                setOrders(response.data.orders || []);
            } catch (err) {
                console.error("Error fetching orders:", err);
                setError(
                    err.response?.data?.message ||
                    "Unable to load your orders. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return <p className="my-orders-loading">Loading your orders...</p>;
    }

    if (error) {
        return (
            <div className="my-orders-page">
                <h2>My Orders</h2>
                <p className="my-orders-error">{error}</p>
            </div>
        );
    }

    return (
        <div className="my-orders-page">
            <div className="my-orders-container">

                <h1>My Orders</h1>
                <p className="my-orders-subtitle">
                    View and track your FitSphere purchases.
                </p>

                {orders.length === 0 ? (
                    <div className="no-orders">
                        <h2>No Orders Yet!</h2>
                        <p>You haven't placed any orders yet.</p>

                        <Link to="/products" className="shop-now-btn">
                            Explore Products
                        </Link>
                    </div>
                ) : (
                    <div className="my-orders-list">

                        {orders.map((order) => (
                            <div className="my-order-card" key={order._id}>

                                <div className="my-order-header">
                                    <div>
                                        <h3>{order.orderNumber}</h3>
                                        <p>
                                            Ordered on:{" "}
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <span className={`order-status ${order.orderStatus?.toLowerCase()}`}>
                                        {order.orderStatus}
                                    </span>
                                </div>

                                <div className="my-order-product">

                                    <div className="my-order-image">
                                        {order.product?.images?.[0] ? (
                                            <img
                                                src={`http://localhost:5000${order.product.images[0]}`}
                                                alt={order.product.name}
                                            />
                                        ) : (
                                            <div className="order-no-image">
                                                No Image
                                            </div>
                                        )}
                                    </div>

                                    <div className="my-order-details">
                                        <h3>
                                            {order.product?.name || "Product unavailable"}
                                        </h3>

                                        <p>Quantity: {order.quantity}</p>
                                        <p>Unit Price: ₹{order.unitPrice}</p>
                                        <h3>Total: ₹{order.totalAmount}</h3>
                                    </div>

                                </div>

                                <div className="my-order-footer">
                                    <div>
                                        <p>
                                            Payment Method: {order.paymentMethod}
                                        </p>

                                        <p>
                                            Payment Status:{" "}
                                            <strong>{order.paymentStatus}</strong>
                                        </p>
                                    </div>

                                    <div className="my-order-address">
                                        <strong>Delivery Address:</strong>
                                        <p>{order.deliveryAddress}</p>
                                    </div>
                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}

export default MyOrders;
