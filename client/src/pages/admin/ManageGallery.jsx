import "../../styles/admin/ManageGallery..css";
import { useEffect, useState } from "react";
import API from "../../services/api";

function ManageGallery() {
  const [gallery, setGallery] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    image: null,
    isActive: true,
  });

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
    },
  });

  // Fetch gallery items and categories
  const fetchData = async () => {
    try {
      const [galleryResponse, categoryResponse] = await Promise.all([
        API.get("/gallery", getConfig()),
        API.get("/categories/active"),
      ]);

      setGallery(galleryResponse.data.data || []);
      setCategories(categoryResponse.data.data || []);
    } catch (error) {
      console.log("Error fetching gallery:", error);
      setMessage("Unable to fetch gallery items.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle image selection
  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0],
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      image: null,
      isActive: true,
    });
    setEditId(null);
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setFormData({
      title: item.title,
      description: item.description || "",
      category: item.category || "",
      image: null,
      isActive: item.isActive !== false,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add or update gallery item
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const data = new FormData();

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("isActive", formData.isActive);

      if (formData.image) {
        data.append("image", formData.image);
      }

      if (editId) {
        await API.put(`/gallery/${editId}`, data, getConfig());
        setMessage("Gallery item updated successfully!");
      } else {
        await API.post("/gallery", data, getConfig());
        setMessage("Gallery item added successfully!");
      }

      resetForm();
      e.target.reset();
      fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save gallery item.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Delete gallery item
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this gallery item?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/gallery/${id}`, getConfig());

      setMessage("Gallery item deleted successfully!");
      if (editId === id) resetForm();
      fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete gallery item.",
      );
    }
  };

  return (
    <div className="manage-gallery-page">
      <div className="manage-gallery-header">
        <h1>Manage Gallery</h1>
        <p>Add and manage FitSphere gallery images.</p>
      </div>

      {message && <p className="gallery-message">{message}</p>}

      {/* Add Gallery Form */}
      <div className="gallery-form-container">
        <h2>{editId ? "Edit Gallery Item" : "Add Gallery Item"}</h2>

        <form
          key={editId || "new-gallery-item"}
          onSubmit={handleSubmit}
          className="gallery-form"
        >
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter image title"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter image description"
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category._id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <label>Gallery Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required={!editId}
          />

          {editId && <p>Leave image empty to keep the existing image.</p>}

          <label className="gallery-active-label">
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
            Active Gallery Item
          </label>

          <button type="submit" disabled={loading}>
            {loading
              ? "Saving..."
              : editId
                ? "Update Gallery Image"
                : "Add Gallery Image"}
          </button>
          {editId && (
            <button type="button" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      {/* Gallery List */}
      <div className="gallery-list-container">
        <h2>All Gallery Items</h2>

        <div className="admin-gallery-grid">
          {gallery.length > 0 ? (
            gallery.map((item) => (
              <div className="admin-gallery-card" key={item._id}>
                {item.image && (
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.title}
                  />
                )}

                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>{item.isActive ? "Active" : "Inactive"}</span>

                <div className="admin-gallery-actions">
                  <button type="button" onClick={() => handleEdit(item)}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(item._id)}>Delete</button>
                </div>
              </div>
            ))
          ) : (
            <p>No gallery items found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageGallery;
