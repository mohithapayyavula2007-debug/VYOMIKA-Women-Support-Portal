
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AddResource() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login as admin first.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/resources",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            title,
            category,
            description,
            contactNumber: contact,
            website
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add resource");
      }

      alert("Resource added successfully!");

      setTitle("");
      setCategory("");
      setDescription("");
      setContact("");
      setWebsite("");

      navigate("/admin/dashboard");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h1>Add New Resource</h1>

      <form onSubmit={handleSubmit}>
        <label>Resource Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: "10px", marginBottom: "15px" }}
        >
          <option value="">Select Category</option>
          <option>Women's Rights</option>
          <option>Government Schemes</option>
          <option>Helplines</option>
          <option>Support Organizations</option>
        </select>

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          minLength={20}
          style={{ display: "block", width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Contact Number</label>
        <input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          style={{ display: "block", width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        <label>Website URL</label>
        <input
          type="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          style={{ display: "block", width: "100%", padding: "10px", marginBottom: "15px" }}
        />

        {message && <p style={{ color: "red" }}>{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Resource"}
        </button>
      </form>

      <p>
        <Link to="/admin/dashboard">Back to Dashboard</Link>
      </p>
    </div>
  );
}

export default AddResource;
