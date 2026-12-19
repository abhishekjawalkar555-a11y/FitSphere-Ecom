
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../styles/public/ProductDetails.css";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await API.get(`/products/${id}`);
                setProduct(response.data.data || response.data);
            } catch (error) {
                console.error("Error fetching product:", error);
            }
        };

        fetchProduct();
    }, [id]);

    const handleBuyNow = () => {
        const customerToken = sessionStorage.getItem("customerToken");

        if (!customerToken) {
            alert("Please login as a customer before purchasing.");
            navigate("/login");
            return;
        }

        navigate("/checkout", {
            state: {
                product,
                quantity
            }
        });
    };

    if (!product) {
        return <p className="product-loading">Loading product details...</p>;
    }

    return (
        <div className="product-details-page">
            <div className="product-details-container">

                <div className="product-details-image">
                    {(product.images?.[0] || product.image) && (
                        <img
                            src={`http://localhost:5000${product.images?.[0] || product.image}`}
                            alt={product.name}
                        />
                    )}
                </div>

                <div className="product-details-info">
                    <h1>{product.name}</h1>

                    <p className="product-category">
                        Category: {product.category?.name || "Sports Equipment"}
                    </p>

                    <p className="product-description">
                        {product.description}
                    </p>

                    <h3>Price: ₹{product.price}</h3>

                    {product.specifications?.length > 0 && (
                        <>
                            <h3>Specifications</h3>
                            <ul className="product-detail-specifications">
                                {product.specifications.map((spec, index) => (
                                    <li key={`${spec._id || spec.label}-${index}`}>
                                        <strong>{spec.label}</strong>
                                        <span>{spec.value}</span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                    <div className="product-quantity">
                        <label>Quantity:</label>

                        <button
                            type="button"
                            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                        >
                            -
                        </button>

                        <span>{quantity}</span>

                        <button
                            type="button"
                            onClick={() => setQuantity((prev) => prev + 1)}
                        >
                            +
                        </button>
                    </div>

                    <button
                        type="button"
                        className="product-buy-btn"
                        onClick={handleBuyNow}
                    >
                        Buy Now
                    </button>

                    <Link to="/contact" className="product-enquiry-btn">
                        Enquire About This Product
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default ProductDetails;
