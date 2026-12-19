
import "../../styles/admin/ManageEnquiries.css";
import { useEffect, useState } from "react";
import API from "../../services/api";

function ManageEnquiries() {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const getConfig = () => ({
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
        },
    });

    // Fetch enquiries
    const fetchEnquiries = async () => {
        try {
            setLoading(true);
            const response = await API.get("/enquiries", getConfig());
            setEnquiries(response.data.data || []);
        } catch (error) {
            setMessage("Unable to fetch enquiries.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEnquiries();
    }, []);

    // Update enquiry status
    const handleStatusChange = async (id, status) => {
        try {
            await API.put(
                `/enquiries/${id}/status`,
                { status },
                getConfig()
            );

            setMessage("Enquiry status updated successfully!");
            fetchEnquiries();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to update enquiry status."
            );
        }
    };

    // Delete enquiry
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this enquiry?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/enquiries/${id}`, getConfig());
            setMessage("Enquiry deleted successfully!");
            fetchEnquiries();
        } catch (error) {
            setMessage("Unable to delete enquiry.");
        }
    };

    return (
        <div className="manage-enquiries-page">
            <div className="manage-enquiries-header">
                <h1>Manage Enquiries</h1>
                <p>View and manage enquiries submitted by visitors.</p>
            </div>

            {message && (
                <p className="enquiry-message">{message}</p>
            )}

            <div className="enquiries-list-container">
                <h2>All Enquiries</h2>

                {loading ? (
                    <p>Loading enquiries...</p>
                ) : enquiries.length > 0 ? (
                    <div className="enquiries-table-container">
                        <table className="enquiries-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Subject</th>
                                    <th>Message</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {enquiries.map((enquiry) => (
                                    <tr key={enquiry._id}>
                                        <td>{enquiry.name}</td>
                                        <td>{enquiry.email}</td>
                                        <td>{enquiry.phone}</td>
                                        <td>{enquiry.subject}</td>
                                        <td className="enquiry-message-cell">
                                            {enquiry.message}
                                        </td>
                                        <td>
                                            {enquiry.createdAt
                                                ? new Date(enquiry.createdAt).toLocaleDateString()
                                                : "N/A"}
                                        </td>
                                        <td>
                                            <select
                                                value={enquiry.status || "New"}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        enquiry._id,
                                                        e.target.value
                                                    )
                                                }
                                                className="enquiry-status-select"
                                            >
                                                <option value="New">New</option>
                                                <option value="In Progress">In Progress</option>
                                                <option value="Resolved">Resolved</option>
                                            </select>
                                        </td>
                                        <td>
                                            <button
                                                className="delete-enquiry-btn"
                                                onClick={() =>
                                                    handleDelete(enquiry._id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="empty-enquiries">
                        No enquiries found.
                    </p>
                )}
            </div>
        </div>
    );
}

export default ManageEnquiries;
