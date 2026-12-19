
import "../../styles/admin/ManageWebsiteContent.css";
import { useEffect, useState } from "react";
import API from "../../services/api";

function ManageWebsiteContent() {
    const [contents, setContents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        section: "",
        title: "",
        description: "",
        image: null,
        isActive: true,
        items: [
            { title: "", description: "" },
            { title: "", description: "" },
            { title: "", description: "" },
        ],
    });

    const getConfig = () => ({
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
        },
    });

    const fetchContent = async () => {
        try {
            const response = await API.get("/website-content", getConfig());
            setContents(response.data.data || []);
        } catch (error) {
            console.log("Error fetching website content:", error);
            setMessage("Unable to fetch website content.");
        }
    };

    useEffect(() => {
        fetchContent();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        setFormData((previous) => ({
            ...previous,
            image: e.target.files[0] || null,
        }));
    };

    const handleItemChange = (index, field, value) => {
        setFormData((previous) => {
            const updatedItems = [...previous.items];

            updatedItems[index] = {
                ...updatedItems[index],
                [field]: value,
            };

            return {
                ...previous,
                items: updatedItems,
            };
        });
    };

    const resetForm = () => {
        setFormData({
            section: "",
            title: "",
            description: "",
            image: null,
            isActive: true,
            items: [
                { title: "", description: "" },
                { title: "", description: "" },
                { title: "", description: "" },
            ],
        });

        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const data = new FormData();

            data.append("section", formData.section);
            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("isActive", formData.isActive);

            if (formData.image) {
                data.append("image", formData.image);
            }

            if (formData.section === "home-why-choose") {
                const validItems = formData.items.filter(
                    (item) => item.title.trim() && item.description.trim()
                );

                data.append("content", JSON.stringify({
                    items: validItems,
                }));
            }

            if (editingId) {
                await API.put(
                    `/website-content/${editingId}`,
                    data,
                    getConfig()
                );

                setMessage("Website content updated successfully!");
            } else {
                await API.post("/website-content", data, getConfig());
                setMessage("Website content added successfully!");
            }

            e.target.reset();
            resetForm();
            await fetchContent();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to save website content."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (item) => {
        const existingItems = item.content?.items || [];

        setEditingId(item._id);

        setFormData({
            section: item.section || "",
            title: item.title || "",
            description: item.description || "",
            image: null,
            isActive: item.isActive ?? true,
            items: [
                ...Array.from({ length: 3 }, (_, index) => ({
                    title: existingItems[index]?.title || "",
                    description: existingItems[index]?.description || "",
                })),
            ],
        });

        setMessage("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this website content?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/website-content/${id}`, getConfig());

            setMessage("Website content deleted successfully!");

            if (editingId === id) {
                resetForm();
            }

            await fetchContent();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to delete website content."
            );
        }
    };

    return (
        <div className="manage-website-content-page">
            <div className="website-content-header">
                <h1>Manage Website Content</h1>
                <p>Add and update content displayed on the FitSphere website.</p>
            </div>

            {message && (
                <p className="website-content-message">{message}</p>
            )}

            <div className="website-content-form-container">
                <h2>
                    {editingId ? "Edit Website Content" : "Add Website Content"}
                </h2>

                <form onSubmit={handleSubmit} className="website-content-form">
                    <label>Section</label>
                    <select
                        name="section"
                        value={formData.section}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Section</option>
                        <option value="home-hero">Home Hero</option>
                        <option value="home-welcome">Home Welcome</option>
                        <option value="home-why-choose">Why Choose FitSphere</option>
                    </select>

                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter title"
                        required
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter description"
                        required
                    />

                    {formData.section === "home-why-choose" && (
                        <div className="website-content-items">
                            <h3>Why Choose Cards</h3>

                            {formData.items.map((item, index) => (
                                <div key={index}>
                                    <label>Card {index + 1} Title</label>
                                    <input
                                        type="text"
                                        value={item.title}
                                        onChange={(e) =>
                                            handleItemChange(
                                                index,
                                                "title",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter card title"
                                    />

                                    <label>Card {index + 1} Description</label>
                                    <textarea
                                        value={item.description}
                                        onChange={(e) =>
                                            handleItemChange(
                                                index,
                                                "description",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter card description"
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                    <label>Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                    />

                    <label className="website-content-active-label">
                        <input
                            type="checkbox"
                            checked={formData.isActive}
                            onChange={(e) =>
                                setFormData((previous) => ({
                                    ...previous,
                                    isActive: e.target.checked,
                                }))
                            }
                        />
                        Active Content
                    </label>

                    <div className="website-content-form-buttons">
                        <button type="submit" disabled={loading}>
                            {loading
                                ? "Saving..."
                                : editingId
                                    ? "Update Content"
                                    : "Add Content"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="cancel-content-btn"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="website-content-list-container">
                <h2>All Website Content</h2>

                <div className="website-content-grid">
                    {contents.length > 0 ? (
                        contents.map((item) => (
                            <div className="website-content-card" key={item._id}>
                                {item.image && (
                                    <img
                                        src={`http://localhost:5000${item.image}`}
                                        alt={item.title}
                                    />
                                )}

                                <h3>{item.title}</h3>

                                <p>
                                    <strong>Section:</strong> {item.section}
                                </p>

                                <p>{item.description}</p>

                                <span>
                                    {item.isActive ? "Active" : "Inactive"}
                                </span>

                                <div className="website-content-actions">
                                    <button
                                        className="edit-content-btn"
                                        onClick={() => handleEdit(item)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-content-btn"
                                        onClick={() => handleDelete(item._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No website content found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ManageWebsiteContent;
