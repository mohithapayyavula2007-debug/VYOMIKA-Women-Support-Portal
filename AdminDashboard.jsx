

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchResources = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/resources"
      );
      const data = await response.json();
      setResources(data);
    } catch (error) {
      console.log("Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/resources/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      alert("Resource deleted successfully!");
      fetchResources();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <h2>Welcome, Admin! 🌸</h2>
      <p>Manage Women Support and Awareness Portal resources.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Resources</h3>
          <h1>{loading ? "Loading..." : resources.length}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Categories</h3>
          <h1>4</h1>
        </div>

        <div className="dashboard-card">
          <h3>Admin Status</h3>
          <h1>Active</h1>
        </div>
      </div>

      <div className="dashboard-actions">
        <h2>Manage Resources</h2>

        <Link to="/admin/add-resource">
          <button>Add New Resource</button>
        </Link>

        <Link to="/resources">
          <button>View All Resources</button>
        </Link>
      </div>

      <div className="resource-management">
        <h2>Edit / Delete Resources</h2>

        {loading ? (
          <p>Loading resources...</p>
        ) : (
          resources.map((resource) => (
            <div key={resource._id} className="resource-item">
              <h3>{resource.title}</h3>
              <p>{resource.category}</p>

              <Link to={`/admin/edit-resource/${resource._id}`}>
                <button>Edit Resource</button>
              </Link>

              <button onClick={() => handleDelete(resource._id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
