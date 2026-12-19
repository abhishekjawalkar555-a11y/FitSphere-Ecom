
import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/ManageProducts.css";

function ManageProducts() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: "",
        price: "",
        images: [],
        specifications: [{ label: "", value: "" }],
        isActive: true,
    });

    const config = {
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
        },
    };

    // Fetch products and categories
    const fetchData = async () => {
        try {
            const [p, c] = await Promise.all([
                API.get("/products", config),
                API.get("/categories/active"),
            ]);

            setProducts(p.data.data || []);
            setCategories(c.data.data || []);
        } catch {
            setMessage("Unable to fetch data.");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Handle form changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Handle specifications
    const handleSpecChange = (index, e) => {
        const updated = [...formData.specifications];
        updated[index][e.target.name] = e.target.value;
        setFormData({ ...formData, specifications: updated });
    };

    const addSpecification = () => {
        setFormData({
            ...formData,
            specifications: [
                ...formData.specifications,
                { label: "", value: "" },
            ],
        });
    };

    const removeSpecification = (index) => {
        setFormData({
            ...formData,
            specifications: formData.specifications.filter(
                (_, i) => i !== index
            ),
        });
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            category: "",
            price: "",
            images: [],
            specifications: [{ label: "", value: "" }],
            isActive: true,
        });
        setEditId(null);
    };

    // Edit product
    const handleEdit = (product) => {
        setEditId(product._id);

        setFormData({
            name: product.name,
            description: product.description,
            category: product.category?._id || product.category,
            price: product.price,
            images: [],
            specifications: product.specifications?.length
                ? product.specifications
                : [{ label: "", value: "" }],
            isActive: product.isActive,
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Add or update product
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const data = new FormData();

            data.append("name", formData.name);
            data.append("description", formData.description);
            data.append("category", formData.category);
            data.append("price", formData.price);
            data.append("isActive", formData.isActive);

            const specs = formData.specifications.filter(
                (s) => s.label.trim() && s.value.trim()
            );

            data.append("specifications", JSON.stringify(specs));

            formData.images.forEach((image) => {
                data.append("images", image);
            });

            if (editId) {
                await API.put(`/products/${editId}`, data, config);
                setMessage("Product updated successfully!");
            } else {
                await API.post("/products", data, config);
                setMessage("Product added successfully!");
            }

            resetForm();
            e.target.reset();
            fetchData();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to save product.");
        } finally {
            setLoading(false);
        }
    };

    // Delete product
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        try {
            await API.delete(`/products/${id}`, config);
            setMessage("Product deleted successfully!");
            if (editId === id) resetForm();
            fetchData();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to delete product.");
        }
    };

    return (
        <div className="manage-products-page">
            <div className="manage-products-header">
                <h1>Manage Products</h1>
                <p>Add and manage FitSphere products.</p>
            </div>

            {message && <p className="product-message">{message}</p>}

            <div className="product-form-container">
                <h2>{editId ? "Edit Product" : "Add New Product"}</h2>

                <form onSubmit={handleSubmit} className="product-form">
                    <label>Product Name</label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <label>Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Category</option>
                        {categories.map((c) => (
                            <option key={c._id} value={c._id}>
                                {c.name}
                            </option>
                        ))}
                    </select>

                    <label>Price (₹)</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0"
                        required
                    />

                    <label>Product Images (Maximum 5)</label>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                images: Array.from(e.target.files),
                            })
                        }
                    />

                    {editId && (
                        <p>Leave images empty to keep existing images.</p>
                    )}

                    <h3>Product Specifications</h3>

                    {formData.specifications.map((spec, index) => (
                        <div className="specification-row" key={index}>
                            <input
                                name="label"
                                placeholder="Specification name"
                                value={spec.label}
                                onChange={(e) => handleSpecChange(index, e)}
                            />

                            <input
                                name="value"
                                placeholder="Specification value"
                                value={spec.value}
                                onChange={(e) => handleSpecChange(index, e)}
                            />

                            <button
                                type="button"
                                onClick={() => removeSpecification(index)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <button type="button" onClick={addSpecification}>
                        + Add Specification
                    </button>

                    <label className="product-active-label">
                        <input
                            type="checkbox"
                            checked={formData.isActive}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    isActive: e.target.checked,
                                })
                            }
                        />
                        Active Product
                    </label>

                    <button
                        type="submit"
                        className="save-product-btn"
                        disabled={loading}
                    >
                        {loading
                            ? "Saving..."
                            : editId
                                ? "Update Product"
                                : "Add Product"}
                    </button>

                    {editId && (
                        <button type="button" onClick={resetForm}>
                            Cancel Edit
                        </button>
                    )}
                </form>
            </div>

            <div className="products-list-container">
                <h2>All Products</h2>

                <div className="products-table-container">
                    <table className="products-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.length > 0 ? (
                                products.map((product) => (
                                    <tr key={product._id}>
                                        <td>
                                            {product.images?.length > 0 ? (
                                                <img
                                                    src={`http://localhost:5000${product.images[0]}`}
                                                    alt={product.name}
                                                    className="product-table-image"
                                                />
                                            ) : "No Image"}
                                        </td>
                                        <td>{product.name}</td>
                                        <td>{product.category?.name || "N/A"}</td>
                                        <td>₹{product.price}</td>
                                        <td>
                                            {product.isActive ? "Active" : "Inactive"}
                                        </td>
                                        <td>
                                            <button
                                                className="edit-product-btn"
                                                onClick={() => handleEdit(product)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-product-btn"
                                                onClick={() => handleDelete(product._id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="empty-products">
                                        No products found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ManageProducts;
