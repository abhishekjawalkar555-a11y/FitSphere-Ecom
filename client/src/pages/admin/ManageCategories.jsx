
import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../styles/admin/ManageCategories.css";

function ManageCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        image: null,
    });

    const getConfig = () => ({
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
        },
    });

    // Fetch categories
    const fetchCategories = async () => {
        try {
            const response = await API.get("/categories", getConfig());
            setCategories(response.data.data || []);
        } catch (error) {
            setMessage("Unable to fetch categories.");
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle image selection
    const handleImageChange = (e) => {
        setFormData({
            ...formData,
            image: e.target.files[0],
        });
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            image: null,
        });
        setEditId(null);
    };

    // Edit category
    const handleEdit = (category) => {
        setEditId(category._id);

        setFormData({
            name: category.name,
            description: category.description || "",
            image: null,
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Add or update category
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const data = new FormData();

            data.append("name", formData.name);
            data.append("description", formData.description);

            if (formData.image) {
                data.append("image", formData.image);
            }

            if (editId) {
                await API.put(`/categories/${editId}`, data, getConfig());
                setMessage("Category updated successfully!");
            } else {
                await API.post("/categories", data, getConfig());
                setMessage("Category added successfully!");
            }

            resetForm();
            e.target.reset();
            fetchCategories();

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to save category."
            );
        } finally {
            setLoading(false);
        }
    };

    // Delete category
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this category?")) {
            return;
        }

        try {
            await API.delete(`/categories/${id}`, getConfig());

            setMessage("Category deleted successfully!");

            if (editId === id) {
                resetForm();
            }

            fetchCategories();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to delete category."
            );
        }
    };

    return (
        <div className="manage-categories-page">
            <h1>Manage Categories</h1>
            <p>Add and manage product categories.</p>

            {message && <p className="category-message">{message}</p>}

            <div className="category-form-container">
                <h2>{editId ? "Edit Category" : "Add New Category"}</h2>

                <form onSubmit={handleSubmit} className="category-form">
                    <label>Category Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter category name"
                        required
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter category description"
                    />

                    <label>Category Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                    />

                    {editId && (
                        <p>Leave image empty to keep the existing image.</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Saving..."
                            : editId
                                ? "Update Category"
                                : "Add Category"}
                    </button>

                    {editId && (
                        <button type="button" onClick={resetForm}>
                            Cancel Edit
                        </button>
                    )}
                </form>
            </div>

            <div className="categories-list-container">
                <h2>All Categories</h2>

                <div className="categories-grid">
                    {categories.length > 0 ? (
                        categories.map((category) => (
                            <div
                                className="category-admin-card"
                                key={category._id}
                            >
                                {category.image && (
                                    <img
                                        src={`http://localhost:5000${category.image}`}
                                        alt={category.name}
                                    />
                                )}

                                <h3>{category.name}</h3>
                                <p>{category.description}</p>

                                <span>
                                    {category.isActive ? "Active" : "Inactive"}
                                </span>

                                <button
                                    type="button"
                                    className="edit-category-btn"
                                    onClick={() => handleEdit(category)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleDelete(category._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    ) : (
                        <p>No categories found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ManageCategories;
