
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Resources.css";

function Resources() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "Women's Rights",
    "Government Schemes",
    "Helplines",
    "Support Organizations"
  ];

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/resources"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch resources");
        }

        const data = await response.json();
        setResources(data);
      } catch (err) {
        setError("Unable to load resources. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || resource.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="resources-page">
      <h1>Women Support Resources</h1>
      <p>Find information, guidance and support for women.</p>

      <div className="resource-controls">
        <input
          type="text"
          placeholder="Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading resources...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="resources-container">
          {filteredResources.map((resource) => (
            <div className="resource-card" key={resource._id}>
              <h2>{resource.title}</h2>
              <p>{resource.category}</p>
              <p>{resource.description}</p>

              {resource.contactNumber && (
                <p>Contact: {resource.contactNumber}</p>
              )}

              {resource.website && (
                <p>
                  <a
                    href={resource.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Website
                  </a>
                </p>
              )}

              <Link to={`/resource/${resource._id}`}>
                View Details →
              </Link>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && filteredResources.length === 0 && (
        <p>No matching resources found.</p>
      )}
    </div>
  );
}

export default Resources;
