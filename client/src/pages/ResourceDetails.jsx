
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function ResourceDetails() {
  const { title } = useParams();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const response = await fetch(
          `https://vyomika-women-support-portal-2.onrender.com/api/resources/${title}`
        );

        if (!response.ok) {
          throw new Error("Resource not found");
        }

        const data = await response.json();
        setResource(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [title]);

  if (loading) return <h2>Loading resource...</h2>;

  if (error || !resource) {
    return (
      <div>
        <h2>Resource not found</h2>
        <Link to="/resources">Back to Resources</Link>
      </div>
    );
  }

  return (
    <div className="resource-details">
      <h1>{resource.title}</h1>
      <h3>{resource.category}</h3>

      <h2>Description</h2>
      <p>{resource.description}</p>

      <h2>Contact</h2>
      <p>{resource.contactNumber || "Not available"}</p>

      {resource.website && (
        <a href={resource.website} target="_blank" rel="noreferrer">
          Visit Official Website â†’
        </a>
      )}

      <br /><br />
      <Link to="/resources">â† Back to Resources</Link>
    </div>
  );
}

export default ResourceDetails;

