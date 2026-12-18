
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function EditResource() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/resources/${id}`
        );

        if (!response.ok) {
          throw new Error("Resource not found");
        }

        const data = await response.json();

        setTitle(data.title);
        setCategory(data.category);
        setDescription(data.description);
        setContact(data.contactNumber || "");
        setWebsite(data.website || "");
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login as admin first.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/resources/${id}`,
        {
          method: "PUT",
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
        throw new Error(data.message || "Update failed");
      }

      alert("Resource updated successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (loading) return <h2>Loading resource...</h2>;

  return (
    <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
      <h1>Edit Resource</h1>

      <form onSubmit={handleSubmit}>
        <label>Resource Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} required>
          <option>Women's Rights</option>
          <option>Government Schemes</option>
          <option>Helplines</option>
          <option>Support Organizations</option>
        </select>

        <label>Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} required minLength={20} />

        <label>Contact Number</label>
        <input value={contact} onChange={(e) => setContact(e.target.value)} />

        <label>Website URL</label>
        <input type="url" value={website} onChange={(e) => setWebsite(e.target.value)} />

        {message && <p style={{ color: "red" }}>{message}</p>}

        <button type="submit">Update Resource</button>
      </form>

      <p><Link to="/admin/dashboard">Back to Dashboard</Link></p>
    </div>
  );
}

export default EditResource;
