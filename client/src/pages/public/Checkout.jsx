
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/public/Checkout.css";

function Checkout() {
    const location = useLocation();
    const navigate = useNavigate();

    const { product, quantity } = location.state || {};

    const [deliveryAddress, setDeliveryAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("Demo Payment");
    const [loading, setLoading] = useState(false);

    if (!product) {
        return (
            <div className="checkout-page">
                <h2>No product selected!</h2>
                <button onClick={() => navigate("/products")}>
                    Browse Products
                </button>
            </div>
        );
    }

    const totalAmount = product.price * quantity;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (!deliveryAddress.trim()) {
            alert("Please enter your delivery address.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/orders", {
                productId: product._id,
                quantity,
                deliveryAddress,
                paymentMethod
            });

            alert(response.data.message || "Order placed successfully!");

            navigate("/my-orders");
        } catch (error) {
            console.error("Order error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to place order. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">
            <div className="checkout-container">

                <h1>Checkout</h1>

                <div className="checkout-product">
                    <div className="checkout-product-image">
                        {(product.images?.[0] || product.image) && (
                            <img
                                src={`http://localhost:5000${product.images?.[0] || product.image}`}
                                alt={product.name}
                            />
                        )}
                    </div>

                    <div className="checkout-product-info">
                        <h2>{product.name}</h2>
                        <p>Price: ₹{product.price}</p>
                        <p>Quantity: {quantity}</p>
                        <h3>Total: ₹{totalAmount}</h3>
                    </div>
                </div>

                <form onSubmit={handlePlaceOrder}>

                    <h2>Delivery Details</h2>

                    <label>Delivery Address</label>

                    <textarea
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Enter your complete delivery address"
                        required
                    />

                    <h2>Payment Method</h2>

                    <div className="checkout-payment-option">
                        <label>
                            <input
                                type="radio"
                                name="payment"
                                value="Demo Payment"
                                checked={paymentMethod === "Demo Payment"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            Demo Payment
                        </label>

                        <label>
                            <input
                                type="radio"
                                name="payment"
                                value="Cash on Delivery"
                                checked={paymentMethod === "Cash on Delivery"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            Cash on Delivery
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="checkout-place-order-btn"
                        disabled={loading}
                    >
                        {loading ? "Placing Order..." : "Place Order"}
                    </button>

                </form>
            </div>
        </div>
    );
}

export default Checkout;
